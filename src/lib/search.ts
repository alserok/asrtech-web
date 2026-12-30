import { getDict, localePath, type Locale } from '../i18n';
import type { Dict } from '../i18n/en';
import { getDiagram } from '../data/architectures';
import { lightrailCompatibility } from '../data/lightrail';
import { products, type ProductMeta } from '../data/products';

export type SearchEntryType =
  | 'product'
  | 'page'
  | 'section'
  | 'feature'
  | 'command';

export interface SearchEntry {
  type: SearchEntryType;
  /** Main line shown in the command palette. */
  title: string;
  /** Context line: product name, tagline, or section group. */
  subtitle: string;
  /** Searchable body copy or command text; also shown as a one-line preview. */
  text: string;
  /** Locale-aware URL (already includes the deploy base path). */
  href: string;
  /** Extra terms that should match without being displayed. */
  keywords: string;
}

type ProductCopy = Dict['lightrail'];

function productCopy(dict: Dict, slug: string): ProductCopy {
  return (dict as unknown as Record<string, ProductCopy>)[slug];
}

function stepTitle(copy: ProductCopy, key: string): string {
  return (copy.steps as Record<string, string>)[key] ?? key;
}

/**
 * Build the client-side search index for one locale.
 *
 * Everything is derived from the same data that renders the pages
 * (products.ts, i18n dictionaries, architecture diagrams), so a new product
 * or capability becomes searchable without touching the palette component.
 */
export function buildSearchIndex(
  locale: Locale,
  items: ProductMeta[] = products,
): SearchEntry[] {
  const dict = getDict(locale);
  const entries: SearchEntry[] = [];
  const home = localePath(locale);

  for (const product of items) {
    const copy = productCopy(dict, product.slug);
    const base = localePath(locale, product.path);
    const status = dict.products.status[product.status] ?? product.status;
    const diagram = getDiagram(product.slug);

    const architectureText = diagram
      ? [
          ...diagram.nodes.flatMap((node) => [
            node.label,
            ...(node.badge ? [node.badge] : []),
            ...(node.sub ? [node.sub] : []),
            ...(node.pod?.containers ?? []).map((c) => c.name),
            ...(node.ports ?? []),
          ]),
          ...diagram.edges.flatMap((edge) => [edge.label]),
        ].join(' · ')
      : '';

    entries.push({
      type: 'product',
      title: copy.name,
      subtitle: copy.tagline,
      text: copy.summary,
      href: base,
      keywords: [
        product.slug,
        product.status,
        status,
        ...product.chips,
        'product',
      ].join(' '),
    });

    const sections: Array<{
      id: string;
      title: string;
      text: string;
      keywords: string;
    }> = [
      {
        id: 'overview',
        title: dict.product.overview,
        text: `${copy.description.join(' ')} ${copy.callout}`,
        keywords: `${product.slug} overview about`,
      },
      {
        id: 'capabilities',
        title: dict.product.capabilities,
        text: copy.features.map((feature) => feature.title).join(' · '),
        keywords: `${product.slug} capabilities features`,
      },
      {
        id: 'architecture',
        title: dict.product.architecture,
        text: architectureText,
        keywords: `${product.slug} architecture diagram`,
      },
      ...(product.slug === 'lightrail'
        ? [
            {
              id: 'providers',
              title: dict.lightrail.compatibility.heading,
              text: [
                ...lightrailCompatibility.flatMap((group) =>
                  group.items.map((item) =>
                    item.code ? `${item.name} ${item.code}` : item.name,
                  ),
                ),
                ...Object.values(dict.lightrail.compatibility.groups).map(
                  (group) => group.note,
                ),
              ].join(' · '),
              keywords: `${product.slug} providers frameworks integrations secrets vault aws gcp azure kubernetes langchain langgraph llamaindex crewai autogen openai anthropic ollama mcp otlp prometheus redis`,
            },
          ]
        : []),
      {
        id: 'releases',
        title: dict.product.releases,
        text: '',
        keywords: `${product.slug} releases changelog versions`,
      },
      {
        id: 'quick-start',
        title: dict.product.quickStart,
        text: product.quickStart
          .map((step) => stepTitle(copy, step.titleKey))
          .join(' · '),
        keywords: `${product.slug} quick start install setup`,
      },
      {
        id: 'docker',
        title: dict.product.docker,
        text: `${copy.dockerPull}. ${dict.product.dockerNote}`,
        keywords: `${product.slug} docker container image ghcr hub`,
      },
      {
        id: 'status',
        title: dict.product.statusTitle,
        text: `${status}. ${copy.statusNote} ${dict.product.notYetTitle}: ${product.roadmap.join(', ')}`,
        keywords: `${product.slug} status roadmap ${product.roadmap.join(' ')}`,
      },
    ];

    for (const section of sections) {
      entries.push({
        type: 'section',
        title: section.title,
        subtitle: copy.name,
        text: section.text,
        href: `${base}#${section.id}`,
        keywords: section.keywords,
      });
    }

    for (const feature of copy.features) {
      entries.push({
        type: 'feature',
        title: feature.title,
        subtitle: copy.name,
        text: feature.text,
        href: `${base}#capabilities`,
        keywords: `${product.slug} capability feature ${dict.product.capabilities}`,
      });
    }

    for (const step of product.quickStart) {
      entries.push({
        type: 'command',
        title: stepTitle(copy, step.titleKey),
        subtitle: `${copy.name} · ${step.language}`,
        text: step.code,
        href: `${base}#quickstart-${step.titleKey}`,
        keywords: [
          product.slug,
          'command',
          'quick start',
          'quickstart',
          dict.product.quickStart,
          step.language,
          step.titleKey,
        ].join(' '),
      });
    }
  }

  // Site-wide principles from the home page.
  for (const item of dict.principles.items) {
    entries.push({
      type: 'page',
      title: item.title,
      subtitle: dict.principles.heading,
      text: item.text,
      href: `${home}#principles`,
      keywords: 'asrtech principles about home',
    });
  }

  return entries;
}

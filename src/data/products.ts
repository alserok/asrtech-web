export type ProductStatus = 'in-development' | 'released' | 'planned';

export interface ProductMeta {
  /** URL slug: /products/<slug> */
  slug: string;
  status: ProductStatus;
  /** Path to the section on the home page (unused for now, single product). */
  path: string;
  repoUrl: string;
  docsUrl: string;
  dockerUrl: string;
  /** Language-neutral metadata chips shown on the product page. */
  chips: string[];
  /** Items not yet implemented — language-neutral protocol/feature names. */
  roadmap: string[];
}

/**
 * Single source of truth for product metadata.
 * Localized copy lives in src/i18n/{en,ru,es}.ts under `lightrail`.
 */
export const products: ProductMeta[] = [
  {
    slug: 'lightrail',
    status: 'in-development',
    path: 'products/lightrail',
    repoUrl: 'https://github.com/alserok/lightrail',
    docsUrl: 'https://github.com/alserok/lightrail#documentation',
    dockerUrl: 'https://hub.docker.com/r/alserok/lightrail',
    chips: ['apache-2.0', 'ai', 'mcp', 'sidecar', 'validation', 'secrets', 'telemetry', 'masking'],
    roadmap: ['HTTP/2', 'gRPC', 'SQL', 'WebSocket'],
  },
  {
    slug: 'canvy',
    status: 'planned',
    path: 'products/canvy',
    repoUrl: 'https://github.com/alserok/canvy',
    docsUrl: 'https://github.com/alserok/canvy#documentation',
    dockerUrl: 'https://hub.docker.com/r/alserok/canvy',
    chips: ['apache-2.0', 'ai', 'isolated sandbox', 'k8s operator'],
    roadmap: ['macOS (VZ)', 'Windows (Job Objects)', 'GPU passthrough', 'WASM fallback', 'sandbox'],
  },
  {
    slug: 'gatex',
    status: 'planned',
    path: 'products/gatex',
    repoUrl: 'https://github.com/alserok/gatex',
    docsUrl: 'https://github.com/alserok/gatex#documentation',
    dockerUrl: 'https://hub.docker.com/r/alserok/gatex',
    chips: ['apache-2.0', 'tokens rate limiting', 'vLLM', 'kv-aware routing', 'authorization'],
    roadmap: ['TensorRT-LLM', 'Multi-tenant isolation', 'Prompt cache sharing', 'OpenAI-compatible admin API'],
  },
];

export function getProduct(slug: string): ProductMeta | undefined {
  return products.find((p) => p.slug === slug);
}

/**
 * Architecture diagram data.
 *
 * Each diagram is a collection of nodes (cards) and edges (connectors).
 * Coordinates are in the diagram's own SVG coordinate space — the canvas
 * scales them responsively to fit the container.
 *
 * Kinds drive color + styling:
 *   service   — primary accent (Lightrail sidecar, canvy run)
 *   user      — neutral "outside" actor (Agent, User)
 *   infra     — muted infrastructure (Vault, OTLP, Cache)
 *   process   — cool tint (the script running inside the sandbox)
 *   data      — amber "sticky-note" tint (YAML, Policy)
 *   boundary  — dashed outline, no fill (Kernel / network / zone)
 */

export type NodeKind =
  | 'service'
  | 'user'
  | 'infra'
  | 'process'
  | 'data'
  | 'boundary';

export interface ArchNode {
  id: string;
  label: string;
  sub?: string;
  kind: NodeKind;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Tiny rotation in degrees for the Miro sticky-note feel (|r| ≤ 2.5°). */
  rotate?: number;
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  style?: 'solid' | 'dashed' | 'dotted';
}

export interface ArchDiagram {
  viewBox: [number, number, number, number];
  nodes: ArchNode[];
  edges: ArchEdge[];
}

/* -------------------------------- Lightrail ------------------------------- */

export const lightrail: ArchDiagram = {
  viewBox: [0, 0, 1200, 760],
  nodes: [
    {
      id: 'agent',
      label: 'AI Agent',
      sub: 'writes its own requests',
      kind: 'user',
      x: 60,
      y: 60,
      w: 200,
      h: 76,
    },
    {
      id: 'sidecar',
      label: 'Lightrail Sidecar',
      sub: 'same netns · transparent TCP capture',
      kind: 'service',
      x: 430,
      y: 260,
      w: 260,
      h: 96,
    },
    {
      id: 'policy',
      label: 'Policy YAML',
      sub: 'hosts · secrets · schemas · masking',
      kind: 'data',
      x: 60,
      y: 280,
      w: 220,
      h: 80,
      rotate: -1.8,
    },
    {
      id: 'vault',
      label: 'Secret Vault',
      sub: 'vault://… · resolved at request time',
      kind: 'infra',
      x: 430,
      y: 60,
      w: 220,
      h: 80,
    },
    {
      id: 'cache',
      label: 'Response Cache',
      sub: 'in-process · Redis · on-disk',
      kind: 'infra',
      x: 800,
      y: 60,
      w: 220,
      h: 80,
    },
    {
      id: 'otlp',
      label: 'OTLP Collector',
      sub: 'traces · JSON error codes',
      kind: 'infra',
      x: 800,
      y: 280,
      w: 220,
      h: 80,
    },
    {
      id: 'external',
      label: 'External Service',
      sub: 'api.openai.com · db · …',
      kind: 'user',
      x: 800,
      y: 500,
      w: 240,
      h: 76,
    },
  ],
  edges: [
    { from: 'agent', to: 'sidecar', label: 'writes request' },
    { from: 'policy', to: 'sidecar', label: 'rules', style: 'dashed' },
    { from: 'vault', to: 'sidecar', label: 'broker secrets', style: 'dashed' },
    { from: 'cache', to: 'sidecar', label: 'cache hit / miss', style: 'dashed' },
    { from: 'sidecar', to: 'otlp', label: 'traces', style: 'dotted' },
    { from: 'sidecar', to: 'external', label: 'allow · deny' },
  ],
};

/* ---------------------------------- Canvy --------------------------------- */

export const canvy: ArchDiagram = {
  viewBox: [0, 0, 1200, 700],
  nodes: [
    {
      id: 'caller',
      label: 'User / Agent',
      sub: 'invokes the wrapper',
      kind: 'user',
      x: 100,
      y: 60,
      w: 220,
      h: 76,
    },
    {
      id: 'cli',
      label: 'canvy run',
      sub: 'parses policy · spawns process',
      kind: 'service',
      x: 460,
      y: 60,
      w: 240,
      h: 96,
    },
    {
      id: 'policy',
      label: 'YAML Policy',
      sub: 'FS mounts · network · RAM · CPU',
      kind: 'data',
      x: 860,
      y: 60,
      w: 240,
      h: 80,
      rotate: 2,
    },
    {
      id: 'kernel',
      label: 'Linux Kernel',
      sub: 'namespaces · cgroups v2 · landlock',
      kind: 'boundary',
      x: 400,
      y: 280,
      w: 360,
      h: 140,
    },
    {
      id: 'sandbox',
      label: 'Isolated Process',
      sub: 'one-shot · sub-second startup',
      kind: 'process',
      x: 480,
      y: 500,
      w: 240,
      h: 80,
    },
  ],
  edges: [
    { from: 'caller', to: 'cli', label: 'invokes' },
    { from: 'policy', to: 'cli', label: 'config', style: 'dashed' },
    { from: 'cli', to: 'kernel', label: 'configure isolation' },
    { from: 'kernel', to: 'sandbox', label: 'restricts' },
  ],
};

export const diagrams: Record<string, ArchDiagram> = {
  lightrail,
  canvy,
};

export function getDiagram(slug: string): ArchDiagram | null {
  return diagrams[slug] ?? null;
}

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
      sub: 'traces · metrics · error codes',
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
  viewBox: [0, 0, 1200, 720],
  nodes: [
    // ---- Local mode (left) ----
    {
      id: 'localUser',
      label: 'Local Developer',
      sub: 'adhoc scripts',
      kind: 'user',
      x: 80,
      y: 40,
      w: 200,
      h: 72,
    },
    {
      id: 'cli',
      label: 'canvy CLI',
      sub: 'run · validate · build',
      kind: 'service',
      x: 80,
      y: 170,
      w: 200,
      h: 90,
    },
    {
      id: 'localPolicy',
      label: 'YAML Policy',
      sub: 'FS · network · limits',
      kind: 'data',
      x: 80,
      y: 320,
      w: 200,
      h: 76,
      rotate: -1.5,
    },
    // ---- Kubernetes mode (right) ----
    {
      id: 'platformUser',
      label: 'Platform Engineer',
      sub: 'kubectl apply -f',
      kind: 'user',
      x: 880,
      y: 40,
      w: 220,
      h: 72,
    },
    {
      id: 'operator',
      label: 'Canvy Operator',
      sub: 'reconciles Sandbox CRDs',
      kind: 'service',
      x: 860,
      y: 170,
      w: 240,
      h: 90,
    },
    {
      id: 'crd',
      label: 'Sandbox CRD',
      sub: 'apiVersion: canvy.dev/v1',
      kind: 'data',
      x: 880,
      y: 320,
      w: 200,
      h: 76,
      rotate: 1.8,
    },
    // ---- Shared isolation primitives ----
    {
      id: 'kernel',
      label: 'Linux Kernel',
      sub: 'namespaces · cgroups v2 · landlock',
      kind: 'boundary',
      x: 200,
      y: 450,
      w: 800,
      h: 110,
    },
    {
      id: 'process',
      label: 'Isolated Process',
      sub: 'one-shot · ephemeral · sub-second startup',
      kind: 'process',
      x: 400,
      y: 600,
      w: 400,
      h: 72,
    },
  ],
  edges: [
    { from: 'localUser', to: 'cli', label: 'invokes' },
    { from: 'localPolicy', to: 'cli', label: 'policy', style: 'dashed' },
    { from: 'platformUser', to: 'operator', label: 'applies CRD' },
    { from: 'crd', to: 'operator', label: 'spec', style: 'dashed' },
    { from: 'cli', to: 'kernel', label: 'configure isolation' },
    { from: 'operator', to: 'kernel', label: 'Pod sandbox', style: 'dashed' },
    { from: 'kernel', to: 'process', label: 'restricts' },
  ],
};

/* ---------------------------------- Gatex --------------------------------- */

export const gatex: ArchDiagram = {
  viewBox: [0, 0, 1200, 760],
  nodes: [
    {
      id: 'clients',
      label: 'LLM Clients',
      sub: 'agents · apps · users',
      kind: 'user',
      x: 60,
      y: 40,
      w: 220,
      h: 76,
    },
    {
      id: 'gateway',
      label: 'Gatex',
      sub: 'KV routing · limits · queue · batch',
      kind: 'service',
      x: 440,
      y: 180,
      w: 280,
      h: 96,
    },
    {
      id: 'kv',
      label: 'KV Cache State',
      sub: 'per-instance utilization',
      kind: 'data',
      x: 860,
      y: 40,
      w: 220,
      h: 76,
      rotate: -1.5,
    },
    {
      id: 'budget',
      label: 'Budget / Quota',
      sub: 'tokens per tenant per day',
      kind: 'data',
      x: 860,
      y: 160,
      w: 220,
      h: 76,
      rotate: 1.8,
    },
    {
      id: 'otlp',
      label: 'OTLP / Metrics',
      sub: 'TTFT · cache hit · queue depth',
      kind: 'infra',
      x: 860,
      y: 280,
      w: 220,
      h: 76,
    },
    // vLLM workers spread across the bottom
    {
      id: 'vllm1',
      label: 'vLLM #1',
      sub: 'GPU · serving model',
      kind: 'process',
      x: 80,
      y: 470,
      w: 240,
      h: 80,
    },
    {
      id: 'vllm2',
      label: 'vLLM #2',
      sub: 'GPU · serving model',
      kind: 'process',
      x: 400,
      y: 470,
      w: 240,
      h: 80,
    },
    {
      id: 'vllmN',
      label: 'vLLM #N …',
      sub: 'scale horizontally',
      kind: 'boundary',
      x: 720,
      y: 470,
      w: 240,
      h: 80,
    },
  ],
  edges: [
    { from: 'clients', to: 'gateway', label: 'requests' },
    { from: 'kv', to: 'gateway', label: 'cache state', style: 'dashed' },
    { from: 'budget', to: 'gateway', label: 'quota', style: 'dashed' },
    { from: 'gateway', to: 'otlp', label: 'metrics', style: 'dotted' },
    { from: 'gateway', to: 'vllm1', label: 'dispatch' },
    { from: 'gateway', to: 'vllm2', label: 'dispatch' },
    { from: 'gateway', to: 'vllmN', label: 'dispatch' },
  ],
};

export const diagrams: Record<string, ArchDiagram> = {
  lightrail,
  canvy,
  gatex,
};

export function getDiagram(slug: string): ArchDiagram | null {
  return diagrams[slug] ?? null;
}

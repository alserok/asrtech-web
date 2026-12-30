/**
 * Architecture diagram data.
 *
 * Each diagram is a collection of nodes (cards) and edges (connectors).
 * Coordinates are in the diagram's own SVG coordinate space — the canvas
 * scales them responsively to fit the container.
 *
 * Nodes are drawn as Kubernetes resources:
 *   deployment / statefulset — workload cards with replica pod dots and an
 *                              optional inner Pod template (containers)
 *   service                  — hexagon with port chips
 *   config                   — ConfigMap document (folded corner)
 *   crd                      — custom resource card
 *   user                     — actor outside the cluster
 *   process                  — plain process / binary (non-k8s)
 *   boundary                 — dashed group (namespace, cluster, kernel)
 *
 * `optional: true` marks opt-in components (dashed outline + tag).
 * Every edge carries a protocol label (HTTPS, RESP, OTLP/gRPC, K8s API, …).
 */

export type NodeKind =
  | 'deployment'
  | 'statefulset'
  | 'service'
  | 'config'
  | 'crd'
  | 'user'
  | 'process'
  | 'boundary';

export interface ArchContainer {
  name: string;
  /** Highlight as the product's sidecar container. */
  sidecar?: boolean;
}

/** Pod template drawn inside a workload card. */
export interface ArchPod {
  /** Containers of the pod template. */
  containers: ArchContainer[];
  /** Extra hint shown next to the Pod head, e.g. 'shared netns'. */
  note?: string;
}

export interface ArchNode {
  id: string;
  kind: NodeKind;
  label: string;
  sub?: string;
  /** Overrides the default kind badge (e.g. 'YAML' for a local policy file). */
  badge?: string;
  /** Opt-in component: dashed outline + 'optional' tag. */
  optional?: boolean;
  /** Replica pod dots for workload kinds. */
  replicas?: number;
  /** Pod template inside the workload card. */
  pod?: ArchPod;
  /** Port chips for services, e.g. [':8080']. */
  ports?: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArchEdge {
  from: string;
  to: string;
  /** Protocol / mechanism carried by this arrow, shown as a mono chip. */
  label: string;
  /** solid = data plane, dashed = control plane, dotted = telemetry. */
  style?: 'solid' | 'dashed' | 'dotted';
}

export interface ArchDiagram {
  viewBox: [number, number, number, number];
  nodes: ArchNode[];
  edges: ArchEdge[];
}

/* -------------------------------- Lightrail ------------------------------- */

export const lightrail: ArchDiagram = {
  viewBox: [0, 0, 1380, 780],
  nodes: [
    {
      id: 'ns',
      kind: 'boundary',
      label: 'namespace: ai-agents',
      x: 40,
      y: 120,
      w: 900,
      h: 620,
    },
    {
      id: 'agent',
      kind: 'deployment',
      label: 'Agent',
      sub: 'any framework · no SDK',
      replicas: 2,
      pod: {
        containers: [
          { name: 'agent' },
          { name: 'lightrail', sidecar: true },
        ],
        note: 'shared netns',
      },
      x: 400,
      y: 160,
      w: 260,
      h: 230,
    },
    {
      id: 'policy',
      kind: 'config',
      label: 'lightrail-policy',
      sub: 'hosts · schemas · masking',
      x: 90,
      y: 190,
      w: 220,
      h: 100,
    },
    {
      id: 'vault',
      kind: 'statefulset',
      label: 'vault',
      sub: 'secrets · request-time',
      optional: true,
      replicas: 1,
      x: 90,
      y: 400,
      w: 220,
      h: 110,
    },
    {
      id: 'redis',
      kind: 'statefulset',
      label: 'redis',
      sub: 'inmem · redis · pebble',
      optional: true,
      replicas: 1,
      x: 730,
      y: 190,
      w: 200,
      h: 110,
    },
    {
      id: 'otel',
      kind: 'deployment',
      label: 'otel-collector',
      sub: 'traces · metrics',
      optional: true,
      replicas: 1,
      x: 730,
      y: 560,
      w: 200,
      h: 110,
    },
    {
      id: 'external',
      kind: 'user',
      label: 'External APIs',
      sub: 'api.openai.com · MCP · SaaS',
      x: 1010,
      y: 330,
      w: 300,
      h: 100,
    },
  ],
  edges: [
    { from: 'policy', to: 'agent', label: 'volume', style: 'dashed' },
    { from: 'agent', to: 'vault', label: 'vault://' },
    { from: 'agent', to: 'redis', label: 'RESP' },
    {
      from: 'agent',
      to: 'external',
      label: 'HTTPS · HTTP/1.x · SSE/NDJSON · MCP',
    },
    { from: 'agent', to: 'otel', label: 'OTLP/gRPC · :4317', style: 'dotted' },
  ],
};

/* ---------------------------------- Canvy --------------------------------- */

export const canvy: ArchDiagram = {
  viewBox: [0, 0, 1380, 780],
  nodes: [
    // ---- local mode (left, no cluster) ----
    {
      id: 'localUser',
      kind: 'user',
      label: 'Local Developer',
      sub: 'adhoc scripts',
      x: 50,
      y: 70,
      w: 200,
      h: 80,
    },
    {
      id: 'cli',
      kind: 'process',
      label: 'canvy CLI',
      badge: 'CLI',
      sub: 'run · validate · build',
      x: 70,
      y: 200,
      w: 210,
      h: 100,
    },
    {
      id: 'localPolicy',
      kind: 'config',
      label: 'sandbox.yaml',
      badge: 'YAML',
      sub: 'fs · network · limits',
      x: 330,
      y: 200,
      w: 210,
      h: 100,
    },
    // ---- kubernetes mode (right) ----
    {
      id: 'cluster',
      kind: 'boundary',
      label: 'kubernetes cluster',
      x: 560,
      y: 60,
      w: 800,
      h: 420,
    },
    {
      id: 'platformUser',
      kind: 'user',
      label: 'Platform Engineer',
      sub: 'gitops · kubectl',
      x: 600,
      y: 110,
      w: 210,
      h: 80,
    },
    {
      id: 'sandboxCrd',
      kind: 'crd',
      label: 'Sandbox',
      sub: 'apiVersion: canvy.dev/v1',
      x: 880,
      y: 110,
      w: 230,
      h: 100,
    },
    {
      id: 'operator',
      kind: 'deployment',
      label: 'canvy-operator',
      sub: 'watch · reconcile',
      replicas: 1,
      x: 600,
      y: 250,
      w: 250,
      h: 120,
    },
    // ---- shared isolation primitives ----
    {
      id: 'kernel',
      kind: 'boundary',
      label: 'linux kernel',
      x: 50,
      y: 540,
      w: 1310,
      h: 200,
    },
    {
      id: 'isolated',
      kind: 'process',
      label: 'isolated process',
      sub: 'local · one-shot',
      x: 120,
      y: 610,
      w: 250,
      h: 96,
    },
    {
      id: 'sandboxContainer',
      kind: 'process',
      label: 'sandbox container',
      sub: 'in-cluster · one-shot',
      x: 700,
      y: 610,
      w: 270,
      h: 96,
    },
  ],
  edges: [
    { from: 'localUser', to: 'cli', label: 'exec · stdin/stdout' },
    { from: 'localPolicy', to: 'cli', label: 'YAML · parse', style: 'dashed' },
    { from: 'cli', to: 'isolated', label: 'spawn · subprocess' },
    { from: 'platformUser', to: 'sandboxCrd', label: 'K8s API · kubectl apply', style: 'dashed' },
    { from: 'sandboxCrd', to: 'operator', label: 'watch · K8s API', style: 'dashed' },
    { from: 'operator', to: 'sandboxContainer', label: 'create Pod · K8s API', style: 'dashed' },
    { from: 'sandboxCrd', to: 'sandboxContainer', label: 'spec · image + limits', style: 'dashed' },
  ],
};

/* ---------------------------------- Gatex --------------------------------- */

export const gatex: ArchDiagram = {
  viewBox: [0, 0, 1380, 800],
  nodes: [
    {
      id: 'clients',
      kind: 'user',
      label: 'LLM Clients',
      sub: 'agents · apps · batch',
      x: 40,
      y: 120,
      w: 210,
      h: 90,
    },
    {
      id: 'cluster',
      kind: 'boundary',
      label: 'kubernetes cluster',
      x: 300,
      y: 50,
      w: 1050,
      h: 700,
    },
    {
      id: 'gatexSvc',
      kind: 'service',
      label: 'gatex',
      sub: 'LoadBalancer · TLS',
      ports: [':8080'],
      x: 360,
      y: 120,
      w: 230,
      h: 120,
    },
    {
      id: 'gatex',
      kind: 'deployment',
      label: 'gatex',
      sub: 'KV routing · limits · queue',
      replicas: 3,
      x: 360,
      y: 300,
      w: 230,
      h: 130,
    },
    {
      id: 'vllmSvc',
      kind: 'service',
      label: 'vllm',
      sub: 'ClusterIP',
      ports: [':8000'],
      x: 900,
      y: 120,
      w: 210,
      h: 120,
    },
    {
      id: 'vllm',
      kind: 'statefulset',
      label: 'vLLM workers',
      sub: 'GPU · OpenAI-compatible',
      replicas: 3,
      x: 890,
      y: 300,
      w: 230,
      h: 130,
    },
    {
      id: 'quota',
      kind: 'config',
      label: 'tenant quotas',
      sub: 'tokens per tenant per day',
      optional: true,
      x: 620,
      y: 520,
      w: 220,
      h: 100,
    },
    {
      id: 'otel',
      kind: 'deployment',
      label: 'otel-collector',
      sub: 'TTFT · hit rate · queue',
      optional: true,
      replicas: 1,
      x: 900,
      y: 520,
      w: 220,
      h: 110,
    },
  ],
  edges: [
    { from: 'clients', to: 'gatexSvc', label: 'HTTPS · OpenAI API' },
    { from: 'gatexSvc', to: 'gatex', label: 'ClusterIP · :8080', style: 'dashed' },
    { from: 'gatex', to: 'vllmSvc', label: 'HTTP/1.1 · /v1/chat' },
    { from: 'vllmSvc', to: 'vllm', label: 'ClusterIP · :8000', style: 'dashed' },
    { from: 'quota', to: 'gatex', label: 'projected volume', style: 'dashed' },
    { from: 'gatex', to: 'otel', label: 'OTLP/gRPC · :4317', style: 'dotted' },
    { from: 'vllm', to: 'otel', label: 'OTLP/gRPC · metrics', style: 'dotted' },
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

export type ProductStatus = 'in-development' | 'beta' | 'released' | 'planned';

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
  /**
   * Ordered quick-start steps.
   * Each step's `titleKey` resolves to `dict.<product>.steps[titleKey]`
   * at render time so step labels stay translatable.
   */
  quickStart: QuickStartStep[];
}

/** One code block in the product's Quick Start section. */
export interface QuickStartStep {
  /** Key into `dict.<product>.steps` for the translated step label. */
  titleKey: string;
  /** Language label shown in the code-block header (bash / yaml / docker / …). */
  language: string;
  /** The code itself — comments may be left in English if desired. */
  code: string;
}

/**
 * Single source of truth for product metadata.
 * Localized copy lives in src/i18n/{en,ru,es}.ts under `lightrail`.
 */
export const products: ProductMeta[] = [
  {
    slug: 'lightrail',
    status: 'beta',
    path: 'products/lightrail',
    repoUrl: 'https://github.com/alserok/lightrail',
    docsUrl: 'https://github.com/alserok/lightrail#documentation',
    dockerUrl: 'https://github.com/alserok/lightrail/pkgs/container/lightrail',
    chips: ['apache-2.0', 'ai', 'mcp', 'sidecar', 'validation', 'secrets', 'telemetry', 'masking'],
    roadmap: ['HTTP/2', 'gRPC', 'SQL', 'WebSocket'],
    quickStart: [
      {
        titleKey: 'policy',
        language: 'yaml',
        code:
`port: 15001
throughput:
  max_concurrent_connections: 64

rules:
  - endpoint:
      type: exact
      value: api.openai.com
    rule:
      upstream_timeout: 30s
      schema:
        type: object
        required: [model, messages]`,
      },
      {
        titleKey: 'validate',
        language: 'bash',
        code:
`docker run --rm \\
  -v "\${PWD}/lightrail.yaml:/c.yaml:ro" \\
  ghcr.io/alserok/lightrail:latest \\
  --validate --config /c.yaml`,
      },
      {
        titleKey: 'compose',
        language: 'bash',
        code:
`git clone --branch beta --depth 1 https://github.com/alserok/lightrail.git
cd lightrail
docker compose -f examples/docker/docker-compose.yml up`,
      },
      {
        titleKey: 'k8s',
        language: 'bash',
        code:
`kubectl apply -f https://raw.githubusercontent.com/alserok/lightrail/beta/examples/kubernetes/serviceaccount.yaml
kubectl apply -f https://raw.githubusercontent.com/alserok/lightrail/beta/examples/kubernetes/configmap.yaml
kubectl apply -f https://raw.githubusercontent.com/alserok/lightrail/beta/examples/kubernetes/deployment.yaml`,
      },
    ],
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
    quickStart: [
      {
        titleKey: 'install',
        language: 'bash',
        code: 'go install github.com/alserok/canvy/cmd/canvy@latest',
      },
      {
        titleKey: 'policy',
        language: 'yaml',
        code:
`fs:
  - mount: /app
    readonly: true
network: none
limits:
  memory: 256MB
  cpu: 5s`,
      },
      {
        titleKey: 'run',
        language: 'bash',
        code: 'canvy run --policy policy.yaml -- python3 /app/script.py',
      },
      {
        titleKey: 'k8s',
        language: 'bash',
        code: 'kubectl apply -f https://raw.githubusercontent.com/alserok/canvy/main/deploy/operator.yaml',
      },
    ],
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
    quickStart: [
      {
        titleKey: 'install',
        language: 'bash',
        code: 'go install github.com/alserok/gatex/cmd/gatex@latest',
      },
      {
        titleKey: 'config',
        language: 'yaml',
        code:
`listen: :8080
upstreams:
  - name: vllm-main
    endpoint: http://vllm:8000
    kv_cache_probe: /health
routing:
  strategy: kv-prefix
queue:
  max_size: 256
  timeout: 30s
budgets:
  - tenant: default
    tokens_per_day: 1_000_000`,
      },
      {
        titleKey: 'run',
        language: 'bash',
        code: 'gatex run --config gatex.yaml',
      },
      {
        titleKey: 'helm',
        language: 'bash',
        code: 'helm install gatex oci://ghcr.io/alserok/charts/gatex',
      },
    ],
  },
];

export function getProduct(slug: string): ProductMeta | undefined {
  return products.find((p) => p.slug === slug);
}

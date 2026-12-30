export const en = {
  meta: {
    siteName: 'asrtech',
    homeTitle: 'asrtech — minimal software for engineers',
    homeDescription:
      'Small, focused, open-source tools for engineers. Start with Lightrail: the network boundary for AI agents.',
    notFoundTitle: 'Page not found — asrtech',
  },
  a11y: {
    skipToContent: 'Skip to content',
    themeToggle: 'Toggle color theme',
    languageSwitcher: 'Language',
    logoHome: 'asrtech — home',
  },
  nav: {
    products: 'Products',
    github: 'GitHub',
  },
  search: {
    open: 'Search',
    placeholder: 'Search products, capabilities, commands…',
    close: 'Close search',
    noResults: 'No results for “{query}”',
    noResultsHint: 'Try a product name, capability, or command.',
    groups: {
      product: 'Product',
      page: 'Principle',
      section: 'Section',
      feature: 'Capability',
      command: 'Quick start',
    },
    hints: {
      navigate: 'Navigate',
      open: 'Open',
      close: 'Close',
    },
  },
  hero: {
    eyebrow: 'Software hub',
    title: 'Minimal software, built to be trusted.',
    subtitle:
      'asrtech builds small, focused tools for engineers. Every product is open source, documented, and ships as a single binary with no surprises.',
    ctaPrimary: 'Browse products',
    ctaSecondary: 'View on GitHub',
  },
  principles: {
    heading: 'Principles',
    items: [
      {
        title: 'Open source first',
        text: 'Source, issues, and roadmap live in the open. You can read the code before you trust it.',
      },
      {
        title: 'Minimal by default',
        text: 'One binary, one config file, no control plane. Nothing you did not ask for.',
      },
      {
        title: 'Fail closed',
        text: 'When a policy cannot be evaluated, the request is refused — never silently forwarded.',
      },
    ],
  },
  products: {
    heading: 'Products',
    subheading: 'Open-source tools with one clear job each.',
    viewDetails: 'View details',
    starsLabel: 'GitHub stars',
    status: {
      'in-development': 'In development',
      beta: 'Beta',
      released: 'Released',
      planned: 'Planned',
    } as Record<string, string>,
  },
  footer: {
    tagline: 'Minimal software for engineers.',
    productsLabel: 'Products',
    rights: '© 2026 asrtech. All rights reserved.',
    builtWith: 'Built with Astro.',
  },
  product: {
    backToProducts: 'All products',
    repository: 'GitHub repository',
    dockerImage: 'Docker image',
    dockerPull: 'Pull the image',
    docs: 'Documentation',
    overview: 'Overview',
    capabilities: 'Capabilities',
    releases: 'Releases',
    releasesEmpty:
      'No releases yet — the first one will appear here as soon as it ships.',
    releasesViewAll: 'All releases on GitHub',
    preRelease: 'Pre-release',
    architecture: 'Architecture',
    quickStart: 'Quick start',
    docker: 'Docker',
    statusTitle: 'Status',
    notYetTitle: 'Not yet implemented',
    copy: 'Copy',
    copied: 'Copied',
    dockerNote:
      'The image is built from a distroless base as a non-root user. Tags are published together with releases.',
  },
  lightrail: {
    name: 'Lightrail',
    tagline: 'The network boundary for AI agents.',
    summary:
      'Allowlist every outbound connection, broker secrets at request time, validate and redact every payload — one static binary, no control plane.',
    description: [
      'An AI agent will happily send your API key to a domain it hallucinated, or leak credentials in a JSON body nobody ever inspected. You cannot fix this inside the application — the agent writes its own requests. The only place left to govern them is the network boundary.',
      'Lightrail runs as a sidecar in the same network namespace and captures outbound TCP transparently — no Envoy, no Istio, no changes to your app or your agent. Rules, secrets, schemas and masking are described in YAML and travel through GitOps or CI.',
    ],
    features: [
      {
        title: 'Egress allowlisting',
        text: 'Rules match on host or TLS SNI — exact, wildcard, or regexp. No match means denied, and an empty config denies everything.',
      },
      {
        title: 'Secret brokering',
        text: 'References like vault://… are resolved at request time and injected into a header, query param, or JSON path. Values never land in config, logs, or the prompt.',
      },
      {
        title: 'Payload validation',
        text: 'The entire request body is checked against JSON Schema — JSON-RPC and MCP envelopes included.',
      },
      {
        title: 'PII redaction',
        text: 'Headers, query params, JSON paths, custom regexes, and seven built-in detectors scrub PII on the way out and on the way back.',
      },
      {
        title: 'Response caching',
        text: 'Per-rule caching in-process, Redis, or embedded on-disk. A runtime cache failure degrades to a miss, never a block.',
      },
      {
        title: 'OpenTelemetry tracing & metrics',
        text: 'Every decision is traced over OTLP with stable JSON error codes you can alert on. Request, cache and policy metrics export over OTLP or a Prometheus scrape.',
      },
    ],
    compatibility: {
      heading: 'Supported providers & frameworks',
      intro:
        'Lightrail works below your agent, not inside it — no SDK, plugin, or code change. Any HTTP/1.x framework or model API is governed transparently, and secrets can come from the backends you already run.',
      columns: {
        category: 'Category',
        support: 'Support',
      },
      groups: {
        secrets: {
          title: 'Secret providers',
          note: 'Resolved at request time and injected into a header, query param, or JSON body path.',
        },
        frameworks: {
          title: 'Agent frameworks',
          note: 'Framework-agnostic over HTTP/1.x: the agent talks to its dependencies as usual and Lightrail intercepts the egress.',
        },
        protocols: {
          title: 'Model & tool protocols',
          note: 'Hosts and TLS SNI can be allowlisted as-is. Body inspection, secret injection, and masking require mitm_hosts for that host.',
        },
        observability: {
          title: 'Observability',
          note: 'Traces export over OTLP, and request, cache, and policy metrics export over OTLP or a Prometheus scrape.',
        },
        cache: {
          title: 'Response cache',
          note: 'Opt-in per rule with cache_ttl; only GET/HEAD 2xx responses are stored, after masking.',
        },
      },
    },
    train: {
      label:
        'Interactive 3D scene: a light-rail train carries agent traffic through the Lightrail gate — green packets pass, red ones are denied.',
      hint: 'drag to orbit · scroll to zoom',
    },
    steps: {
      policy: 'Write your first policy',
      validate: 'Validate it with the published image',
      compose: 'Run the full agent demo with Docker Compose (Linux or WSL2)',
      k8s: 'Or deploy the sidecar on Kubernetes',
    },
    dockerPull: 'docker pull ghcr.io/alserok/lightrail:latest',
    statusNote:
      'Lightrail 0.0.1 is the first public beta. Transparent Linux capture, JSON Schema validation, secret brokering, masking, caching, tracing and metrics work today; HTTP/2, gRPC, SQL and WebSocket are not implemented yet.',
    callout:
      'It fails closed. An unmatched destination, a missing secret, or a payload it cannot inspect is refused — never forwarded.',
  },
  canvy: {
    name: 'Canvy',
    tagline: 'The ephemeral exec wrapper.',
    summary:
      'Run any generated script — Python, Bash, JS — in an isolated sandbox defined by a YAML policy. Use locally via CLI or deploy as a Kubernetes operator. No container overhead, no manual seccomp.',
    description: [
      'AI agents constantly need to run generated scripts, but spinning up a full container or micro-VM (Firecracker) for every command is too slow and complex. Standard exec gives the agent access to the entire host filesystem and network, while hand-crafting bwrap, nsjail or seccomp profiles is beyond most developers.',
      'Canvy is a wrapper that takes a command and a YAML policy — "read-only /app", "no network", "256 MB RAM and 5 sec CPU" — and launches the process instantly in an isolated environment via native Linux kernel primitives: namespaces, cgroups v2 and landlock. The same engine runs as a Kubernetes operator, reconciling Sandbox CRDs into isolated Pods.',
    ],
    features: [
      {
        title: 'YAML-driven policy',
        text: 'Filesystem mounts, network rules, resource caps and seccomp filters described in a single, version-controlled file — no handwritten profiles.',
      },
      {
        title: 'Filesystem sandbox',
        text: 'Per-rule mounts — read-only root, bind-mounted inputs, writable scratch. The process sees only what the policy allows.',
      },
      {
        title: 'Network isolation',
        text: 'Allow outbound by default, restrict to specific hosts, or deny entirely. DNS and loopback handled explicitly.',
      },
      {
        title: 'Resource limits',
        text: 'CPU time, wall-clock timeout, memory ceiling and max file size enforced by cgroups v2. A violation kills the process — no runaway agent.',
      },
      {
        title: 'Kernel-native isolation',
        text: 'Linux namespaces, cgroups v2 and landlock — the same primitives Docker uses, but without the orchestration overhead. One-shot, sub-second startup.',
      },
      {
        title: 'One-shot execution',
        text: 'The process runs, exits, and its resources are reclaimed. No daemon, no lingering namespaces, no cleanup scripts.',
      },
      {
        title: 'Kubernetes operator',
        text: 'Deploy as a controller in your cluster. Users submit Sandbox CRDs; the operator reconciles them into fully isolated Pods with no Dockerfiles or Helm templates to maintain.',
      },
    ],
    steps: {
      install: 'Install the binary',
      policy: 'Write a policy',
      run: 'Run locally',
      k8s: 'Or deploy as a Kubernetes operator',
    },
    dockerPull: 'docker pull alserok/canvy:latest',
    statusNote:
      'Canvy is under active development. The Linux path works today; macOS, Windows and WASM fallback are on the way.',
    callout:
      'It is ephemeral by design. Every run starts clean, runs isolated, and leaves nothing behind — no daemon, no shared state, no lingering namespaces.',
  },
  gatex: {
    name: 'Gatex',
    tagline: 'The LLM traffic controller.',
    summary:
      'Stateful gateway in front of your vLLM, SGLang or any LLM deployment. KV-cache-aware routing, per-tenant token budgets, queueing and dynamic batching — so every GPU dollar buys tokens, not queue time.',
    description: [
      'Deploying LLMs is the easy part. Running them efficiently at multi-tenant scale is where things break: naive round-robin sends requests to instances with cold KV caches, unbounded bursts OOM the worker, and a noisy neighbor burns the shared budget. Standard API gateways see HTTP — they cannot see the KV cache, the running batch, or the token counter.',
      'Gatex sits in front of your vLLM (or SGLang) fleet and understands the LLM data plane. It routes every request to the instance most likely to cache-hit, enforces per-tenant token quotas before the request reaches the GPU, smooths bursts with a bounded queue, and coalesces compatible requests into dynamic batches. It also exposes per-model, per-tenant metrics over OTLP so your SLOs actually reflect what the GPU is doing.',
    ],
    features: [
      {
        title: 'KV-cache-aware routing',
        text: 'Each request is routed to the instance whose KV cache already holds the most prefix. Fewer cache evictions, higher hit rate, lower TTFT — no changes to the model.',
      },
      {
        title: 'Token budgeting',
        text: 'Per-tenant, per-model, per-day limits enforced before the request touches the GPU. Exceeded quotas short-circuit to a 429 — no wasted compute.',
      },
      {
        title: 'Request queueing',
        text: 'Bounded, priority-aware queue that smooths bursts instead of shedding them. FIFO by default, with tenant and urgency overrides.',
      },
      {
        title: 'Dynamic batching',
        text: 'Compatible in-flight requests are coalesced into the same forward pass up to the worker\'s max batch size. Lower latency at the same GPU cost.',
      },
      {
        title: 'Cost attribution',
        text: 'Every token is tagged with tenant, model and route. End-of-day reports match your cloud bill to the team that generated the load.',
      },
      {
        title: 'LLM-native observability',
        text: 'Tokens/sec, cache hit ratio, queue depth, batch utilization and time-to-first-token per model and per tenant — exported over OTLP.',
      },
      {
        title: 'Failover routing',
        text: 'Health-aware fallback between instances and model providers. A degraded worker is drained, not hammered.',
      },
      {
        title: 'Multi-tenant isolation',
        text: 'Separate rate limits, quotas and routing policies per tenant — one Gatex instance serves every team without cross-tenant leakage.',
      },
    ],
    steps: {
      install: 'Install the binary',
      config: 'Write the gateway config',
      run: 'Run Gatex',
      helm: 'Or install via Helm (Kubernetes)',
    },
    dockerPull: 'docker pull alserok/gatex:latest',
    statusNote:
      'Gatex is under active development. The vLLM path works today; SGLang, TensorRT-LLM and multi-tenant isolation are on the way.',
    callout:
      'It sees what HTTP gateways cannot — the KV cache, the running batch and the token counter. That is the only way to route LLM traffic efficiently.',
  },
};

export type Dict = typeof en;

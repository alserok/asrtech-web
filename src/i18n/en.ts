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
        title: 'OpenTelemetry tracing',
        text: 'Every decision is traced over OTLP with stable JSON error codes you can alert on.',
      },
    ],
    quickStart:
      '# 1. Install the CLI and sidecar into your GOBIN\ngo install github.com/alserok/lightrail/cmd/lightrail@latest\ngo install github.com/alserok/lightrail/cmd/lightrail-sidecar@latest\n\n# 2. Check that a config parses — works on any OS\nlightrail config validate --config examples/config.yaml\n\n# 3. Run the sidecar against it\nlightrail-sidecar --config examples/config.yaml',
    dockerPull: 'docker pull alserok/lightrail:latest',
    statusNote:
      'Lightrail is under active development. The core path works today; HTTP/2, gRPC, SQL and WebSocket support are on the way.',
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
    quickStart:
      '# 1. Install the binary\ngo install github.com/alserok/canvy/cmd/canvy@latest\n\n# 2. Write a policy\ncat <<EOF > policy.yaml\nfs:\n  - mount: /app\n    readonly: true\nnetwork: none\nlimits:\n  memory: 256MB\n  cpu: 5s\nEOF\n\n# 3. Run locally\ncanvy run --policy policy.yaml -- python3 /app/script.py\n\n# 4. Or deploy as a Kubernetes operator\nkubectl apply -f https://raw.githubusercontent.com/alserok/canvy/main/deploy/operator.yaml',
    dockerPull: 'docker pull alserok/canvy:latest',
    statusNote:
      'Canvy is under active development. The Linux path works today; macOS, Windows and WASM fallback are on the way.',
    callout:
      'It is ephemeral by design. Every run starts clean, runs isolated, and leaves nothing behind — no daemon, no shared state, no lingering namespaces.',
  },
};

export type Dict = typeof en;

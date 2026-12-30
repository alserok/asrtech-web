/**
 * Language-neutral compatibility data for Lightrail.
 * Localized category titles and notes live in dict.lightrail.compatibility.
 */
export type CompatibilityGroupId =
  | 'secrets'
  | 'frameworks'
  | 'protocols'
  | 'observability'
  | 'cache';

export interface CompatibilityItem {
  name: string;
  /** Optional reference scheme, protocol, or qualifier shown in monospace. */
  code?: string;
}

export interface CompatibilityGroup {
  id: CompatibilityGroupId;
  items: CompatibilityItem[];
}

export const lightrailCompatibility: CompatibilityGroup[] = [
  {
    id: 'secrets',
    items: [
      { name: 'HashiCorp Vault', code: 'vault://' },
      { name: 'AWS Secrets Manager', code: 'aws-sm://' },
      { name: 'Google Cloud Secret Manager', code: 'gcp-sm://' },
      { name: 'Azure Key Vault', code: 'azure-kv://' },
      { name: 'Kubernetes Secrets', code: 'k8s://' },
      { name: 'Encrypted file', code: 'file://' },
      { name: 'Environment variables', code: 'env://' },
    ],
  },
  {
    id: 'frameworks',
    items: [
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'LlamaIndex' },
      { name: 'CrewAI' },
      { name: 'AutoGen' },
      { name: 'OpenAI Agents SDK' },
      { name: 'Custom agents' },
    ],
  },
  {
    id: 'protocols',
    items: [
      { name: 'OpenAI-compatible APIs' },
      { name: 'Anthropic API' },
      { name: 'Ollama', code: '/api/chat' },
      { name: 'MCP', code: 'JSON-RPC/HTTP' },
      { name: 'Any HTTP/1.x API' },
    ],
  },
  {
    id: 'observability',
    items: [
      { name: 'OpenTelemetry', code: 'OTLP' },
      { name: 'Prometheus', code: 'scrape' },
    ],
  },
  {
    id: 'cache',
    items: [
      { name: 'In-process memory' },
      { name: 'Redis' },
      { name: 'Pebble', code: 'RocksDB-compatible' },
    ],
  },
];

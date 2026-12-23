import type { Dict } from './en';

export const es: Dict = {
  meta: {
    siteName: 'asrtech',
    homeTitle: 'asrtech — software minimalista para ingenieros',
    homeDescription:
      'Herramientas pequeñas, enfocadas y de código abierto para ingenieros. Empieza con Lightrail: la red de perímetro para agentes de IA.',
    notFoundTitle: 'Página no encontrada — asrtech',
  },
  a11y: {
    skipToContent: 'Saltar al contenido',
    themeToggle: 'Cambiar el tema de color',
    languageSwitcher: 'Idioma',
    logoHome: 'asrtech — inicio',
  },
  nav: {
    products: 'Productos',
    github: 'GitHub',
  },
  hero: {
    eyebrow: 'Hub de software',
    title: 'Software minimalista en el que se puede confiar.',
    subtitle:
      'asrtech crea herramientas pequeñas y enfocadas para ingenieros. Cada producto es de código abierto, está documentado y se entrega como un único binario, sin sorpresas.',
    ctaPrimary: 'Ver productos',
    ctaSecondary: 'Ver en GitHub',
  },
  principles: {
    heading: 'Principios',
    items: [
      {
        title: 'Código abierto primero',
        text: 'El código, los issues y la hoja de ruta están a la vista. Puedes leerlo antes de confiar en ello.',
      },
      {
        title: 'Minimalista por defecto',
        text: 'Un binario, un archivo de configuración, sin plano de control. Nada que no hayas pedido.',
      },
      {
        title: 'Fallar cerrado',
        text: 'Si una política no se puede evaluar, la petición se rechaza — nunca se reenvía en silencio.',
      },
    ],
  },
  products: {
    heading: 'Productos',
    subheading: 'Herramientas de código abierto, cada una con una tarea clara.',
    viewDetails: 'Ver detalles',
    starsLabel: 'estrellas en GitHub',
    status: {
      'in-development': 'En desarrollo',
      released: 'Publicado',
      planned: 'Planificado',
    },
  },
  footer: {
    tagline: 'Software minimalista para ingenieros.',
    productsLabel: 'Productos',
    rights: '© 2026 asrtech. Todos los derechos reservados.',
    builtWith: 'Creado con Astro.',
  },
  product: {
    backToProducts: 'Todos los productos',
    repository: 'Repositorio en GitHub',
    dockerImage: 'Imagen de Docker',
    dockerPull: 'Descargar la imagen',
    docs: 'Documentación',
    overview: 'Descripción',
    capabilities: 'Capacidades',
    releases: 'Lanzamientos',
    releasesEmpty:
      'Aún no hay lanzamientos — el primero aparecerá aquí en cuanto se publique.',
    releasesViewAll: 'Todos los lanzamientos en GitHub',
    preRelease: 'Prelanzamiento',
    quickStart: 'Inicio rápido',
    docker: 'Docker',
    statusTitle: 'Estado',
    statusNote:
      'Lightrail está en desarrollo activo. El camino principal ya funciona; la compatibilidad con HTTP/2, gRPC, SQL y WebSocket está en camino.',
    notYetTitle: 'Aún no implementado',
    copy: 'Copiar',
    copied: 'Copiado',
    dockerNote:
      'La imagen se construye sobre una base distroless, como usuario no privilegiado. Las etiquetas se publican junto con las versiones.',
    callout:
      'Falla cerrado: un destino que no coincide, un secreto ausente o una carga que no se puede inspeccionar se rechazan — nunca se reenvían.',
  },
  lightrail: {
    name: 'Lightrail',
    tagline: 'La red de perímetro para agentes de IA.',
    summary:
      'Autoriza cada conexión saliente, distribuye secretos en el momento de la petición, valida y redacta cada carga útil — un binario estático, sin plano de control.',
    description: [
      'Un agente de IA enviará sin problema su clave de API a un dominio que inventó, o filtrará credenciales en un cuerpo JSON que nadie inspeccionó. Esto no se puede arreglar dentro de la aplicación — el agente escribe sus propias peticiones. El único lugar donde aún se pueden gobernar es la red de perímetro.',
      'Lightrail funciona como sidecar en el mismo espacio de red y captura el TCP saliente de forma transparente — sin Envoy, Istio y sin cambios en tu aplicación o agente. Reglas, secretos, esquemas y enmascaramiento se describen en YAML y pasan por GitOps o CI.',
    ],
    features: [
      {
        title: 'Lista blanca de egress',
        text: 'Las reglas coinciden con el host o el SNI TLS — exact, wildcard o regexp. Sin coincidencia se deniega; una configuración vacía lo deniega todo.',
      },
      {
        title: 'Intermediación de secretos',
        text: 'Referencias como vault://… se resuelven en el momento de la petición y se inyectan en una cabecera, un parámetro de consulta o una ruta JSON. El valor nunca llega a la configuración, los registros ni al prompt.',
      },
      {
        title: 'Validación de cargas',
        text: 'Todo el cuerpo de la petición se valida con JSON Schema — incluidos los sobres JSON-RPC y MCP.',
      },
      {
        title: 'Redacción de PII',
        text: 'Cabeceras, parámetros de consulta, rutas JSON, regex propios y siete detectores integrados eliminan PII en ambos sentidos.',
      },
      {
        title: 'Caché de respuestas',
        text: 'Caché por regla en proceso, Redis o en disco. Un fallo de caché en tiempo de ejecución cuenta como miss, nunca como bloqueo.',
      },
      {
        title: 'Trazas de OpenTelemetry',
        text: 'Cada decisión se traza por OTLP con códigos de error JSON estables sobre los que se puede alertar.',
      },
    ],
    quickStart:
      '# 1. Instalar el CLI y el sidecar en tu GOBIN\ngo install github.com/alserok/lightrail/cmd/lightrail@latest\ngo install github.com/alserok/lightrail/cmd/lightrail-sidecar@latest\n\n# 2. Comprobar que la configuración se analiza — en cualquier SO\nlightrail config validate --config examples/config.yaml\n\n# 3. Ejecutar el sidecar con ella\nlightrail-sidecar --config examples/config.yaml',
    dockerPull: 'docker pull alserok/lightrail:latest',
  },
};

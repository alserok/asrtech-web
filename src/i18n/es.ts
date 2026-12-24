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
    architecture: 'Arquitectura',
    quickStart: 'Inicio rápido',
    docker: 'Docker',
    statusTitle: 'Estado',
    notYetTitle: 'Aún no implementado',
    copy: 'Copiar',
    copied: 'Copiado',
    dockerNote:
      'La imagen se construye sobre una base distroless, como usuario no privilegiado. Las etiquetas se publican junto con las versiones.',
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
    statusNote:
      'Lightrail está en desarrollo activo. El camino principal ya funciona; la compatibilidad con HTTP/2, gRPC, SQL y WebSocket está en camino.',
    callout:
      'Falla cerrado: un destino que no coincide, un secreto ausente o una carga que no se puede inspeccionar se rechazan — nunca se reenvían.',
  },
  canvy: {
    name: 'Canvy',
    tagline: 'El envoltorio efímero para ejecutar código.',
    summary:
      'Ejecuta cualquier script generado — Python, Bash, JS — en un sandbox aislado definido por una política YAML. Úsalo localmente vía CLI o despliégalo como operador de Kubernetes. Sin sobrecarga de contenedores, sin seccomp manual.',
    description: [
      'Los agentes de IA necesitan ejecutar scripts generados constantemente, pero levantar un contenedor completo o una micro-VM (Firecracker) para cada comando es demasiado lento y complejo. El exec estándar da al agente acceso al sistema de archivos y la red completos del host, mientras que configurar a mano bwrap, nsjail o perfiles seccomp está fuera del alcance de la mayoría de los desarrolladores.',
      'Canvy es un envoltorio que toma un comando y una política YAML — "solo lectura en /app", "sin red", "256 MB de RAM y 5 s de CPU" — y lanza el proceso al instante en un entorno aislado mediante primitivas nativas del kernel Linux: namespaces, cgroups v2 y landlock. El mismo motor funciona como operador de Kubernetes, reconciliando CRDs Sandbox en Pods aislados.',
    ],
    features: [
      {
        title: 'Política YAML',
        text: 'Sistema de archivos, red, recursos y filtros seccomp descritos en un único archivo bajo control de versiones — sin perfiles escritos a mano.',
      },
      {
        title: 'Sandbox de sistema de archivos',
        text: 'Montajes por regla: raíz solo lectura, bind-mount de entradas, directorio temporal escribible. El proceso solo ve lo que permite la política.',
      },
      {
        title: 'Aislamiento de red',
        text: 'Permitir saliente por defecto, restringir a hosts concretos o denegar por completo. DNS y loopback manejados de forma explícita.',
      },
      {
        title: 'Límites de recursos',
        text: 'Tiempo de CPU, timeout de reloj, techo de memoria y tamaño máximo de archivo impuestos por cgroups v2. Una violación mata el proceso — el agente no se desboca.',
      },
      {
        title: 'Aislamiento nativo del kernel',
        text: 'Namespaces de Linux, cgroups v2 y landlock — las mismas primitivas que usa Docker, pero sin sobrecarga de orquestación. Ejecución única, arranque en menos de un segundo.',
      },
      {
        title: 'Ejecución única',
        text: 'El proceso se ejecuta, termina y sus recursos se reclaman. Sin demonio, sin namespaces residuales, sin scripts de limpieza.',
      },
      {
        title: 'Operador de Kubernetes',
        text: 'Se despliega como controlador en tu clúster. Los usuarios envían CRDs Sandbox; el operador los reconcilia en Pods totalmente aislados, sin Dockerfiles ni plantillas Helm.',
      },
    ],
    quickStart:
      '# 1. Instalar el binario\ngo install github.com/alserok/canvy/cmd/canvy@latest\n\n# 2. Escribir una política\ncat <<EOF > policy.yaml\nfs:\n  - mount: /app\n    readonly: true\nnetwork: none\nlimits:\n  memory: 256MB\n  cpu: 5s\nEOF\n\n# 3. Ejecutar localmente\ncanvy run --policy policy.yaml -- python3 /app/script.py\n\n# 4. O desplegar como operador de Kubernetes\nkubectl apply -f https://raw.githubusercontent.com/alserok/canvy/main/deploy/operator.yaml',
    dockerPull: 'docker pull alserok/canvy:latest',
    statusNote:
      'Canvy está en desarrollo activo. El camino Linux ya funciona; macOS, Windows y el fallback WASM están en camino.',
    callout:
      'Es efímero por diseño. Cada ejecución empieza limpia, corre aislada y no deja nada atrás — ni demonio, ni estado compartido, ni namespaces residuales.',
  },
  gatex: {
    name: 'Gatex',
    tagline: 'El controlador de tráfico para LLM.',
    summary:
      'Pasarela stateful delante de vLLM, SGLang o cualquier despliegue LLM. Enrutamiento consciente de la caché KV, presupuestos de tokens por tenant, cola y batching dinámico — para que cada dólar de GPU compre tokens, no tiempo en cola.',
    description: [
      'Desplegar un LLM es la parte fácil. Ejecutarlo de forma eficiente a escala multi-tenant es donde las cosas se rompen: el round-robin ingenuo envía peticiones a instancias con caché KV fría, las ráfagas ilimitadas revientan el worker por OOM y un tenant ruidoso quema el presupuesto compartido. Las pasarelas API estándar solo ven HTTP — no ven la caché KV, el batch en curso ni el contador de tokens.',
      'Gatex se sitúa delante de tu flota de vLLM (o SGLang) y entiende el plano de datos del LLM. Enruta cada petición a la instancia cuya caché KV ya contiene el mayor prefijo, aplica cuotas de tokens por tenant antes de que la petición toque la GPU, suaviza las ráfagas con una cola acotada y coalesce peticiones compatibles en batches dinámicos. Además expone métricas por modelo y por tenant sobre OTLP — así tus SLO reflejan realmente lo que hace la GPU.',
    ],
    features: [
      {
        title: 'Enrutamiento por caché KV',
        text: 'Cada petición se enruta a la instancia con mayor coincidencia de prefijo en la caché KV. Menos evicciones, mayor hit rate, menor TTFT — sin cambios en el modelo.',
      },
      {
        title: 'Presupuesto de tokens',
        text: 'Límites por tenant/modelo/día aplicados antes de que la petición toque la GPU. Cuota superada → 429, sin compute desperdiciado.',
      },
      {
        title: 'Cola de peticiones',
        text: 'Cola acotada con prioridades: suaviza las ráfagas en vez de descartarlas. FIFO por defecto, con overrides por tenant y urgencia.',
      },
      {
        title: 'Batching dinámico',
        text: 'Las peticiones en vuelo compatibles se coalescen en un mismo forward pass hasta el max-batch-size del worker. Menor latencia al mismo coste de GPU.',
      },
      {
        title: 'Atribución de coste',
        text: 'Cada token se etiqueta con tenant, modelo y ruta. Los informes de fin de día cuadran con la factura de la nube hasta el equipo que generó la carga.',
      },
      {
        title: 'Observabilidad nativa LLM',
        text: 'Tokens/seg, hit ratio de caché, profundidad de cola, utilización del batch y TTFT por modelo y por tenant — exportados por OTLP.',
      },
      {
        title: 'Enrutamiento con failover',
        text: 'Conmutación consciente de salud entre instancias y proveedores de modelos. Un worker degradado se drena, no se machaca.',
      },
      {
        title: 'Aislamiento multi-tenant',
        text: 'Rate limits, cuotas y políticas de enrutamiento separadas por tenant — un solo Gatex atiende a todos los equipos sin fugas cruzadas.',
      },
    ],
    quickStart:
      '# 1. Desplegar con Docker Compose (un worker vLLM)\ngo install github.com/alserok/gatex/cmd/gatex@latest\n\ncat <<EOF > gatex.yaml\nlisten: :8080\nupstreams:\n  - name: vllm-main\n    endpoint: http://vllm:8000\n    kv_cache_probe: /health\nrouting:\n  strategy: kv-prefix\nqueue:\n  max_size: 256\n  timeout: 30s\nbudgets:\n  - tenant: default\n    tokens_per_day: 1_000_000\nEOF\n\ngatex run --config gatex.yaml\n\n# 2. O instalar en Kubernetes vía Helm\nhelm install gatex oci://ghcr.io/alserok/charts/gatex',
    dockerPull: 'docker pull alserok/gatex:latest',
    statusNote:
      'Gatex está en desarrollo activo. El camino vLLM ya funciona; SGLang, TensorRT-LLM y el aislamiento multi-tenant están en camino.',
    callout:
      'Ve lo que las pasarelas HTTP no ven — la caché KV, el batch en curso y el contador de tokens. Es la única forma de enrutar tráfico LLM de forma eficiente.',
  },
};

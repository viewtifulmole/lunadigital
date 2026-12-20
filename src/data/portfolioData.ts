export type SectionKey = 'logistica' | 'tecnologia' | 'infraestructura' | 'seguridad' | 'marketing';

export interface MediaItem {
  type: 'image' | 'youtube' | 'video';
  src: string;
  caption: string;
}

export interface PortfolioPoint {
  id: string;
  title: string;
  desc: string;
  media: MediaItem[];
}

export interface PortfolioSection {
  key: SectionKey;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  points: PortfolioPoint[];
}

export interface NicheSlide {
  src: string;
  alt: string;
  niche: string;
  caption?: string;
}

export interface SpecialtyCardData {
  key: SectionKey;
  number: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  slides: NicheSlide[];
  outcomes: string[];
}

export interface ProblemItem {
  number: string;
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  serviceValue: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const WHATSAPP_BASE = 'https://wa.me/525531377978';

export const SOCIAL_LINKS = {
  whatsappHero: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    'Hola Luna Digital 369, quiero una revisión gratuita de 15 minutos para automatizar o resolver un problema digital.'
  )}`,
  whatsappUrgent: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    'Hola Luna Digital 369, necesito ayuda urgente con un problema digital.'
  )}`,
  whatsappQuote: `${WHATSAPP_BASE}?text=${encodeURIComponent(
    'Hola Luna Digital 369, vi sus ejemplos y quiero una solución similar para mi negocio.'
  )}`,
  whatsappDirect: WHATSAPP_BASE,
  storeB2B: 'https://b2blunadigital.netlify.app/',
  facebook: 'https://www.facebook.com/profile.php?id=61596794648666',
  tiktok: 'https://www.tiktok.com/@jhonluna3807',
  youtube: 'https://youtube.com/@lunasolutionteam5328?si=VzrqXE43FjMP0u1V',
};

export const SERVICE_OPTIONS: string[] = [
  'Automatizar tareas manuales / Excel / Facturación',
  'Atención automática 24/7 y más ventas',
  'Luna Bot: atención automática 24/7 y canalización de prospectos',
  'Automatizar marketing, Reels y contenido para redes sociales',
  'Luna Zero: página web, redes sociales y posicionamiento desde cero',
  'Luna Tienda: tienda digital y catálogo B2B profesional',
  'Luna Seguridad: sistemas económicos con tecnología de punta',
  'Crear una App, Web o conectar mis herramientas',
  'Resolver una falla técnica urgente o soporte',
  'Seguridad, cámaras 4K o protección de datos',
  'Otro problema digital',
];

export const PROBLEMS: ProblemItem[] = [
  {
    number: '01.',
    category: 'Adiós al trabajo repetitivo',
    title: 'Pierdes horas pasando pedidos a mano entre WhatsApp, Excel y facturas',
    description:
      'Hacemos que cada pedido se registre solo, se descuente de tu inventario y genere su factura o Carta Porte en segundos, sin errores humanos.',
    ctaLabel: 'Quiero recuperar esas horas',
    serviceValue: 'Automatizar tareas manuales / Excel / Facturación',
  },
  {
    number: '02.',
    category: 'Cero clientes perdidos',
    title: 'Tardas en contestar mensajes y cuando respondes ya compraron en otro lado',
    description:
      'Tu negocio atiende 24/7 en automático: responde dudas, califica prospectos, envía catálogos y agenda citas mientras tú atiendes lo importante.',
    ctaLabel: 'Quiero vender mientras duermo',
    serviceValue: 'Atención automática 24/7 y más ventas',
  },
  {
    number: '03.',
    category: 'Marketing y redes en automático',
    title: 'No tienes tiempo de grabar, diseñar ni publicar todos los días en redes sociales',
    description:
      'Creamos y automatizamos tu contenido para Facebook, Instagram y TikTok: Reels, publicaciones programadas y respuestas automáticas que llevan prospectos a tu WhatsApp.',
    ctaLabel: 'Quiero automatizar mis redes',
    serviceValue: 'Automatizar marketing, Reels y contenido para redes sociales',
  },
  {
    number: '04.',
    category: 'Tranquilidad técnica',
    title: 'Tu página, red, equipo o sistema falla justo cuando más tienes trabajo',
    description:
      'Rescatamos y estabilizamos tus herramientas digitales, respaldamos tu información y blindamos tu negocio para que nunca te detengas.',
    ctaLabel: 'Necesito que funcione ya',
    serviceValue: 'Resolver una falla técnica urgente o soporte',
  },
];

export const HERO_NICHE_SLIDES: NicheSlide[] = [
  {
    src: '/src/assets/images/micro_tiendita_hero_1796928556999.jpg',
    alt: 'Tienda de abarrotes y miscelánea atendiendo pedidos por WhatsApp e inventario desde su mostrador',
    niche: 'Micro negocio · Abarrotes y tienda local',
  },
  {
    src: '/src/assets/images/micro_taqueria_pedidos_1796928695152.jpg',
    alt: 'Taquería y cocina local recibiendo pedidos automáticos por WhatsApp con ticket impreso',
    niche: 'Micro negocio · Taquería y comida',
  },
  {
    src: '/src/assets/images/micro_papeleria_impresion_1796928692438.jpg',
    alt: 'Papelería e impresiones recibiendo archivos y pedidos por WhatsApp sin perder tiempo',
    niche: 'Micro negocio · Papelería y copias',
  },
  {
    src: '/src/assets/images/micro_ferreteria_inventario_1796928694364.jpg',
    alt: 'Ferretería local controlando inventario con escáner y generando facturas CFDI 4.0',
    niche: 'Negocio pequeño · Ferretería y taller',
  },
  {
    src: '/src/assets/images/micro_estetica_citas_1796928693394.jpg',
    alt: 'Barbería y estética confirmando citas automáticas por WhatsApp sin interrumpir su trabajo',
    niche: 'Negocio pequeño · Barbería y estética',
  },
  {
    src: '/src/assets/images/micro_consultorio_agenda_1796928694283.jpg',
    alt: 'Consultorio local con agenda automatizada y recordatorios de citas',
    niche: 'Negocio mediano · Consultorio y clínica',
  },
  {
    src: '/src/assets/images/niche_negocio_mediano_1796928421602.jpg',
    alt: 'Negocio mediano coordinando inventarios y facturación automática en oficina',
    niche: 'Negocio mediano · Oficina y ventas',
  },
  {
    src: '/src/assets/images/luna_hero_operations_1796075726601.jpg',
    alt: 'Centro de control operativo empresarial de Luna Digital 369',
    niche: 'Empresas en expansión',
  },
];

export const SPECIALTY_CARDS: SpecialtyCardData[] = [
  {
    key: 'logistica',
    number: '01.',
    title: 'Ahorra horas en Logística, Stock y Facturación',
    summary: 'Controla inventario, guías de envío y timbrado CFDI sin capturas repetitivas.',
    image: '/src/assets/images/micro_taller_envios_1796928556159.jpg',
    imageAlt: 'Micro negocio preparando envíos con tablet de pedidos y facturación',
    slides: [
      {
        src: '/src/assets/images/micro_taller_envios_1796928556159.jpg',
        alt: 'Micro negocio preparando paquetes desde casa con etiquetas automáticas',
        niche: 'Micro negocio · Envíos desde casa',
      },
      {
        src: '/src/assets/images/micro_ferreteria_inventario_1796928694364.jpg',
        alt: 'Ferretería local controlando tornillería y generando facturas CFDI 4.0 al instante',
        niche: 'Negocio pequeño · Ferretería y CFDI',
      },
      {
        src: '/src/assets/images/micro_tiendita_hero_1796928556999.jpg',
        alt: 'Tienda de abarrotes con control diario de existencias sin contar a mano',
        niche: 'Micro negocio · Abarrotes',
      },
      {
        src: '/src/assets/images/smb_logistica_envios_1796928422667.jpg',
        alt: 'Despacho organizado de negocio mediano con entregas y facturación CFDI',
        niche: 'Negocio mediano · Centro de envíos',
      },
      {
        src: '/src/assets/images/luna_logistica_cfdi_1796075726522.jpg',
        alt: 'Operación logística multi-área para empresas en expansión',
        niche: 'Empresas en expansión',
      },
    ],
    outcomes: [
      'Sabe qué tienes en inventario sin contar a mano',
      'Guías y envíos organizados solos, sin errores',
      'Facturas CFDI y Cartas Porte listas en segundos',
      'Tus clientes rastrean su pedido sin llamarte',
    ],
  },
  {
    key: 'tecnologia',
    number: '02.',
    title: 'Vende más y opera sin fricciones (Apps e IA)',
    summary: 'Herramientas a tu medida, automatización de WhatsApp y contenido que convierte.',
    image: '/src/assets/images/micro_mostrador_whatsapp_1796928556187.jpg',
    imageAlt: 'Mostrador de negocio pequeño atendiendo clientes con respuestas automáticas de WhatsApp',
    slides: [
      {
        src: '/src/assets/images/micro_mostrador_whatsapp_1796928556187.jpg',
        alt: 'Pequeño comercio de reparaciones e impresión atendiendo WhatsApp en automático',
        niche: 'Micro negocio · Mostrador y WhatsApp',
      },
      {
        src: '/src/assets/images/micro_taqueria_pedidos_1796928695152.jpg',
        alt: 'Taquería recibiendo órdenes automáticas de WhatsApp directo en tablet',
        niche: 'Micro negocio · Comida y pedidos',
      },
      {
        src: '/src/assets/images/micro_estetica_citas_1796928693394.jpg',
        alt: 'Barbería y estética agendando clientes 24/7 sin contestar mensaje por mensaje',
        niche: 'Negocio pequeño · Citas automáticas',
      },
      {
        src: '/src/assets/images/micro_consultorio_agenda_1796928694283.jpg',
        alt: 'Consultorio con confirmaciones automáticas de citas y recordatorios',
        niche: 'Negocio mediano · Consultorios',
      },
      {
        src: '/src/assets/images/luna_apps_automatizacion_1796075727110.jpg',
        alt: 'Sistemas a medida e integraciones para empresas en expansión',
        niche: 'Empresas en expansión',
      },
    ],
    outcomes: [
      'Herramientas a tu medida para trabajar el doble de rápido',
      'Deja de capturar los mismos datos dos veces',
      'Conecta tus programas actuales en un solo flujo',
      'Videos, Reels y marca que atraen clientes solos',
    ],
  },
  {
    key: 'infraestructura',
    number: '03.',
    title: 'Trabajo continuo sin caídas ni dolores de cabeza',
    summary: 'Redes estables, servidores en la nube y soporte técnico ágil para tu equipo.',
    image: '/src/assets/images/micro_oficina_internet_1796928556668.jpg',
    imageAlt: 'Oficina de pequeño negocio con red ordenada, internet estable y equipos trabajando',
    slides: [
      {
        src: '/src/assets/images/micro_oficina_internet_1796928556668.jpg',
        alt: 'Local comercial con internet estable, router ordenado y cómputo sin fallas',
        niche: 'Micro negocio · Oficina y mostrador',
      },
      {
        src: '/src/assets/images/micro_papeleria_impresion_1796928692438.jpg',
        alt: 'Papelería e impresiones con equipos y red funcionando todo el día',
        niche: 'Micro negocio · Papelería y ciber',
      },
      {
        src: '/src/assets/images/micro_consultorio_agenda_1796928694283.jpg',
        alt: 'Clínica y recepción operando sin desconexiones ni caídas de sistema',
        niche: 'Negocio mediano · Clínicas y despachos',
      },
      {
        src: '/src/assets/images/smb_redes_oficina_1796928423443.jpg',
        alt: 'Infraestructura de red y respaldos en la nube para negocios medianos',
        niche: 'Negocio mediano · Red empresarial',
      },
      {
        src: '/src/assets/images/luna_infraestructura_cloud_1796075728185.jpg',
        alt: 'Rack de servidores y fibra óptica para empresas en expansión',
        niche: 'Empresas en expansión',
      },
    ],
    outcomes: [
      'Internet, oficinas y redes estables todo el día',
      'Rescate rápido cuando un sistema o equipo falla',
      'Tu información segura y accesible desde donde estés',
      'Acompañamiento tecnológico confiable para empresas',
    ],
  },
  {
    key: 'seguridad',
    number: '04.',
    title: 'Tranquilidad total: Protege tu negocio y tus datos',
    summary: 'Vigilancia 4K remota, accesos biométricos y protección contra ataques digitales.',
    image: '/src/assets/images/micro_tienda_camara_1796928557118.jpg',
    imageAlt: 'Tienda de abarrotes protegida con cámara de seguridad en la entrada y control de acceso',
    slides: [
      {
        src: '/src/assets/images/micro_tienda_camara_1796928557118.jpg',
        alt: 'Tienda de abarrotes protegida con cámara de vigilancia y control en puerta',
        niche: 'Micro negocio · Tienda de abarrotes',
      },
      {
        src: '/src/assets/images/micro_ferreteria_inventario_1796928694364.jpg',
        alt: 'Resguardo de inventario, caja y facturación en ferretería local',
        niche: 'Negocio pequeño · Ferretería y bodega',
      },
      {
        src: '/src/assets/images/smb_seguridad_local_1796928424795.jpg',
        alt: 'Comercio mediano con cámara 4K y acceso biométrico',
        niche: 'Negocio mediano · Local comercial',
      },
      {
        src: '/src/assets/images/luna_seguridad_biometrica_1796075728674.jpg',
        alt: 'Control biométrico y vigilancia corporativa para oficinas',
        niche: 'Negocio mediano · Oficinas',
      },
      {
        src: '/src/assets/images/luna_hero_operations_1796075726601.jpg',
        alt: 'Blindaje digital y operación supervisada para empresas en expansión',
        niche: 'Empresas en expansión',
      },
    ],
    outcomes: [
      'Vigila tu local o bodega en 4K desde tu celular',
      'Controla entradas y salidas sin llaves perdidas',
      'Blinda tu empresa contra hackeos y pérdida de datos',
      'Mantenimiento preventivo para evitar emergencias',
    ],
  },
  {
    key: 'marketing',
    number: '05.',
    title: 'Automatiza tu Marketing y Contenido para Redes Sociales',
    summary: 'Producción de Reels y TikToks, calendario automático de publicaciones y embudos que convierten visitas en mensajes de WhatsApp.',
    image: '/src/assets/images/micro_redes_productos_1796928557648.jpg',
    imageAlt: 'Micro negocio grabando videos cortos de sus productos para TikTok y Facebook',
    slides: [
      {
        src: '/src/assets/images/micro_redes_productos_1796928557648.jpg',
        alt: 'Micro negocio produciendo Reels y fotos de productos locales para atraer clientes',
        niche: 'Micro negocio · Productos y taller',
      },
      {
        src: '/src/assets/images/micro_boutique_ropa_1796928694553.jpg',
        alt: 'Tienda local de ropa y tenis grabando videos cortos con QR directo a WhatsApp',
        niche: 'Negocio pequeño · Ropa y calzado',
      },
      {
        src: '/src/assets/images/micro_taqueria_pedidos_1796928695152.jpg',
        alt: 'Negocio de comida convirtiendo anuncios locales en pedidos por WhatsApp',
        niche: 'Micro negocio · Comida local',
      },
      {
        src: '/src/assets/images/niche_negocio_pequeno_1796928421671.jpg',
        alt: 'Cafetería y comercio mediano convirtiendo contenido en ventas recurrentes',
        niche: 'Negocio mediano · Cafetería y boutique',
      },
      {
        src: '/src/assets/images/luna_marketing_redes_1796078348390.jpg',
        alt: 'Estudio de campañas, calendario automático y analíticas para empresas en expansión',
        niche: 'Empresas en expansión',
      },
    ],
    outcomes: [
      'Reels, TikToks y videos comerciales listos para atraer clientes',
      'Publicación automática en Facebook, Instagram y TikTok sin estar pegado al celular',
      'Respuestas automáticas en comentarios e inbox directo a tu WhatsApp',
      'Identidad visual, catálogos y campañas enfocadas en ventas reales',
    ],
  },
];

export const SECTIONS_DATA: Record<SectionKey, PortfolioSection> = {
  logistica: {
    key: 'logistica',
    title: 'Ahorra horas en Logística y Facturación',
    subtitle: 'Demos reales de inventario inteligente, guías automáticas y timbrado CFDI operando.',
    heroImage: '/src/assets/images/luna_logistica_cfdi_1796075726522.jpg',
    heroAlt: 'Sistema automatizado de logística y facturación',
    points: [
      {
        id: 'inventarios',
        title: 'Inventarios Sin Conteos Manuales',
        desc: 'Controla tu almacén en tiempo real con alertas automáticas antes de que se agote tu mercancía.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_logistica_cfdi_1796075726522.jpg', caption: 'Panel de control claro en un vistazo' },
          { type: 'image', src: 'https://i.postimg.cc/02zSTjhv/dashboard.png', caption: 'Tablero operativo de existencias' },
          { type: 'youtube', src: 'https://youtube.com/shorts/SwIn7LERAxk?si=I8wbP5GdjfavdJNR', caption: 'Mira cómo funciona en segundos' },
          { type: 'image', src: 'https://i.postimg.cc/NMgYWNGT/reporte-y-analitica.png', caption: 'Reportes automáticos sin hacer Excel' },
        ],
      },
      {
        id: 'envios',
        title: 'Envíos y Rutas en Automático',
        desc: 'Asigna transportistas y genera etiquetas sin perder tiempo capturando guías una por una.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/CKKp7Rcr/centro.png', caption: 'Control centralizado de salidas' },
          { type: 'youtube', src: 'https://youtube.com/shorts/RtKkyiqhNrs?si=tDHxMdcaixHA7JYf', caption: 'Etiquetado automático en acción' },
          { type: 'image', src: 'https://i.postimg.cc/sx0Cts16/flota.png', caption: 'Control total de flotillas' },
          { type: 'image', src: 'https://i.postimg.cc/MTTRzmdY/rutas.png', caption: 'Rutas optimizadas para ahorrar combustible y tiempo' },
        ],
      },
      {
        id: 'facturacion',
        title: 'Facturación CFDI y Cartas Porte Sin Estrés',
        desc: 'Genera automáticamente tus facturas y Cartas Porte 3.1 cumpliendo con el SAT sin errores de dedo.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/XYdtgwKQ/sistema-de-facturacion-tipos-de-CFDI-png.webp', caption: 'Timbrado rápido y sin fallos' },
          { type: 'image', src: 'https://i.postimg.cc/vZvwsr1r/carta-porte.png', caption: 'Carta Porte automatizada' },
          { type: 'youtube', src: 'https://youtu.be/mB11XH4DNwQ?si=jhg2vjnizWPpNFkG', caption: 'Así de rápido se timbra' },
        ],
      },
      {
        id: 'seguimiento',
        title: 'Clientes Tranquilos con Rastreo en Vivo',
        desc: 'Notificaciones automáticas para que tus clientes sepan dónde va su envío sin saturar tu teléfono.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/5yp8JkM3/rastreo.png', caption: 'Ubicación exacta en mapa' },
          { type: 'image', src: 'https://i.postimg.cc/B648vcpc/monitoreo.png', caption: 'Tablero de seguimiento' },
          { type: 'image', src: 'https://i.postimg.cc/15rymhTL/app-movil.png', caption: 'Consulta fácil desde el celular' },
        ],
      },
    ],
  },
  tecnologia: {
    key: 'tecnologia',
    title: 'Vende más y trabaja sin fricciones',
    subtitle: 'Apps a medida, integración de herramientas y contenido digital que genera clientes.',
    heroImage: '/src/assets/images/luna_apps_automatizacion_1796075727110.jpg',
    heroAlt: 'Plataforma digital y automatización de atención al cliente',
    points: [
      {
        id: 'apps',
        title: 'Apps y Herramientas Hechas a tu Medida',
        desc: 'Aplicaciones rápidas para tu equipo o clientes que eliminan el papeleo y aceleran tus ventas.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_apps_automatizacion_1796075727110.jpg', caption: 'Sistema web y móvil integrado' },
          { type: 'image', src: 'https://i.postimg.cc/Y96s6k1H/produccion.png', caption: 'App trabajando en producción' },
          { type: 'youtube', src: 'https://youtube.com/shorts/uFNa5PtsJ9s?si=T5qJIm_2Xh3sWVIP', caption: 'Demo funcionando en tiempo real' },
          { type: 'image', src: 'https://i.postimg.cc/2SqbV5DQ/administrativo.png', caption: 'Panel fácil de usar para tu equipo' },
        ],
      },
      {
        id: 'software',
        title: 'Tu Propio Sistema Sin Rentas Caras de por Vida',
        desc: 'Sistemas adaptados exactamente a cómo trabaja tu empresa, sin funciones que estorban.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/htbF8LcS/erp-personalizado.png', caption: 'Control integral del negocio' },
          { type: 'image', src: 'https://i.postimg.cc/SQTcs39q/modulos-sitema.png', caption: 'Todo organizado por áreas' },
          { type: 'youtube', src: 'https://youtu.be/6ABDWI6VrGg', caption: 'Recorrido por una plataforma real' },
        ],
      },
      {
        id: 'integracion',
        title: 'Conecta lo que Ya Usas Hoy',
        desc: 'Unimos tus programas actuales con herramientas modernas para que no captures nada doble.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/13C0h7Qx/diagrama.png', caption: 'Flujo de datos automático' },
          { type: 'youtube', src: 'https://youtube.com/shorts/Wo4QK5JXxUQ?si=O_WWpnrWHvsQdFyP', caption: 'Conexión inteligente en vivo' },
        ],
      },
      {
        id: 'contenido-digital',
        title: 'Videos y Contenido que Atraen Clientes',
        desc: 'Reels, TikToks y piezas visuales profesionales para que tu marca venda incluso fuera de horario.',
        media: [
          { type: 'youtube', src: 'https://youtube.com/shorts/_Iyef5gRsHI', caption: 'Reel comercial de alto impacto' },
          { type: 'youtube', src: 'https://youtu.be/5bMHvt2n0DY', caption: 'Edición dinámica para redes' },
          { type: 'youtube', src: 'https://youtube.com/shorts/vcguZ5HnSI4?si=7yuxbXZmILSQq6K9', caption: 'Campaña completa' },
        ],
      },
    ],
  },
  infraestructura: {
    key: 'infraestructura',
    title: 'Trabajo continuo sin fallas técnicas',
    subtitle: 'Redes empresariales, rescate de sistemas, nube y soporte dedicado para empresas.',
    heroImage: '/src/assets/images/luna_infraestructura_cloud_1796075728185.jpg',
    heroAlt: 'Infraestructura de servidores y cableado estructurado',
    points: [
      {
        id: 'redes',
        title: 'Internet y Redes Estables en Toda tu Empresa',
        desc: 'Olvídate del internet lento o desconexiones en medio de juntas y ventas.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_infraestructura_cloud_1796075728185.jpg', caption: 'Rack y cableado ordenado' },
          { type: 'youtube', src: 'https://youtube.com/shorts/LgEkK8tOptI?si=llLo7QKOLFSsREch', caption: 'Instalación limpia' },
        ],
      },
      {
        id: 'soporte',
        title: 'Rescate Rápido Cuando Algo Falla',
        desc: 'Soporte técnico ágil para que ningún error digital detenga tu día.',
        media: [
          { type: 'youtube', src: 'https://youtube.com/shorts/Wk_c1fPnjPg?si=LbEihupF84zSLK6x', caption: 'Diagnóstico y solución al instante' },
        ],
      },
      {
        id: 'servidores',
        title: 'Tu Información Segura en la Nube o en Sitio',
        desc: 'Respaldos automáticos y disponibilidad continua para que nunca pierdas un archivo clave.',
        media: [
          { type: 'youtube', src: 'https://youtu.be/8pfvJr9ym3s?si=Y_gmGGK2669zhKn6', caption: 'Migración segura a la nube' },
          { type: 'youtube', src: 'https://youtube.com/shorts/VQIqAuJcnAg?si=f4z-2YprwD-JA8R_', caption: 'Monitoreo continuo' },
        ],
      },
      {
        id: 'b2b-tecnologia',
        title: 'Aliado Tecnológico para Empresas (B2B)',
        desc: 'Resolvemos las necesidades de tecnología de tu empresa con acuerdos claros y respuesta garantizada.',
        media: [
          { type: 'youtube', src: 'https://youtube.com/shorts/Pb44kp4okgY?si=Ni9xOFrpY6X57Oso', caption: 'Caso de éxito empresarial' },
        ],
      },
    ],
  },
  seguridad: {
    key: 'seguridad',
    title: 'Tranquilidad y protección para tu negocio',
    subtitle: 'Cámaras 4K, accesos biométricos, blindaje digital y mantenimiento preventivo.',
    heroImage: '/src/assets/images/luna_seguridad_biometrica_1796075728674.jpg',
    heroAlt: 'Control de acceso biométrico y videovigilancia 4K',
    points: [
      {
        id: 'camaras',
        title: 'Vigila tu Negocio Desde el Celular',
        desc: 'Cámaras 4K con visión nocturna y grabación en la nube para estar tranquilo estés donde estés.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_seguridad_biometrica_1796075728674.jpg', caption: 'Instalación discreta y profesional' },
          { type: 'youtube', src: 'https://youtu.be/1Vi6j4RBk6s', caption: 'Demo de vigilancia remota' },
          { type: 'youtube', src: 'https://youtu.be/805pdJq6NQo', caption: 'Monitoreo inteligente' },
        ],
      },
      {
        id: 'acceso',
        title: 'Control de Entradas Sin Complicaciones',
        desc: 'Accesos por huella o rostro para saber exactamente quién entra y a qué hora.',
        media: [
          { type: 'youtube', src: 'https://youtu.be/MeGzO8f3srM?si=fCOpxcNOKoEl3tYg', caption: 'Funcionamiento diario' },
        ],
      },
      {
        id: 'ciberseguridad',
        title: 'Blindaje Contra Robos Digitales y Virus',
        desc: 'Protegemos la información de tus clientes y cuentas contra ataques o secuestro de datos.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_hero_operations_1796075726601.jpg', caption: 'Operación respaldada y protegida' },
        ],
      },
    ],
  },
  marketing: {
    key: 'marketing',
    title: 'Marketing y Contenido para Redes en Automático',
    subtitle: 'Videos, publicaciones programadas y embudos automatizados para atraer clientes todos los días sin perder horas grabando o respondiendo a mano.',
    heroImage: '/src/assets/images/luna_marketing_redes_1796078348390.jpg',
    heroAlt: 'Sistema automatizado de marketing digital y calendario de redes sociales',
    points: [
      {
        id: 'reels-video',
        title: 'Reels, TikToks y Video Comercial que Atraen Clientes',
        desc: 'Piezas cortas, dinámicas y pensadas para retener atención y generar mensajes de clientes interesados.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_marketing_redes_1796078348390.jpg', caption: 'Producción y calendario de contenido' },
          { type: 'youtube', src: 'https://youtube.com/shorts/_Iyef5gRsHI', caption: 'Reel comercial de alto impacto' },
          { type: 'youtube', src: 'https://youtu.be/5bMHvt2n0DY', caption: 'Edición dinámica para redes sociales' },
          { type: 'youtube', src: 'https://youtube.com/shorts/vcguZ5HnSI4?si=7yuxbXZmILSQq6K9', caption: 'Campaña completa lista para pautar' },
        ],
      },
      {
        id: 'automatizacion-redes',
        title: 'Publicación Programada y Respuesta Automática en Inbox',
        desc: 'Tu contenido se publica solo en los mejores horarios y cada comentario o mensaje recibe seguimiento automático hacia WhatsApp.',
        media: [
          { type: 'image', src: '/src/assets/images/luna_apps_automatizacion_1796075727110.jpg', caption: 'Embudos conectados directo a WhatsApp' },
          { type: 'youtube', src: 'https://youtube.com/shorts/Wo4QK5JXxUQ?si=O_WWpnrWHvsQdFyP', caption: 'Flujo inteligente de captación' },
        ],
      },
      {
        id: 'identidad-campanas',
        title: 'Identidad Visual, Catálogos y Campañas que Convierten',
        desc: 'Diseño coherente para Facebook, Instagram y TikTok para que tu negocio proyecte confianza profesional desde el primer clic.',
        media: [
          { type: 'image', src: 'https://i.postimg.cc/HxhZ3W6V/03-1000307173.jpg', caption: 'Imagen profesional de marca' },
          { type: 'image', src: 'https://i.postimg.cc/Gmd0mzTz/story.png', caption: 'Planeación estratégica de historias' },
          { type: 'image', src: 'https://i.postimg.cc/mrn6CSk0/motion.png', caption: 'Animaciones y gráficos para anuncios' },
        ],
      },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Hablamos tu mismo idioma',
    description:
      'Nos cuentas en 10 minutos qué tarea te roba tiempo o qué te está fallando. No necesitas saber de programación ni términos raros.',
  },
  {
    number: '02.',
    title: 'Propuesta clara y rentable',
    description:
      'Te mostramos el camino más rápido para resolverlo, cuánto tiempo te ahorrará cada semana y el costo exacto antes de empezar.',
  },
  {
    number: '03.',
    title: 'Lo dejamos funcionando y te respaldamos',
    description:
      'Lo implementamos sin frenar tu operación, te enseñamos a usarlo de forma sencilla y seguimos contigo ante cualquier ajuste.',
  },
];

export function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /^([a-zA-Z0-9_-]{11})$/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeEmbed(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

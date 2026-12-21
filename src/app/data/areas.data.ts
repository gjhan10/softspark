import type { IconName } from '../shared/icon/icon';

/**
 * Las seis áreas de negocio de SoftSpark. Regla: solo se describe lo que el equipo
 * puede entregar hoy; sin cifras, clientes ni resultados que no se puedan comprobar.
 * Las tecnologías salen del perfil real del fundador (ver tech.data.ts).
 */
export type AreaSlug =
  | 'desarrollo-de-software'
  | 'desarrollo-web'
  | 'arquitectura-y-bases-de-datos'
  | 'auditoria-de-software'
  | 'consultoria-tecnologica'
  | 'academia';

export interface AreaExample {
  title: string;
  text: string;
}

export interface Area {
  slug: AreaSlug;
  /** Letra del área (A-F), como en la propuesta comercial. */
  code: string;
  name: string;
  /** Nombre técnico en inglés, como detalle en monoespaciada. */
  label: string;
  icon: IconName;
  /** Una frase para tarjetas y menú. */
  summary: string;
  /** Párrafo de presentación de la página del área. */
  intro: string;
  forWhom: string;
  services: string[];
  examples: AreaExample[];
  /** Lo que el cliente recibe (auditoría y consultoría lo detallan más). */
  deliverables: string[];
  tech: string[];
  /** Soluciones del catálogo relacionadas (slugs de solutions.data.ts). */
  solutions: string[];
  cta: { label: string; quoteType: string };
  /** Ruta propia; la academia tiene página aparte. */
  path: string;
}

export const AREAS: Area[] = [
  {
    slug: 'desarrollo-de-software',
    code: 'A',
    name: 'Desarrollo de software',
    label: 'Software Development',
    icon: 'code',
    summary: 'Aplicaciones, sistemas empresariales y APIs hechos a la medida de tu operación.',
    intro:
      'Diseñamos y programamos software que resuelve un proceso concreto: desde un panel administrativo hasta un sistema con varias áreas, roles e integraciones. Trabajamos por iteraciones que puedes probar y dejamos el código listo para seguir creciendo.',
    forWhom: 'Empresas que necesitan digitalizar procesos, equipos que trabajan con hojas de cálculo y productos digitales nuevos.',
    services: [
      'Desarrollo frontend',
      'Desarrollo backend',
      'Desarrollo full stack',
      'Aplicaciones web',
      'Sistemas empresariales',
      'ERP y CRM',
      'Dashboards administrativos',
      'APIs REST',
      'Integración de sistemas',
      'Automatización de procesos',
      'Software a medida',
      'Mantenimiento y evolución de aplicaciones',
    ],
    examples: [
      { title: 'Sistema de inventario y ventas', text: 'Stock por almacén, pedidos y reportes en un solo lugar, con roles para cada área.' },
      { title: 'Portal para clientes', text: 'Tus clientes consultan pedidos, documentos o el estado de un trámite sin llamar.' },
      { title: 'API para integrar sistemas', text: 'Un servicio REST documentado que conecta tu ERP, tu tienda y tus reportes.' },
    ],
    deliverables: ['Código fuente en tu repositorio', 'Documentación de uso y de despliegue', 'Pruebas automatizadas de lo crítico', 'Plan de mantenimiento opcional'],
    tech: ['Java', 'Spring Boot', 'Angular', 'TypeScript', 'SQL Server', 'Docker'],
    solutions: ['erp-modular', 'crm-comercial', 'sistema-de-inventario', 'panel-de-indicadores', 'integracion-de-sistemas', 'aplicacion-a-medida'],
    cta: { label: 'Solicitar desarrollo', quoteType: 'a-medida' },
    path: '/servicios/desarrollo-de-software',
  },
  {
    slug: 'desarrollo-web',
    code: 'B',
    name: 'Desarrollo web y experiencia digital',
    label: 'Web Development & Digital Experience',
    icon: 'globe',
    summary: 'Landing pages, webs corporativas y tiendas online rápidas, claras y fáciles de encontrar.',
    intro:
      'Construimos sitios que explican bien lo que vendes y facilitan el contacto: diseño propio, carga rápida, buen SEO técnico y una versión móvil cuidada. También rediseñamos páginas existentes que ya no representan a tu negocio.',
    forWhom: 'Emprendedores, profesionales independientes, empresas de servicios y marcas con catálogo.',
    services: [
      'Landing pages',
      'Páginas web corporativas',
      'Sitios web empresariales',
      'Tiendas online y e-commerce',
      'Catálogos digitales',
      'Portales web',
      'Diseño UI/UX',
      'Rediseño de páginas existentes',
      'Optimización de rendimiento web',
      'SEO técnico',
    ],
    examples: [
      { title: 'Landing de lanzamiento', text: 'Una página enfocada en una oferta, con el contacto a un toque desde el móvil.' },
      { title: 'Web corporativa', text: 'Servicios, casos y contacto organizados por páginas, con metadatos para buscadores.' },
      { title: 'Catálogo o tienda', text: 'Productos con filtros y fichas claras; pagos cuando se conecte un proveedor.' },
    ],
    deliverables: ['Diseño aprobado antes de programar', 'Sitio publicado y responsive', 'SEO técnico inicial y metadatos', 'Guía para editar el contenido'],
    tech: ['Angular', 'TypeScript', 'HTML y CSS', 'Prerender (SSG)', 'Git y GitHub'],
    solutions: ['landing-page', 'sitio-corporativo', 'catalogo-digital', 'tienda-en-linea'],
    cta: { label: 'Cotizar mi web', quoteType: 'sitio-corporativo' },
    path: '/servicios/desarrollo-web',
  },
  {
    slug: 'arquitectura-y-bases-de-datos',
    code: 'C',
    name: 'Arquitectura y bases de datos',
    label: 'Software Architecture & Databases',
    icon: 'database',
    summary: 'Sistemas bien estructurados y datos bien modelados para que el software escale sin rehacerse.',
    intro:
      'Definimos cómo se organiza un sistema antes de que crezca: módulos, servicios, APIs y modelo de datos. Diseñamos monolitos bien estructurados o microservicios cuando el caso lo justifica, y optimizamos consultas y esquemas que ya están en producción.',
    forWhom: 'Equipos que empiezan un producto, sistemas que crecieron sin orden y bases de datos que se volvieron lentas.',
    services: [
      'Arquitectura de software',
      'Arquitectura de microservicios',
      'Diseño de sistemas monolíticos',
      'Arquitectura limpia',
      'Diseño de bases de datos',
      'Modelamiento de datos',
      'Optimización SQL',
      'Administración de bases de datos',
      'Integración entre servicios',
      'Diseño de APIs',
      'Escalabilidad y mantenibilidad',
    ],
    examples: [
      { title: 'Del monolito a módulos', text: 'Separar responsabilidades dentro de un sistema existente sin detener la operación.' },
      { title: 'Modelo de datos de un producto nuevo', text: 'Entidades, relaciones e índices pensados para las consultas que de verdad se harán.' },
      { title: 'Consultas que tardan demasiado', text: 'Planes de ejecución, índices y cambios de esquema medidos antes y después.' },
    ],
    deliverables: ['Diagramas de arquitectura y de datos', 'Decisiones técnicas documentadas (ADR)', 'Contratos de API (OpenAPI)', 'Scripts de migración revisados'],
    tech: ['Java', 'Spring Boot', 'Spring WebFlux', 'OpenAPI', 'SQL Server', 'Oracle Database', 'Redis', 'Kafka', 'Kubernetes'],
    solutions: ['integracion-de-sistemas', 'erp-modular', 'aplicacion-a-medida'],
    cta: { label: 'Agendar asesoría', quoteType: 'arquitectura' },
    path: '/servicios/arquitectura-y-bases-de-datos',
  },
  {
    slug: 'auditoria-de-software',
    code: 'D',
    name: 'Auditoría y optimización',
    label: 'Software Audit & Optimization',
    icon: 'shield',
    summary: 'Una evaluación profesional de tu código, arquitectura y datos, con un plan de mejora priorizado.',
    intro:
      'Revisamos un sistema existente con criterios explícitos: calidad del código, arquitectura, base de datos, rendimiento, integraciones y mantenibilidad. El resultado es un informe con hallazgos ordenados por impacto y un plan de mejora que tu equipo puede ejecutar, con o sin nosotros.',
    forWhom: 'Empresas que heredaron un sistema, que van a invertir en una nueva fase o que notan lentitud, fallos o costes crecientes.',
    services: [
      'Auditoría de código fuente',
      'Auditoría de arquitectura',
      'Auditoría de bases de datos',
      'Análisis de rendimiento',
      'Revisión de calidad de software',
      'Identificación de deuda técnica',
      'Evaluación de mantenibilidad',
      'Revisión de integraciones',
      'Diagnóstico técnico',
      'Planes de mejora y optimización',
    ],
    examples: [
      { title: 'Antes de una nueva fase', text: 'Saber qué se puede reutilizar y qué conviene rehacer antes de presupuestar.' },
      { title: 'Sistema heredado', text: 'Un mapa de cómo funciona, dónde están los riesgos y qué documentar primero.' },
      { title: 'Rendimiento', text: 'Medir dónde se va el tiempo (consultas, red, código) y atacar lo que más pesa.' },
    ],
    deliverables: [
      'Informe de hallazgos con evidencia y severidad',
      'Mapa de deuda técnica priorizado por impacto',
      'Recomendaciones técnicas concretas',
      'Plan de mejora por fases',
      'Reunión de presentación de resultados',
    ],
    tech: ['Java', 'Spring Boot', 'Angular', 'SQL Server', 'Oracle Database', 'Docker', 'Git'],
    solutions: [],
    cta: { label: 'Solicitar auditoría', quoteType: 'auditoria' },
    path: '/servicios/auditoria-de-software',
  },
  {
    slug: 'consultoria-tecnologica',
    code: 'E',
    name: 'Consultoría tecnológica',
    label: 'IT Consulting & Advisory',
    icon: 'compass',
    summary: 'Acompañamiento técnico para decidir qué construir, con qué tecnología y en qué orden.',
    intro:
      'Te ayudamos a tomar decisiones técnicas con información: qué tecnología elegir, cómo planificar un proyecto, qué revisar de una propuesta de otro proveedor o cómo ordenar una transformación digital por etapas. Hablas directamente con quien diseña y programa sistemas.',
    forWhom: 'Startups y emprendimientos digitales, empresas sin área de sistemas y equipos que evalúan proveedores o tecnologías.',
    services: [
      'Consultoría de software',
      'Asesoramiento de arquitectura',
      'Selección de tecnologías',
      'Evaluación de soluciones tecnológicas',
      'Planificación de proyectos',
      'Acompañamiento técnico',
      'Revisión de proyectos existentes',
      'Estrategias de transformación digital',
      'Asesoramiento para startups y emprendimientos digitales',
    ],
    examples: [
      { title: 'Elegir el stack', text: 'Comparar opciones con criterios de tu caso: equipo, costes, plazos y mantenimiento.' },
      { title: 'Revisar una propuesta', text: 'Una segunda opinión técnica antes de firmar con un proveedor.' },
      { title: 'Hoja de ruta digital', text: 'Qué digitalizar primero, qué comprar hecho y qué construir a medida.' },
    ],
    deliverables: ['Sesiones de trabajo agendadas', 'Resumen escrito de cada decisión', 'Hoja de ruta por etapas', 'Criterios para evaluar proveedores'],
    tech: ['Java', 'Spring Boot', 'Angular', 'Microsoft Azure', 'Docker', 'Kubernetes'],
    solutions: [],
    cta: { label: 'Agendar asesoría', quoteType: 'consultoria' },
    path: '/servicios/consultoria-tecnologica',
  },
  {
    slug: 'academia',
    code: 'F',
    name: 'SoftSpark Academy',
    label: 'Training & Mentoring',
    icon: 'graduation',
    summary: 'Cursos de programación, mentorías y capacitación para equipos, con práctica desde la primera lección.',
    intro:
      'La línea educativa de SoftSpark: rutas gratuitas de Java backend con ejercicios ejecutables, mentorías personalizadas y capacitaciones para equipos de empresa.',
    forWhom: 'Estudiantes, desarrolladores que quieren dar el salto a backend y equipos que adoptan Java y Spring.',
    services: ['Cursos de programación', 'Java y Spring Boot', 'Arquitectura y microservicios', 'Mentorías personalizadas', 'Capacitaciones corporativas', 'Workshops tecnológicos'],
    examples: [],
    deliverables: [],
    tech: ['Java', 'Spring Boot', 'Spring WebFlux'],
    solutions: [],
    cta: { label: 'Explorar cursos', quoteType: 'capacitacion' },
    path: '/academia',
  },
];

export const SERVICE_AREAS = AREAS.filter((a) => a.slug !== 'academia');

export function findArea(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}

/** Capacidades para la portada (nombre técnico y una línea). */
export const CAPABILITIES: { name: string; label: string; icon: IconName; text: string }[] = [
  { name: 'Desarrollo de software', label: 'Software Development', icon: 'code', text: 'Sistemas y aplicaciones a medida.' },
  { name: 'Desarrollo web', label: 'Web Development', icon: 'globe', text: 'Sitios rápidos, claros y encontrables.' },
  { name: 'Backend', label: 'Backend Engineering', icon: 'server', text: 'APIs y servicios en Java y Spring.' },
  { name: 'Frontend', label: 'Frontend Engineering', icon: 'window', text: 'Interfaces en Angular y TypeScript.' },
  { name: 'Arquitectura de datos', label: 'Database Architecture', icon: 'database', text: 'Modelos y consultas que escalan.' },
  { name: 'Microservicios', label: 'Microservices', icon: 'layers', text: 'Servicios que crecen por partes.' },
  { name: 'Consultoría', label: 'IT Consulting', icon: 'compass', text: 'Decisiones técnicas con criterio.' },
  { name: 'Auditoría', label: 'Software Auditing', icon: 'shield', text: 'Diagnóstico y plan de mejora.' },
];

/** Razones para elegir SoftSpark: sin métricas ni promesas que no se puedan comprobar. */
export const REASONS: { title: string; text: string; icon: IconName }[] = [
  { title: 'Enfoque en ingeniería', text: 'Diseñamos la arquitectura y el modelo de datos antes de programar, no después.', icon: 'layers' },
  { title: 'Soluciones a tu medida', text: 'Partimos de tu proceso real; no adaptamos tu negocio a una plantilla.', icon: 'pencil' },
  { title: 'Arquitectura que escala', text: 'Código modular y documentado para crecer sin rehacer el sistema.', icon: 'server' },
  { title: 'Comunicación directa', text: 'Hablas con quien diseña y programa tu sistema, sin intermediarios.', icon: 'message' },
  { title: 'Orientado a objetivos', text: 'Cada fase se define por lo que debe resolver y se valida contigo.', icon: 'compass' },
  { title: 'Acompañamiento continuo', text: 'Seguimos contigo después de la entrega: mantenimiento, mejoras y formación.', icon: 'users' },
];

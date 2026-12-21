/** Metodología de trabajo de SoftSpark: siete fases, cada una con lo que se entrega al cerrarla. */
export interface ProcessStep {
  title: string;
  /** Nombre técnico de la fase, como detalle en monoespaciada. */
  label: string;
  desc: string;
  output: string;
}

export const PROCESS: ProcessStep[] = [
  {
    title: 'Descubrimiento y análisis',
    label: 'Discovery & Analysis',
    desc: 'Entendemos el objetivo, el proceso actual, los usuarios y lo que ya existe antes de proponer nada.',
    output: 'Problema, alcance y prioridades por escrito.',
  },
  {
    title: 'Arquitectura y planificación',
    label: 'Architecture & Planning',
    desc: 'Definimos módulos, modelo de datos, integraciones y fases, con plazos y costes, incluidos los servicios de terceros.',
    output: 'Propuesta técnica y plan por fases para aprobar.',
  },
  {
    title: 'Diseño UI/UX',
    label: 'UI/UX Design',
    desc: 'Flujos, estructura y diseño visual validados contigo antes de escribir código.',
    output: 'Pantallas o prototipo aprobados.',
  },
  {
    title: 'Desarrollo',
    label: 'Development',
    desc: 'Construimos por iteraciones cortas y compartimos versiones que puedes probar.',
    output: 'Una versión funcional en cada iteración.',
  },
  {
    title: 'Pruebas y calidad',
    label: 'Testing & Quality Assurance',
    desc: 'Pruebas automatizadas de lo crítico, revisión en distintos dispositivos y corrección de lo encontrado.',
    output: 'Versión candidata verificada.',
  },
  {
    title: 'Despliegue',
    label: 'Deployment',
    desc: 'Publicamos en tu infraestructura o en la nube acordada, con documentación de uso y de operación.',
    output: 'Sistema en producción y documentado.',
  },
  {
    title: 'Mantenimiento y evolución',
    label: 'Maintenance & Evolution',
    desc: 'Corrección, mejoras y nuevas funcionalidades cuando se acuerdan, para que el sistema crezca con el negocio.',
    output: 'Un producto que sigue al día.',
  },
];

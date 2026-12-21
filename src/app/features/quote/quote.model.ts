import { findPlan, isPlanId, PlanId } from '../../data/plans.data';
import { ProjectType, projectTypeLabel } from '../../data/project-types';

export type Timeline = 'urgente' | 'normal' | 'flexible' | 'nose';

export const TIMELINES: { id: Timeline; label: string }[] = [
  { id: 'urgente', label: 'Lo antes posible (menos de un mes)' },
  { id: 'normal', label: 'En uno a tres meses' },
  { id: 'flexible', label: 'Sin prisa (más de tres meses)' },
  { id: 'nose', label: 'Todavía no lo sé' },
];

export interface Option {
  id: string;
  label: string;
}

/** Funcionalidades que se pueden marcar en el paso 2 del configurador (proyectos de desarrollo). */
export const FEATURES: Option[] = [
  { id: 'autenticacion', label: 'Autenticación' },
  { id: 'roles', label: 'Roles y permisos' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'usuarios', label: 'Gestión de usuarios' },
  { id: 'reportes', label: 'Reportes' },
  { id: 'integraciones', label: 'Integraciones' },
  { id: 'notificaciones', label: 'Notificaciones' },
  { id: 'pagos', label: 'Pagos' },
  { id: 'otros', label: 'Otros módulos' },
];

export const OTHER_FEATURES_ID = 'otros';

/** Características generales del paso 3 (solo para proyectos de desarrollo). */
export const EXTRAS: Option[] = [
  { id: 'diseno', label: 'Diseño personalizado' },
  { id: 'panel', label: 'Panel administrativo' },
  { id: 'responsive', label: 'Responsive' },
  { id: 'integraciones-externas', label: 'Integraciones externas' },
  { id: 'mantenimiento', label: 'Mantenimiento' },
];

/** Servicios que no son un desarrollo: no tienen módulos de software, plan ni características de entrega. */
export const ADVISORY_TYPES: ProjectType[] = ['arquitectura', 'auditoria', 'consultoria', 'capacitacion'];

export function isAdvisoryType(type: ProjectType | ''): boolean {
  return ADVISORY_TYPES.includes(type as ProjectType);
}

type AdvisoryType = 'arquitectura' | 'auditoria' | 'consultoria' | 'capacitacion';

export interface FeatureStepCopy {
  /** Nombre corto del paso en la barra de progreso y en el resumen. */
  label: string;
  title: string;
  intro: string;
  /** Etiqueta de la fila del resumen y del mensaje. */
  rowLabel: string;
  /** Pregunta del campo de texto cuando se marca «otros». */
  otherQuestion: string;
  otherPlaceholder: string;
}

const SOFTWARE_STEP: FeatureStepCopy = {
  label: 'Funcionalidades',
  title: 'Funcionalidades',
  intro: 'Marca los módulos que imaginas. Es opcional: lo afinamos juntos después.',
  rowLabel: 'Funcionalidades',
  otherQuestion: '¿Qué otros módulos necesitas?',
  otherPlaceholder: 'Por ejemplo: inventario, agenda de citas, chat interno',
};

/** Qué se puede marcar en el paso 2 según el servicio: nunca módulos de software para una auditoría o un curso. */
const ADVISORY_STEP: Record<AdvisoryType, { options: Option[]; copy: FeatureStepCopy }> = {
  arquitectura: {
    options: [
      { id: 'diseno-arquitectura', label: 'Diseño de la arquitectura' },
      { id: 'microservicios', label: 'Microservicios o separación en módulos' },
      { id: 'modelo-datos', label: 'Diseño y modelamiento de datos' },
      { id: 'optimizacion-sql', label: 'Optimización de consultas SQL' },
      { id: 'diseno-apis', label: 'Diseño de APIs' },
      { id: 'escalabilidad', label: 'Escalabilidad y mantenibilidad' },
      { id: OTHER_FEATURES_ID, label: 'Otro tema' },
    ],
    copy: {
      label: 'Alcance',
      title: 'Alcance técnico',
      intro: 'Marca en qué quieres trabajar. Es opcional: lo precisamos en la primera conversación.',
      rowLabel: 'Alcance técnico',
      otherQuestion: '¿Qué otro tema quieres tratar?',
      otherPlaceholder: 'Por ejemplo: separar la base de datos de reportes',
    },
  },
  auditoria: {
    options: [
      { id: 'codigo', label: 'Código fuente' },
      { id: 'arquitectura-actual', label: 'Arquitectura' },
      { id: 'base-de-datos', label: 'Base de datos' },
      { id: 'rendimiento', label: 'Rendimiento' },
      { id: 'integraciones-actuales', label: 'Integraciones' },
      { id: 'deuda-tecnica', label: 'Deuda técnica y mantenibilidad' },
      { id: OTHER_FEATURES_ID, label: 'Otro aspecto' },
    ],
    copy: {
      label: 'Alcance',
      title: 'Qué quieres revisar',
      intro: 'Marca lo que te preocupa del sistema. Es opcional: si no lo sabes, empezamos por un diagnóstico general.',
      rowLabel: 'Qué revisar',
      otherQuestion: '¿Qué otro aspecto quieres revisar?',
      otherPlaceholder: 'Por ejemplo: cómo se gestionan los accesos de usuarios',
    },
  },
  consultoria: {
    options: [
      { id: 'seleccion-tecnologias', label: 'Selección de tecnologías' },
      { id: 'asesoria-arquitectura', label: 'Asesoramiento de arquitectura' },
      { id: 'planificacion', label: 'Planificación del proyecto' },
      { id: 'revision-proyecto', label: 'Revisión de un proyecto o de una propuesta' },
      { id: 'transformacion-digital', label: 'Hoja de ruta de transformación digital' },
      { id: 'startup', label: 'Acompañamiento a una startup o emprendimiento' },
      { id: OTHER_FEATURES_ID, label: 'Otro tema' },
    ],
    copy: {
      label: 'Alcance',
      title: 'Temas de la consultoría',
      intro: 'Marca sobre qué quieres decidir. Es opcional: lo ordenamos juntos en la primera sesión.',
      rowLabel: 'Temas de la consultoría',
      otherQuestion: '¿Qué otro tema quieres tratar?',
      otherPlaceholder: 'Por ejemplo: comprar un sistema hecho o desarrollarlo',
    },
  },
  capacitacion: {
    options: [
      { id: 'java-spring', label: 'Java y Spring Boot' },
      { id: 'arquitectura-microservicios', label: 'Arquitectura y microservicios' },
      { id: 'mentoria', label: 'Mentoría personalizada' },
      { id: 'capacitacion-equipo', label: 'Capacitación para un equipo de empresa' },
      { id: 'workshop', label: 'Workshop tecnológico' },
      { id: OTHER_FEATURES_ID, label: 'Otro tema' },
    ],
    copy: {
      label: 'Alcance',
      title: 'Formato y temas',
      intro: 'Marca lo que te interesa. Es opcional: el programa se arma según el nivel de quienes participan.',
      rowLabel: 'Formato y temas',
      otherQuestion: '¿Qué otro tema te interesa?',
      otherPlaceholder: 'Por ejemplo: pruebas automatizadas con JUnit',
    },
  },
};

/** Opciones del paso 2 para el tipo elegido. */
export function featureOptions(type: ProjectType | ''): Option[] {
  return isAdvisoryType(type) ? ADVISORY_STEP[type as AdvisoryType].options : FEATURES;
}

/** Textos del paso 2 para el tipo elegido. */
export function featureStepCopy(type: ProjectType | ''): FeatureStepCopy {
  return isAdvisoryType(type) ? ADVISORY_STEP[type as AdvisoryType].copy : SOFTWARE_STEP;
}

/** Tipos de servicio agrupados por área de SoftSpark, para elegir en el paso 1. */
export interface ServiceGroup {
  id: string;
  name: string;
  /** Nombre técnico del área, como detalle en monoespaciada. */
  label: string;
  types: ProjectType[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  { id: 'software', name: 'Desarrollo de software', label: 'Software Development', types: ['aplicacion-web', 'dashboard', 'crm', 'erp', 'a-medida', 'automatizacion', 'integracion', 'mantenimiento'] },
  { id: 'web', name: 'Desarrollo web', label: 'Web Development', types: ['landing', 'sitio-corporativo', 'catalogo', 'tienda'] },
  { id: 'arquitectura', name: 'Arquitectura y bases de datos', label: 'Architecture & Databases', types: ['arquitectura'] },
  { id: 'auditoria', name: 'Auditoría', label: 'Software Audit', types: ['auditoria'] },
  { id: 'consultoria', name: 'Consultoría', label: 'IT Consulting', types: ['consultoria'] },
  { id: 'capacitacion', name: 'Capacitación', label: 'Training & Mentoring', types: ['capacitacion'] },
  { id: 'otro', name: 'Otro', label: 'Other', types: ['otro'] },
];

/** Paso del configurador donde se edita cada dato. */
export type QuoteStep = 1 | 2 | 3 | 4;

export interface QuoteRequest {
  name: string;
  email: string;
  company: string;
  projectType: ProjectType | '';
  plan: PlanId | 'sin-definir';
  description: string;
  budget: string;
  timeline: Timeline | '';
  features: string[];
  otherFeatures: string;
  /** Texto libre opcional: tecnologías que ya usan o necesidades técnicas («usamos SQL Server»). */
  technical: string;
  extras: string[];
}

export interface SummaryRow {
  label: string;
  value: string;
  step: QuoteStep;
}

export type SendResult = { ok: true } | { ok: false; reason: 'network' | 'server' | 'timeout'; message: string };

export const TECHNICAL_LABEL = 'Tecnologías o necesidades técnicas';

export function planLabel(plan: QuoteRequest['plan']): string {
  return isPlanId(plan) ? findPlan(plan).name : 'Aún no lo sé';
}

export function timelineLabel(id: QuoteRequest['timeline']): string {
  return TIMELINES.find((t) => t.id === id)?.label ?? '';
}

export function optionLabels(ids: string[], options: Option[]): string {
  const list = options.filter((o) => ids.includes(o.id)).map((o) => o.label);
  return list.length ? list.join(', ') : 'Ninguna seleccionada';
}

export function summaryRows(r: QuoteRequest): SummaryRow[] {
  const options = featureOptions(r.projectType);
  const other = options.find((o) => o.id === OTHER_FEATURES_ID)?.label ?? 'Otros';
  const rows: SummaryRow[] = [
    { label: 'Tipo de servicio', value: projectTypeLabel(r.projectType), step: 1 },
    { label: featureStepCopy(r.projectType).rowLabel, value: optionLabels(r.features, options), step: 2 },
  ];
  if (r.features.includes(OTHER_FEATURES_ID) && r.otherFeatures) {
    rows.push({ label: other, value: r.otherFeatures, step: 2 });
  }
  rows.push({ label: TECHNICAL_LABEL, value: r.technical || 'No indicadas', step: 2 });
  // Plan y características de entrega solo tienen sentido cuando se construye algo.
  if (!isAdvisoryType(r.projectType)) {
    rows.push({ label: 'Características', value: optionLabels(r.extras, EXTRAS), step: 3 }, { label: 'Plan', value: planLabel(r.plan), step: 3 });
  }
  rows.push(
    { label: 'Plazo', value: timelineLabel(r.timeline), step: 3 },
    { label: 'Presupuesto aproximado', value: r.budget || 'No indicado', step: 3 },
    { label: 'Nombre', value: r.name, step: 4 },
    { label: 'Empresa', value: r.company || '—', step: 4 },
    { label: 'Correo', value: r.email, step: 4 },
    { label: 'Necesidad', value: r.description, step: 4 },
  );
  return rows;
}

export function buildSubject(r: QuoteRequest): string {
  const type = projectTypeLabel(r.projectType);
  return `Solicitud de cotización: ${type}${r.company ? ` · ${r.company}` : ''}`;
}

export function buildMessage(r: QuoteRequest): string {
  const lines = summaryRows(r)
    .filter((row) => row.label !== 'Necesidad')
    .map((row) => `${row.label}: ${row.value}`);
  return ['Hola, equipo de SoftSpark:', '', 'Quiero solicitar una cotización con estos datos.', '', ...lines, '', 'Necesidad:', r.description, '', 'Gracias.'].join('\n');
}

export function mailtoHref(to: string, r: QuoteRequest): string {
  return `mailto:${to}?subject=${encodeURIComponent(buildSubject(r))}&body=${encodeURIComponent(buildMessage(r))}`;
}

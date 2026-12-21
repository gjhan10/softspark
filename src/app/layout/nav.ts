import { SERVICE_AREAS } from '../data/areas.data';
import type { IconName } from '../shared/icon/icon';

export interface NavItem {
  label: string;
  path: string;
  fragment?: string;
  desc?: string;
  icon?: IconName;
}

export interface NavGroup {
  id: string;
  label: string;
  /** Página que resume el grupo. */
  path: string;
  items?: NavItem[];
  /** Enlaces secundarios del panel (columna derecha). */
  more?: NavItem[];
}

/** Menú único del sitio: el mismo en todas las páginas, en escritorio y en móvil. */
export const NAV: NavGroup[] = [
  {
    id: 'servicios',
    label: 'Servicios',
    path: '/servicios',
    items: [
      ...SERVICE_AREAS.map((a) => ({ label: a.name, path: a.path, desc: a.summary, icon: a.icon })),
      { label: 'Automatización', path: '/soluciones/automatizacion-de-procesos', desc: 'Menos tareas repetitivas y menos errores manuales.', icon: 'workflow' as IconName },
    ],
    more: [
      { label: 'Todos los servicios', path: '/servicios' },
      { label: 'Proceso de trabajo', path: '/proceso' },
      { label: 'Spark Assistant', path: '/que-necesito' },
    ],
  },
  {
    id: 'soluciones',
    label: 'Soluciones',
    path: '/soluciones',
    items: [
      { label: 'Landing pages', path: '/soluciones/landing-page' },
      { label: 'Web corporativa', path: '/soluciones/sitio-corporativo' },
      { label: 'E-commerce', path: '/soluciones/tienda-en-linea' },
      { label: 'Aplicaciones web', path: '/servicios/desarrollo-de-software' },
      { label: 'ERP y CRM', path: '/soluciones/erp-modular' },
      { label: 'Dashboards', path: '/soluciones/panel-de-indicadores' },
      { label: 'APIs e integraciones', path: '/soluciones/integracion-de-sistemas' },
      { label: 'Software a medida', path: '/soluciones/aplicacion-a-medida' },
    ],
    more: [
      { label: 'Catálogo completo', path: '/soluciones' },
      { label: 'Demo interactiva (Lab)', path: '/lab' },
      { label: 'Planes', path: '/planes' },
    ],
  },
  {
    id: 'academia',
    label: 'Academia',
    path: '/academia',
    items: [
      { label: 'Cursos', path: '/academia', fragment: 'cursos', desc: 'Cinco rutas gratuitas de Java backend.', icon: 'graduation' },
      { label: 'Capacitaciones', path: '/academia', fragment: 'empresas', desc: 'Formación para equipos de empresa.', icon: 'users' },
      { label: 'Mentorías', path: '/academia', fragment: 'mentorias', desc: 'Sesiones uno a uno según tu objetivo.', icon: 'message' },
    ],
  },
  { id: 'proyectos', label: 'Proyectos', path: '/proyectos' },
  { id: 'nosotros', label: 'Nosotros', path: '/nosotros' },
  { id: 'contacto', label: 'Contacto', path: '/contacto' },
];

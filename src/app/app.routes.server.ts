import { RenderMode, ServerRoute } from '@angular/ssr';
import { SERVICE_AREAS } from './data/areas.data';
import { PROJECTS } from './data/projects.data';
import { SOLUTIONS } from './data/solutions.data';
import { DEMO_MODULES } from './features/demo/demo-modules';

export const serverRoutes: ServerRoute[] = [
  { path: 'servicios/:area', renderMode: RenderMode.Prerender, getPrerenderParams: async () => SERVICE_AREAS.map((a) => ({ area: a.slug })) },
  { path: 'soluciones/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => SOLUTIONS.map((s) => ({ slug: s.slug })) },
  { path: 'proyectos/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => PROJECTS.map((p) => ({ slug: p.slug })) },
  { path: 'demo/:modulo', renderMode: RenderMode.Prerender, getPrerenderParams: async () => DEMO_MODULES.map((m) => ({ modulo: m.id })) },
  { path: '**', renderMode: RenderMode.Prerender },
];

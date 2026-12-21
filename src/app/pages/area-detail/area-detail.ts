import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { AreaSlug, findArea, SERVICE_AREAS } from '../../data/areas.data';
import { Solution, SOLUTIONS } from '../../data/solutions.data';
import { Breadcrumbs } from '../../shared/breadcrumbs/breadcrumbs';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon, IconName } from '../../shared/icon/icon';
import { AreaVisual } from './area-visual';

/** Cierre comercial propio de cada área. */
const CLOSING: Partial<Record<AreaSlug, { title: string; text: string }>> = {
  'desarrollo-de-software': {
    title: '¿Tienes un proceso que pide su propio sistema?',
    text: 'Cuéntanos cómo trabaja tu equipo hoy. Te proponemos un alcance por fases que puedas probar desde la primera entrega.',
  },
  'desarrollo-web': {
    title: '¿Tu web debería explicar mejor lo que haces?',
    text: 'Dinos qué vendes y a quién. Te proponemos estructura, alcance y plazos antes de diseñar nada.',
  },
  'arquitectura-y-bases-de-datos': {
    title: '¿Tu sistema empieza a crecer sin orden?',
    text: 'Revisamos contigo la estructura actual y te decimos qué conviene ordenar primero y por qué.',
  },
  'auditoria-de-software': {
    title: '¿Quieres saber en qué estado está tu sistema?',
    text: 'Cuéntanos qué sistema es y qué te preocupa. Te proponemos el alcance de la auditoría y lo que recibirás al final.',
  },
  'consultoria-tecnologica': {
    title: '¿Tienes una decisión técnica por delante?',
    text: 'Agenda una primera conversación. Hablas directamente con quien diseña y programa sistemas.',
  },
};

/** Criterios con los que se revisa un sistema en la auditoría. */
const AUDIT_SCOPE: { title: string; text: string; icon: IconName }[] = [
  { title: 'Código fuente', text: 'Legibilidad, duplicación, pruebas y manejo de errores.', icon: 'code' },
  { title: 'Arquitectura', text: 'Módulos, dependencias y responsabilidades de cada parte.', icon: 'layers' },
  { title: 'Base de datos', text: 'Modelo, índices, consultas y consistencia de los datos.', icon: 'database' },
  { title: 'Rendimiento', text: 'Dónde se va el tiempo: consultas, red o código.', icon: 'gauge' },
  { title: 'Integraciones', text: 'APIs, contratos y qué pasa cuando un servicio falla.', icon: 'plug' },
  { title: 'Mantenibilidad', text: 'Qué tan fácil es cambiar, desplegar y documentar.', icon: 'workflow' },
];

const SEVERITIES: { level: string; text: string }[] = [
  { level: 'Alta', text: 'Afecta la operación, la seguridad o los datos. Se atiende primero.' },
  { level: 'Media', text: 'Frena el desarrollo o el rendimiento. Se planifica en la siguiente fase.' },
  { level: 'Baja', text: 'Mejora de calidad. Se resuelve cuando se trabaje esa parte.' },
];

@Component({
  selector: 'app-area-detail',
  imports: [RouterLink, Icon, Breadcrumbs, CtaBand, AreaVisual],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './area-detail.html',
  styleUrl: './area-detail.scss',
})
export class AreaDetail {
  /** Slug de la ruta `servicios/:area`. */
  readonly area = input<string>('');

  protected readonly a = computed(() => {
    const found = findArea(this.area());
    return found && found.slug !== 'academia' ? found : undefined;
  });
  protected readonly isAudit = computed(() => this.a()?.slug === 'auditoria-de-software');
  protected readonly solutions = computed<Solution[]>(() => {
    const a = this.a();
    if (!a) return [];
    return a.solutions.map((slug) => SOLUTIONS.find((s) => s.slug === slug)).filter((s): s is Solution => !!s);
  });
  protected readonly others = computed(() => SERVICE_AREAS.filter((x) => x.slug !== this.a()?.slug));
  protected readonly closing = computed(() => {
    const a = this.a();
    return (a && CLOSING[a.slug]) ?? { title: '¿Hablamos de tu proyecto?', text: 'Cuéntanos qué necesitas y te proponemos un alcance.' };
  });
  protected readonly auditScope = AUDIT_SCOPE;
  protected readonly severities = SEVERITIES;

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const a = this.a();
      if (a) {
        seo.set({ title: a.name, description: `${a.summary} ${a.services.slice(0, 3).join(', ')} y más.`, path: `servicios/${a.slug}` });
        seo.pageData(seo.breadcrumbs([{ name: 'Servicios', path: 'servicios' }, { name: a.name, path: `servicios/${a.slug}` }]));
      } else {
        seo.set({ title: 'Servicio no encontrado', description: 'El servicio que buscas no existe.', path: `servicios/${this.area()}`, noindex: true });
      }
    });
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

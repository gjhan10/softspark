import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { AREAS, REASONS } from '../../data/areas.data';
import { PROCESS } from '../../data/process.data';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon, IconName } from '../../shared/icon/icon';

/** Año en que empezó la experiencia profesional del fundador; los años se calculan al vuelo. */
const EXPERIENCE_SINCE = 2020;

/** Stack principal real del fundador (sin tecnologías que no haya usado en proyectos). */
const STACK: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['Java 21', 'Spring Boot', 'Spring WebFlux', 'RxJava', 'OpenAPI'] },
  { group: 'Datos', items: ['SQL Server', 'Redis'] },
  { group: 'Infraestructura', items: ['Docker', 'Kubernetes'] },
  { group: 'Frontend', items: ['Angular'] },
];

const COMMITMENTS: { title: string; text: string; icon: IconName }[] = [
  { title: 'Sin clientes inventados', text: 'No mostramos logotipos, testimonios ni cifras que no podamos respaldar.', icon: 'users' },
  { title: 'Las demos dicen que son demos', text: 'Funcionan en tu navegador con datos de ejemplo y se presentan como tales.', icon: 'play' },
  { title: 'Los conceptos, marcados', text: 'Los casos de estudio ilustrativos llevan la etiqueta «concepto»; nunca se presentan como trabajos entregados.', icon: 'info' },
  { title: 'Tecnologías reales', text: 'Solo listamos como consolidado lo que hemos usado en proyectos; lo que exploramos se presenta como exploración.', icon: 'code' },
  { title: 'Precio después del alcance', text: 'Cotizamos cuando entendemos el proyecto, y la propuesta llega por escrito.', icon: 'file' },
];

function yearsSince(year: number): number {
  return Math.max(1, Math.floor((Date.now() - Date.UTC(year, 0, 1)) / (365.25 * 24 * 3600 * 1000)));
}

@Component({
  selector: 'app-about',
  imports: [RouterLink, Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly site = SITE;
  protected readonly since = EXPERIENCE_SINCE;
  protected readonly years = yearsSince(EXPERIENCE_SINCE);
  protected readonly stack = STACK;
  protected readonly areas = AREAS;
  protected readonly reasons = REASONS;
  protected readonly commitments = COMMITMENTS;
  protected readonly phases = PROCESS.length;

  constructor() {
    inject(Seo).set({
      title: 'Nosotros',
      description: `SoftSpark es un estudio de ingeniería de software fundado en Perú por ${SITE.founder}, desarrollador backend Java. Software a medida, web, arquitectura, auditoría, consultoría y formación.`,
      path: 'nosotros',
    });
  }
}

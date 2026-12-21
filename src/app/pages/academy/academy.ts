import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { SITE } from '../../core/site.config';
import { ACADEMY_COURSES, ACADEMY_OFFERS, ACADEMY_TOTAL_LESSONS, AcademyCourse, COURSE_FORMAT } from '../../data/academy.data';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon, IconName } from '../../shared/icon/icon';

/** Orden de la ruta: cada curso indica de cuál parte (según sus requisitos reales). */
const PATH: { id: string; depth: number }[] = [
  { id: 'curso-java', depth: 0 },
  { id: 'springboot', depth: 1 },
  { id: 'webflux', depth: 2 },
  { id: 'microservices', depth: 2 },
  { id: 'design-patterns', depth: 1 },
];

@Component({
  selector: 'app-academy',
  imports: [RouterLink, Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './academy.html',
  styleUrl: './academy.scss',
})
export class Academy {
  protected readonly site = SITE;
  protected readonly courses = ACADEMY_COURSES;
  protected readonly format = COURSE_FORMAT;
  protected readonly totalLessons = ACADEMY_TOTAL_LESSONS;
  protected readonly totalEvaluations = ACADEMY_COURSES.reduce((n, c) => n + c.evaluations, 0);
  protected readonly path = PATH.map((p) => ({ ...p, course: ACADEMY_COURSES.find((c) => c.id === p.id) })).filter(
    (p): p is { id: string; depth: number; course: AcademyCourse } => !!p.course,
  );
  protected readonly company = ACADEMY_OFFERS.find((o) => o.id === 'empresas');
  protected readonly others = ACADEMY_OFFERS.filter((o) => o.id !== 'empresas');
  protected readonly offerIcon: Partial<Record<string, IconName>> = { mentorias: 'message', workshops: 'code', empresas: 'users' };
  protected readonly topics = ['Java moderno', 'Spring Boot', 'Spring WebFlux', 'APIs REST', 'Patrones de diseño', 'Microservicios', 'Pruebas'];

  constructor() {
    inject(Seo).set({
      title: 'SoftSpark Academy',
      description: `Cursos gratuitos de Java, Spring Boot, WebFlux, patrones de diseño y microservicios (${ACADEMY_TOTAL_LESSONS} lecciones), mentorías y capacitaciones para equipos.`,
      path: 'academia',
    });
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Seo } from '../../core/seo.service';
import { PROCESS } from '../../data/process.data';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-process',
  imports: [Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <div class="container">
        <h1>Una metodología en siete fases</h1>
        <p class="lead">De la primera conversación a un sistema que sigue evolucionando. Cada fase termina con un entregable que revisas antes de pasar a la siguiente.</p>
      </div>
    </header>

    <section class="container section" aria-labelledby="phases-t">
      <div class="sec-head">
        <span class="mono-label">Metodología SoftSpark</span>
        <h2 id="phases-t">Fases del proyecto</h2>
        <p>El orden es el mismo en un sitio web, un sistema empresarial o una integración; lo que cambia es la profundidad de cada fase.</p>
      </div>
      <ol class="phases">
        @for (s of steps; track s.title; let i = $index) {
          <li class="phase" [id]="'fase-' + (i + 1)">
            <div class="idx">
              <span class="n" aria-hidden="true">{{ number(i) }}</span>
              <span class="mono-label" lang="en">{{ s.label }}</span>
            </div>
            <div class="main">
              <h3><span class="sr-only">Fase {{ i + 1 }}: </span>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
            </div>
            <div class="out">
              <span class="out-label"><app-icon name="check" [size]="16" /> Entregable</span>
              <p>{{ s.output }}</p>
            </div>
          </li>
        }
      </ol>
    </section>

    <section class="section-tight ground-alt" aria-labelledby="need-t">
      <div class="container two">
        <div>
          <h2 id="need-t">Qué necesitamos de ti</h2>
          <ul class="check-list">
            <li><app-icon name="check" [size]="16" /> Una persona de contacto que pueda tomar decisiones.</li>
            <li><app-icon name="check" [size]="16" /> Contenidos (textos, imágenes, datos) o tiempo para definirlos juntos.</li>
            <li><app-icon name="check" [size]="16" /> Acceso a los sistemas que haya que integrar, cuando corresponda.</li>
            <li><app-icon name="check" [size]="16" /> Revisiones de cada entrega en los plazos acordados.</li>
          </ul>
        </div>
        <div>
          <h2 id="know-t">Lo que conviene saber</h2>
          <ul class="check-list">
            <li><app-icon name="info" [size]="16" /> El hosting, el dominio y los servicios de terceros pueden tener costes aparte.</li>
            <li><app-icon name="info" [size]="16" /> Los sistemas con usuarios y datos necesitan backend e infraestructura.</li>
            <li><app-icon name="info" [size]="16" /> Los cambios de alcance se revisan y se cotizan antes de implementarse.</li>
            <li><app-icon name="info" [size]="16" /> El mantenimiento posterior se acuerda por separado.</li>
          </ul>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .phases { list-style: none; display: grid; border-bottom: var(--rule-hair) solid var(--color-rule); }
    .phase {
      display: grid; gap: var(--space-md) var(--gap-columns); padding-block: var(--space-xl);
      border-top: var(--rule-hair) solid var(--color-rule); scroll-margin-top: calc(var(--header-h) + 24px);
    }
    .idx { display: flex; flex-wrap: wrap; align-items: baseline; gap: var(--space-xs) var(--space-md); }
    .n { font: 500 var(--text-2xl) / 1 var(--font-heading); letter-spacing: -0.02em; color: var(--color-muted); font-variant-numeric: tabular-nums; }
    .main { display: grid; gap: var(--space-xs); align-content: start; }
    .main h3 { font-size: var(--text-title); }
    .main p { color: var(--color-ink-2); max-width: 54ch; }
    .out { display: grid; gap: var(--space-2xs); align-content: start; padding: var(--space-md); border-radius: var(--radius-input); background: var(--color-paper-2); }
    .out-label { display: inline-flex; align-items: center; gap: var(--space-xs); font: 500 var(--text-xs) / 1.4 var(--font-outlier); color: var(--color-accent); }
    .out p { color: var(--color-ink); }
    .phase:first-child .n { color: var(--color-accent); }
    @media (min-width: 1000px) {
      .phase { grid-template-columns: minmax(0, 3fr) minmax(0, 5fr) minmax(0, 4fr); }
      .idx { flex-direction: column; gap: var(--space-sm); }
      .n { font-size: var(--text-3xl); }
    }
    .two { display: grid; gap: var(--space-xl); }
    .two h2 { font-size: var(--text-2xl); margin-bottom: var(--space-md); }
    .two .check-list app-icon { color: var(--color-accent); }
    @media (min-width: 900px) { .two { grid-template-columns: 1fr 1fr; column-gap: var(--gap-columns); } }
  `,
})
export class Process {
  protected readonly steps = PROCESS;

  constructor() {
    const seo = inject(Seo);
    seo.set({
      title: 'Metodología de trabajo',
      description:
        'La metodología de SoftSpark en siete fases: descubrimiento y análisis, arquitectura y planificación, diseño UI/UX, desarrollo, pruebas y calidad, despliegue, y mantenimiento y evolución, con un entregable en cada una.',
      path: 'proceso',
    });
    seo.pageData(seo.breadcrumbs([{ name: 'Metodología de trabajo', path: 'proceso' }]));
  }

  protected number(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

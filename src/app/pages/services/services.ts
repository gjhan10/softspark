import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../core/seo.service';
import { ACADEMY_COURSES } from '../../data/academy.data';
import { AREAS } from '../../data/areas.data';
import { findSolution } from '../../data/solutions.data';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon, IconName } from '../../shared/icon/icon';

interface Block {
  id: string;
  icon: IconName;
  label: string;
  name: string;
  text: string;
  examplesTitle: string;
  examples: { title: string; text: string }[];
  more: { path: string; label: string };
  cta: { label: string; path: string; query?: Record<string, string>; fragment?: string };
}

function buildBlocks(): Block[] {
  const blocks: Block[] = AREAS.map((a) => {
    if (a.slug === 'academia') {
      return {
        id: a.slug,
        icon: a.icon,
        label: a.label,
        name: a.name,
        text: a.intro,
        examplesTitle: 'Cursos gratuitos',
        examples: ACADEMY_COURSES.slice(0, 3).map((c) => ({ title: c.title, text: `${c.lessons} lecciones · ${c.level}` })),
        more: { path: '/academia', label: 'Conocer la academia' },
        cta: { label: a.cta.label, path: '/academia', fragment: 'cursos' },
      };
    }
    return {
      id: a.slug,
      icon: a.icon,
      label: a.label,
      name: a.name,
      text: a.summary,
      examplesTitle: 'Ejemplos',
      examples: a.examples.slice(0, 3),
      more: { path: a.path, label: 'Conocer más' },
      cta: { label: a.cta.label, path: '/contacto', query: { tipo: a.cta.quoteType } },
    };
  });

  const auto = findSolution('automatizacion-de-procesos');
  if (auto) {
    // La automatización vive en el catálogo de soluciones; se presenta aquí con la misma anatomía.
    blocks.splice(5, 0, {
      id: 'automatizacion',
      icon: auto.icon,
      label: 'Process Automation',
      name: auto.name,
      text: auto.summary,
      examplesTitle: 'Cómo funciona',
      examples: auto.modules.slice(0, 3).map((m) => ({ title: m.name, text: m.desc })),
      more: { path: '/soluciones/' + auto.slug, label: 'Conocer más' },
      cta: { label: 'Solicitar automatización', path: '/contacto', query: { tipo: auto.projectType } },
    });
  }
  return blocks;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink, Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <div class="container head-grid head">
        <div class="head-copy">
          <span class="mono-label">Software Engineering &amp; Digital Solutions</span>
          <h1>Servicios</h1>
          <p class="lead">Desarrollo de software, web, arquitectura, auditoría y consultoría, más una academia para formar equipos. Cada área tiene su página con alcance, entregables y tecnologías.</p>
        </div>
        <nav class="index" aria-label="Áreas en esta página">
          <ol>
            @for (b of blocks; track b.id; let i = $index) {
              <li><a [routerLink]="[]" [fragment]="b.id"><span class="n">{{ pad(i) }}</span>{{ b.name }}</a></li>
            }
          </ol>
        </nav>
      </div>
    </header>

    <section class="section areas" aria-label="Áreas de servicio">
      <div class="container">
        @for (b of blocks; track b.id; let i = $index) {
          <article class="area" [id]="b.id" [attr.aria-labelledby]="b.id + '-t'">
            <div class="a-head">
              <div class="a-top">
                <span class="a-icon"><app-icon [name]="b.icon" [size]="22" /></span>
                <span class="mono-label">{{ pad(i) }} · {{ b.label }}</span>
              </div>
              <h2 [id]="b.id + '-t'">{{ b.name }}</h2>
              <p class="a-text">{{ b.text }}</p>
              <div class="a-actions">
                <a [routerLink]="b.cta.path" [queryParams]="b.cta.query ?? null" [fragment]="b.cta.fragment" class="btn btn-secondary">{{ b.cta.label }}</a>
                <a [routerLink]="b.more.path" class="link more">{{ b.more.label }} <app-icon name="arrow-right" [size]="16" class="arrow" /></a>
              </div>
            </div>
            <div class="a-ex">
              <h3>{{ b.examplesTitle }}</h3>
              <ul>
                @for (e of b.examples; track e.title) {
                  <li><strong>{{ e.title }}</strong><span>{{ e.text }}</span></li>
                }
              </ul>
            </div>
          </article>
        }
      </div>
    </section>

    <section class="section-tight ground-alt" aria-labelledby="help-t">
      <div class="container help">
        <div>
          <h2 id="help-t">¿No sabes por dónde empezar?</h2>
          <p>Cuéntale tu caso a Spark Assistant y te sugiere el tipo de proyecto y las soluciones que encajan. También puedes ver cómo trabajamos, fase por fase.</p>
        </div>
        <div class="help-links">
          <a routerLink="/que-necesito" class="link">Cuéntaselo a Spark Assistant <app-icon name="arrow-right" [size]="16" class="arrow" /></a>
          <a routerLink="/proceso" class="link">Ver el proceso de trabajo <app-icon name="arrow-right" [size]="16" class="arrow" /></a>
        </div>
      </div>
    </section>

    <app-cta-band />
  `,
  styles: `
    .head { display: grid; gap: var(--space-xl); }
    .head-copy { display: grid; gap: var(--space-lg); justify-items: start; }
    .index { position: relative; width: 100%; background: var(--color-paper-2); }
    .index ol { list-style: none; margin: 0; padding: 0; display: grid; border-top: var(--rule-hair) solid var(--color-rule-2); }
    .index a { display: flex; gap: var(--space-md); align-items: baseline; min-height: 44px; padding: var(--space-xs) 0; border-bottom: var(--rule-hair) solid var(--color-rule); color: var(--color-ink-2); text-decoration: none; font-weight: 500; transition: color var(--dur-micro) var(--ease-out); }
    .index a:hover { color: var(--color-ink); }
    .index a:hover .n { color: var(--color-accent); }
    .n { font: 500 var(--text-xs) / 1.6 var(--font-outlier); color: var(--color-muted); }
    @media (min-width: 1000px) {
      .head { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); column-gap: var(--space-2xl); align-items: end; }
    }

    .areas .container { display: grid; }
    .area { display: grid; gap: var(--space-xl); padding-block: var(--space-2xl); border-top: var(--rule-hair) solid var(--color-rule); scroll-margin-top: calc(var(--header-h) + 16px); }
    .area:first-child { padding-top: 0; border-top: 0; }
    .area:last-child { padding-bottom: 0; }
    .a-head { display: grid; gap: var(--space-md); justify-items: start; align-content: start; }
    .a-top { display: flex; align-items: center; gap: var(--space-sm); }
    .a-icon { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--color-accent-wash); color: var(--color-accent); }
    .area h2 { font-size: var(--text-2xl); max-width: 20ch; }
    .a-text { color: var(--color-ink-2); font-size: var(--text-lead); line-height: 1.5; max-width: 50ch; }
    .a-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-sm) var(--space-lg); margin-top: var(--space-xs); }
    .more { min-height: 44px; }
    .arrow { transition: transform var(--dur-micro) var(--ease-out); }
    @media (hover: hover) and (pointer: fine) { .link:hover .arrow { transform: translateX(3px); } }
    .a-ex h3 { font: 500 var(--text-xs) / 1.4 var(--font-outlier); letter-spacing: 0.01em; color: var(--color-muted); margin-bottom: var(--space-sm); }
    .a-ex ul { list-style: none; margin: 0; padding: 0; display: grid; border-top: var(--rule-hair) solid var(--color-rule); }
    .a-ex li { display: grid; gap: 2px; padding: var(--space-md) 0; border-bottom: var(--rule-hair) solid var(--color-rule); }
    .a-ex strong { color: var(--color-ink); font-weight: 600; }
    .a-ex span { color: var(--color-ink-2); }
    @media (min-width: 1000px) {
      .area { grid-template-columns: minmax(0, 6fr) minmax(0, 6fr); column-gap: var(--space-2xl); }
    }
    @media (max-width: 559px) {
      .a-actions { flex-direction: column; align-items: stretch; width: 100%; }
      .a-actions .btn { width: 100%; white-space: normal; }
    }

    .help { display: grid; gap: var(--space-lg); }
    .help h2 { font-size: var(--text-2xl); margin-bottom: var(--space-sm); }
    .help p { color: var(--color-ink-2); max-width: 56ch; }
    .help-links { display: grid; gap: var(--space-xs); justify-items: start; align-content: center; }
    .help-links .link { min-height: 44px; }
    @media (min-width: 1000px) { .help { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); column-gap: var(--space-2xl); } }
  `,
})
export class Services {
  protected readonly blocks = buildBlocks();

  constructor() {
    inject(Seo).set({
      title: 'Servicios',
      description:
        'Desarrollo de software a medida, desarrollo web, arquitectura y bases de datos, auditoría de software, consultoría tecnológica y SoftSpark Academy: qué incluye cada área y cómo empezar.',
      path: 'servicios',
    });
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Seo } from '../../core/seo.service';
import { FAQ_TOPICS, FAQS } from '../../data/faq.data';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { Icon } from '../../shared/icon/icon';

@Component({
  selector: 'app-faq',
  imports: [Icon, CtaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-head">
      <div class="container">
        <h1>Preguntas frecuentes</h1>
        <p class="lead">Sobre planes y costes, forma de trabajo, auditoría, consultoría, academia y aspectos técnicos.</p>
      </div>
    </header>

    <section class="container section-tight">
      <div class="faq-body">
        <nav class="topics" aria-label="Temas">
          <span class="mono-label">Temas</span>
          <ul>
            @for (t of topics; track t.id) {
              <li>
                <a [href]="'preguntas-frecuentes#' + t.id" (click)="go($event, t.id)">{{ t.label }} <span class="count">{{ byTopic(t.id).length }}</span></a>
              </li>
            }
          </ul>
        </nav>
        <div class="topics-list">
          @for (t of topics; track t.id) {
            <section class="topic" [id]="t.id" [attr.aria-labelledby]="t.id + '-t'">
              <h2 [id]="t.id + '-t'">{{ t.label }}</h2>
              @for (f of byTopic(t.id); track f.q) {
                <details class="faq-item">
                  <summary>{{ f.q }} <app-icon name="plus" [size]="20" /></summary>
                  <p>{{ f.a }}</p>
                </details>
              }
            </section>
          }
        </div>
      </div>
    </section>

    <app-cta-band title="¿Tienes otra pregunta?" text="Escríbenos desde el formulario de cotización y te responderemos." />
  `,
  styles: `
    .faq-body { display: grid; gap: var(--space-xl) var(--gap-columns); }
    .topics { display: grid; gap: var(--space-sm); align-content: start; }
    .topics ul { list-style: none; display: flex; flex-wrap: wrap; gap: var(--space-xs); }
    .topics a {
      display: inline-flex; align-items: center; gap: var(--space-xs); min-height: var(--tap); padding: 0 var(--space-md);
      border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-pill); color: var(--color-ink-2); text-decoration: none;
      transition: border-color var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out);
    }
    .topics a:hover { border-color: var(--color-rule-2); color: var(--color-ink); }
    .count { font: 500 var(--text-xs) / 1 var(--font-outlier); color: var(--color-muted); }
    .topic { margin-bottom: var(--space-2xl); scroll-margin-top: calc(var(--header-h) + 20px); }
    .topic h2 { max-width: none; font-size: var(--text-2xl); padding-bottom: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule-2); }
    @media (min-width: 1000px) {
      .faq-body { grid-template-columns: minmax(0, 3fr) minmax(0, 9fr); }
      .topics { position: sticky; top: calc(var(--header-h) + 32px); }
      .topics ul { display: grid; gap: 0; }
      .topics a { justify-content: space-between; width: 100%; padding: 0; border: 0; border-bottom: var(--rule-hair) solid var(--color-rule); border-radius: 0; }
    }
  `,
})
export class FaqPage {
  protected readonly topics = FAQ_TOPICS;

  constructor() {
    const seo = inject(Seo);
    seo.set({
      title: 'Preguntas frecuentes',
      description: 'Preguntas frecuentes sobre costes, plazos, propiedad del código, auditorías, consultoría, cursos, integraciones, mantenimiento y la diferencia entre ERP y CRM.',
      path: 'preguntas-frecuentes',
    });
    seo.pageData({
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  protected byTopic(id: string) {
    return FAQS.filter((f) => f.topic === id);
  }

  protected go(event: Event, id: string): void {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    el.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `${location.pathname}#${id}`);
  }
}

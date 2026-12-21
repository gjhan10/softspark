import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { AreaSlug } from '../../data/areas.data';
import { Icon, IconName } from '../../shared/icon/icon';

/**
 * Ilustración propia de cada área (HTML y CSS, sin imágenes). Es un ejemplo de lo que se
 * construye, no un trabajo entregado, y así lo dice la leyenda. El diagrama es decorativo
 * para lectores de pantalla: la leyenda resume lo que muestra.
 */
@Component({
  selector: 'app-area-visual',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <figure class="vis" [attr.data-area]="slug()">
      <figcaption class="cap"><span class="mono-label">{{ caption().label }}</span><span class="cap-note">{{ caption().note }}</span></figcaption>
      <div class="stage" aria-hidden="true">
        @switch (slug()) {
          @case ('desarrollo-de-software') {
            <div class="mods">
              @for (m of modules; track m.name) {
                <div class="mod">
                  <app-icon [name]="m.icon" [size]="18" />
                  <span>{{ m.name }}</span>
                  <i class="bar"></i><i class="bar short"></i>
                </div>
              }
            </div>
            <div class="bus"><span class="mono">API REST</span><span class="mono dim">Spring Boot</span></div>
            <div class="db"><app-icon name="database" [size]="16" /><span class="mono">SQL Server</span></div>
          }
          @case ('desarrollo-web') {
            <div class="browser">
              <div class="chrome"><i></i><i></i><i></i><span class="url mono">tuempresa.pe</span></div>
              <div class="page">
                <div class="nav"><i class="logo"></i><i class="l"></i><i class="l"></i><i class="l"></i></div>
                <i class="h1"></i><i class="h1 two"></i>
                <i class="p"></i><i class="p short"></i>
                <span class="cta">Contactar</span>
                <div class="cards"><i></i><i></i><i></i></div>
              </div>
              <div class="phone">
                <i class="notch"></i><i class="h1"></i><i class="p"></i><i class="p short"></i><span class="cta"></span><i class="tile"></i>
              </div>
            </div>
            <div class="badges"><span class="mono">Responsive</span><span class="mono">SEO técnico</span><span class="mono">Prerender</span></div>
          }
          @case ('arquitectura-y-bases-de-datos') {
            <div class="arch">
              <div class="row"><span class="node client"><app-icon name="window" [size]="16" /> Web y app</span></div>
              <i class="wire"></i>
              <div class="row"><span class="node gw"><app-icon name="shield" [size]="16" /> API Gateway</span></div>
              <div class="fan">
                @for (s of services; track s) {
                  <span class="node svc"><app-icon name="server" [size]="16" /> {{ s }}</span>
                }
              </div>
              <div class="fan in">
                <span class="node data"><app-icon name="database" [size]="16" /> SQL Server</span>
                <span class="node data"><app-icon name="layers" [size]="16" /> Redis</span>
                <span class="node data"><app-icon name="workflow" [size]="16" /> Kafka</span>
              </div>
            </div>
          }
          @case ('auditoria-de-software') {
            <div class="report">
              <div class="rep-head"><app-icon name="file" [size]="18" /><span>Informe de auditoría</span><span class="mono dim">v1.0</span></div>
              <ul class="findings">
                @for (f of findings; track f.text) {
                  <li>
                    <span class="sev" [attr.data-sev]="f.sev">{{ f.sev }}</span>
                    <span class="f-text">{{ f.text }}</span>
                    <span class="mono dim">{{ f.area }}</span>
                  </li>
                }
              </ul>
              <div class="rep-foot"><app-icon name="check" [size]="16" /> Plan de mejora en tres fases</div>
            </div>
          }
          @case ('consultoria-tecnologica') {
            <ol class="road">
              @for (s of stages; track s.title; let i = $index) {
                <li>
                  <span class="dot mono">{{ i + 1 }}</span>
                  <span class="st-title">{{ s.title }}</span>
                  <span class="st-text">{{ s.text }}</span>
                </li>
              }
            </ol>
          }
        }
      </div>
    </figure>
  `,
  styles: `
    :host { display: block; min-width: 0; }
    .vis { margin: 0; display: grid; gap: var(--space-md); padding: clamp(16px, 2.4vw, 28px); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-card); background: var(--color-paper); box-shadow: var(--shadow-card); }
    .cap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--space-xs) var(--space-md); align-items: baseline; }
    .cap-note { font-size: var(--text-sm); color: var(--color-muted); }
    .stage { display: grid; gap: var(--space-sm); min-width: 0; }
    .mono { font: 500 var(--text-xs) / 1.3 var(--font-outlier); }
    .dim { color: var(--color-muted); }

    /* Software: módulos sobre una API */
    .mods { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-xs); }
    @media (min-width: 480px) { .mods { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    .mod { display: grid; gap: 6px; padding: var(--space-sm); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-input); background: var(--color-paper-2); color: var(--color-ink); font-size: var(--text-sm); font-weight: 500; }
    .mod app-icon { color: var(--color-accent); }
    .bar { display: block; height: 6px; border-radius: 3px; background: var(--color-rule); }
    .bar.short { width: 60%; }
    .bus { position: relative; display: flex; justify-content: space-between; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-input); background: var(--navy); color: #eef3fb; }
    .bus::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 2px; border-radius: 2px 2px 0 0; background: var(--brand-line); }
    .bus .dim { color: #a3b0c5; }
    .db { display: inline-flex; align-items: center; gap: var(--space-xs); justify-self: center; padding: 6px var(--space-md); border: var(--rule-hair) solid var(--color-rule-2); border-radius: var(--radius-pill); color: var(--color-ink-2); }

    /* Web: navegador y móvil */
    .browser { position: relative; border: var(--rule-hair) solid var(--color-rule-2); border-radius: 12px; overflow: hidden; background: var(--color-paper); margin-right: clamp(28px, 9vw, 64px); }
    .chrome { display: flex; align-items: center; gap: 6px; padding: 10px 12px; border-bottom: var(--rule-hair) solid var(--color-rule); background: var(--color-paper-2); }
    .chrome > i { width: 9px; height: 9px; border-radius: 50%; background: var(--color-rule-2); }
    .url { margin-left: var(--space-xs); padding: 3px 10px; border-radius: var(--radius-pill); background: var(--color-paper); color: var(--color-muted); }
    .page { display: grid; gap: 8px; padding: var(--space-md) var(--space-md) var(--space-lg); }
    .page i, .phone i { display: block; border-radius: 4px; background: var(--color-rule); }
    .nav { display: flex; gap: 8px; align-items: center; margin-bottom: var(--space-xs); }
    .nav .logo { width: 22px; height: 22px; border-radius: 6px; background: var(--brand-line); }
    .nav .l { width: 34px; height: 6px; }
    .nav .l:first-of-type { margin-left: auto; }
    .page .h1 { height: 14px; width: 78%; background: var(--color-ink); opacity: .85; }
    .page .h1.two { width: 52%; }
    .page .p { height: 7px; width: 70%; }
    .page .p.short { width: 48%; }
    .cta { justify-self: start; margin-top: 4px; padding: 6px 14px; border-radius: var(--radius-pill); background: var(--color-accent); color: #fff; font-size: var(--text-xs); font-weight: 600; }
    .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: var(--space-xs); }
    .cards i { height: 44px; border-radius: 8px; background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); }
    .phone { position: absolute; right: calc(-1 * clamp(28px, 9vw, 64px) + 4px); bottom: 10px; display: grid; align-content: start; gap: 6px; width: clamp(72px, 20vw, 108px); padding: 18px 10px 12px; border: 2px solid var(--color-ink); border-radius: 16px; background: var(--color-paper); }
    .browser { overflow: visible; }
    .chrome { border-radius: 12px 12px 0 0; }
    .phone .notch { justify-self: center; width: 28px; height: 4px; margin: -10px 0 4px; }
    .phone .h1 { height: 9px; width: 90%; background: var(--color-ink); opacity: .85; }
    .phone .p { height: 5px; width: 80%; }
    .phone .p.short { width: 55%; }
    .phone .cta { width: 46px; height: 14px; padding: 0; }
    .phone .tile { height: 30px; border-radius: 6px; background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); }
    .badges { display: flex; flex-wrap: wrap; gap: var(--space-xs); }
    .badges span { padding: 4px 10px; border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-pill); color: var(--color-ink-2); }

    /* Arquitectura: servicios conectados a los datos */
    .arch { display: grid; justify-items: center; }
    .row { display: flex; justify-content: center; }
    .node { display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; border: var(--rule-hair) solid var(--color-rule-2); border-radius: var(--radius-input); background: var(--color-paper); color: var(--color-ink); font: 500 var(--text-xs) / 1.2 var(--font-outlier); white-space: nowrap; }
    .node app-icon { color: var(--color-accent); }
    .gw { background: var(--navy); border-color: var(--navy); color: #eef3fb; }
    .gw app-icon { color: var(--brand-cyan); }
    .data { background: var(--color-paper-2); }
    .wire { display: block; width: 1px; height: 18px; background: var(--color-rule-2); }
    .fan { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-xs); width: 100%; padding-top: 36px; }
    .fan::after { content: ''; position: absolute; top: 0; left: 50%; width: 1px; height: 18px; background: var(--color-rule-2); }
    .fan::before { content: ''; position: absolute; top: 18px; left: 16.66%; right: 16.66%; height: 1.5px; background: var(--color-rule-2); }
    .fan:not(.in)::before { background: var(--brand-line); }
    .fan > .node { position: relative; justify-content: center; min-width: 0; }
    .fan > .node::before { content: ''; position: absolute; top: -19px; left: 50%; width: 1px; height: 18px; background: var(--color-rule-2); }
    @media (max-width: 420px) { .node { padding: 7px 8px; font-size: 0.75rem; } .node app-icon { display: none; } }

    /* Auditoría: informe con severidades */
    .report { display: grid; border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-input); overflow: hidden; }
    .rep-head { display: flex; align-items: center; gap: var(--space-xs); padding: var(--space-sm) var(--space-md); background: var(--color-paper-2); border-bottom: var(--rule-hair) solid var(--color-rule); font-weight: 600; color: var(--color-ink); }
    .rep-head app-icon { color: var(--color-accent); }
    .rep-head .dim { margin-left: auto; font-weight: 500; }
    .findings { list-style: none; margin: 0; padding: 0; }
    .findings li { display: grid; grid-template-columns: 62px minmax(0, 1fr); gap: 4px var(--space-sm); align-items: center; padding: var(--space-sm) var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule); }
    .findings li .dim { grid-column: 2; }
    @media (min-width: 520px) { .findings li { grid-template-columns: 62px minmax(0, 1fr) auto; } .findings li .dim { grid-column: auto; } }
    .f-text { color: var(--color-ink); font-size: var(--text-sm); font-weight: 500; line-height: 1.35; }
    .sev { justify-self: start; padding: 3px 8px; border-radius: var(--radius-pill); font: 600 0.75rem / 1.2 var(--font-body); }
    .sev[data-sev='Alta'] { background: #fdeceb; color: #a3241d; }
    .sev[data-sev='Media'] { background: #fff1dc; color: #7f4b00; }
    .sev[data-sev='Baja'] { background: var(--color-accent-wash); color: var(--color-accent-deep); }
    .rep-foot { display: flex; align-items: center; gap: var(--space-xs); padding: var(--space-sm) var(--space-md); color: var(--color-ink-2); font-size: var(--text-sm); }
    .rep-foot app-icon { color: var(--color-success); }

    /* Consultoría: hoja de ruta por etapas */
    .road { list-style: none; margin: 0; padding: 0; display: grid; position: relative; }
    .road li:not(:last-child)::before { content: ''; position: absolute; left: 15px; top: 28px; bottom: -28px; width: 2px; background: linear-gradient(180deg, #267bff, #8057f5 55%, #45d5e8); }
    .road li { position: relative; display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 2px var(--space-md); padding: var(--space-sm) 0; }
    .dot { grid-row: span 2; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--color-paper); border: 1.5px solid var(--color-accent); color: var(--color-accent); position: relative; }
    .road li:last-child .dot { background: var(--color-accent); color: #fff; }
    .st-title { font: 600 var(--text-md) / 1.3 var(--font-heading); color: var(--color-ink); }
    .st-text { font-size: var(--text-sm); color: var(--color-ink-2); }
  `,
})
export class AreaVisual {
  readonly slug = input.required<AreaSlug>();

  protected readonly modules: { name: string; icon: IconName }[] = [
    { name: 'Inventario', icon: 'box' },
    { name: 'Ventas', icon: 'chart' },
    { name: 'Clientes', icon: 'users' },
    { name: 'Reportes', icon: 'file' },
    { name: 'Usuarios y roles', icon: 'lock' },
    { name: 'Integraciones', icon: 'plug' },
  ];
  protected readonly services = ['pedidos', 'clientes', 'pagos'];
  protected readonly findings = [
    { sev: 'Alta', text: 'Consultas sin índice en el listado de pedidos', area: 'datos' },
    { sev: 'Alta', text: 'Credenciales escritas en el código', area: 'seguridad' },
    { sev: 'Media', text: 'Lógica duplicada entre dos módulos', area: 'código' },
    { sev: 'Baja', text: 'Dependencias con versiones antiguas', area: 'build' },
  ];
  protected readonly stages = [
    { title: 'Diagnóstico', text: 'Qué tienes hoy y qué quieres lograr.' },
    { title: 'Opciones', text: 'Tecnologías y proveedores comparados con criterios.' },
    { title: 'Hoja de ruta', text: 'Etapas, prioridades y riesgos por escrito.' },
    { title: 'Acompañamiento', text: 'Revisiones mientras se ejecuta.' },
  ];

  protected readonly caption = computed(() => CAPTIONS[this.slug()] ?? { label: '', note: '' });
}

const CAPTIONS: Partial<Record<AreaSlug, { label: string; note: string }>> = {
  'desarrollo-de-software': { label: 'Un sistema por módulos', note: 'Ejemplo: módulos sobre una misma API' },
  'desarrollo-web': { label: 'Web corporativa y versión móvil', note: 'Ejemplo de estructura' },
  'arquitectura-y-bases-de-datos': { label: 'Servicios conectados a sus datos', note: 'Ejemplo de arquitectura' },
  'auditoria-de-software': { label: 'Hallazgos por severidad', note: 'Ejemplo ilustrativo de informe' },
  'consultoria-tecnologica': { label: 'Hoja de ruta por etapas', note: 'Así ordenamos una asesoría' },
};

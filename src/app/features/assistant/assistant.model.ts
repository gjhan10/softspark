import type { PlanId } from '../../data/plans.data';
import type { ProjectType } from '../../data/project-types';

/** Respuesta de Spark Assistant, igual venga de las reglas o de una IA futura. */
export interface AssistantReply {
  /** true si se identificó al menos una necesidad concreta. */
  understood: boolean;
  intro: string;
  /**
   * «solucion»: un desarrollo del catálogo (/soluciones/:slug), con plan de referencia.
   * «servicio»: auditoría, consultoría, arquitectura o academia, con página propia (path) y sin plan.
   * Si falta, se trata como «solucion».
   */
  kind?: 'solucion' | 'servicio';
  solution?: { name: string; slug?: string; path?: string; why: string };
  /** Qué incluiría: módulos de un sistema o puntos de trabajo de un servicio. */
  modules: string[];
  integrations: string[];
  /** Información que conviene tener para cotizar. */
  toQuote: string[];
  projectType: ProjectType;
  /** Plan de referencia; solo para soluciones de desarrollo. */
  plan?: PlanId;
  /** Palabras del mensaje que activaron la sugerencia (transparencia del modo por reglas). */
  matched: string[];
}

export type AssistantMode = 'reglas' | 'ia';

export interface AssistantProvider {
  readonly mode: AssistantMode;
  reply(message: string): Promise<AssistantReply>;
}

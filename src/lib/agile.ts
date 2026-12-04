import type { AgileTheme, AgileThemeStat, Localized } from '../types'

/** Display order, label and scope of each theme of the Agile menu. */
export const AGILE_THEMES: { id: AgileTheme; label: Localized; scope: Localized }[] = [
  {
    id: 'roles',
    label: { fr: 'Rôles', en: 'Roles' },
    scope: { fr: 'Product owner, Scrum Master, équipe : qui décide de quoi.', en: 'Product owner, Scrum Master, team: who decides what.' },
  },
  {
    id: 'events',
    label: { fr: 'Événements', en: 'Events' },
    scope: { fr: 'Planification, daily, revue, rétrospective.', en: 'Planning, daily, review, retrospective.' },
  },
  {
    id: 'backlog',
    label: { fr: 'Backlog et priorisation', en: 'Backlog and prioritisation' },
    scope: { fr: 'User stories, affinage, DoR, MVP, MoSCoW.', en: 'User stories, refinement, DoR, MVP, MoSCoW.' },
  },
  {
    id: 'metrics',
    label: { fr: 'Estimation et métriques', en: 'Estimation and metrics' },
    scope: { fr: 'Points, vélocité, capacité, burndown, prévisions.', en: 'Points, velocity, capacity, burndown, forecasts.' },
  },
  {
    id: 'team',
    label: { fr: 'Équipe et leadership', en: 'Team and leadership' },
    scope: { fr: 'Servant leadership, autonomie, conflits, coaching.', en: 'Servant leadership, autonomy, conflict, coaching.' },
  },
  {
    id: 'delivery',
    label: { fr: 'Livraison et qualité', en: 'Delivery and quality' },
    scope: { fr: 'Obstacles, Kanban, DoD, tests, dette technique.', en: 'Impediments, Kanban, DoD, testing, technical debt.' },
  },
  {
    id: 'value',
    label: { fr: 'Valeur et parties prenantes', en: 'Value and stakeholders' },
    scope: { fr: 'Valeur livrée, gouvernance, contrats, transformation.', en: 'Value delivery, governance, contracts, transformation.' },
  },
  {
    id: 'hybrid',
    label: { fr: 'Hybride', en: 'Hybrid' },
    scope: { fr: 'Choisir et combiner prédictif et agile.', en: 'Choosing and combining predictive and agile.' },
  },
]

/** A theme is weak below this accuracy… */
export const WEAK_PCT = 70
/** …once at least this many answers are in (one diagnostic gives 3 per theme). */
export const MIN_ANSWERS = 3

export const themePct = (s: AgileThemeStat) => Math.round((s.correct / s.total) * 100)

/** Up to three weakest themes, worst first. */
export function weakThemes(stats: AgileThemeStat[]): AgileThemeStat[] {
  return stats
    .filter((s) => s.total >= MIN_ANSWERS && themePct(s) < WEAK_PCT)
    .sort((a, b) => themePct(a) - themePct(b))
    .slice(0, 3)
}

/** Badge shown on a quiz launched from the Agile menu (`agile` query parameter). */
export function agileBadge(spec: string): Localized {
  const theme = AGILE_THEMES.find((t) => t.id === spec)
  return theme ? theme.label : { fr: 'Agile et hybride', en: 'Agile and hybrid' }
}

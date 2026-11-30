import type { Domain, Localized } from '../types'

export interface EcoTask {
  id: string
  domain: Domain
  label: Localized
}

/**
 * The 26 tasks of the PMI Examination Content Outline (ECO) — July 2026
 * update — grouped by domain: People (Humain, 8 tasks, 33 %), Process
 * (Processus, 10 tasks, 41 %) and Business Environment (Environnement
 * commercial, 8 tasks, 26 %). Task ids follow the official numbering
 * (people-01 = Domain I task 1, process-03 = Domain II task 3, …). Every
 * question is tagged with the task it primarily exercises so weak areas can
 * be pinpointed precisely.
 *
 * Source: "Project Management Professional (PMP) — Grandes lignes du contenu
 * de l'examen — juillet 2026" (PMI).
 */
export const ECO_TASKS: EcoTask[] = [
  // ─────────────────────────── PEOPLE (8) ───────────────────────────
  { id: 'people-01', domain: 'people', label: { fr: 'Développer une vision commune', en: 'Develop a common vision' } },
  { id: 'people-02', domain: 'people', label: { fr: 'Gérer les conflits', en: 'Manage conflict' } },
  { id: 'people-03', domain: 'people', label: { fr: "Diriger l'équipe de projet", en: 'Lead the project team' } },
  { id: 'people-04', domain: 'people', label: { fr: 'Impliquer les parties prenantes', en: 'Engage stakeholders' } },
  { id: 'people-05', domain: 'people', label: { fr: 'Aligner les attentes des parties prenantes', en: 'Align stakeholder expectations' } },
  { id: 'people-06', domain: 'people', label: { fr: 'Gérer les attentes des parties prenantes', en: 'Manage stakeholder expectations' } },
  { id: 'people-07', domain: 'people', label: { fr: 'Assurer le transfert des connaissances', en: 'Ensure knowledge transfer' } },
  { id: 'people-08', domain: 'people', label: { fr: 'Planifier et gérer la communication', en: 'Plan and manage communication' } },

  // ─────────────────────────── PROCESS (10) ─────────────────────────
  { id: 'process-01', domain: 'process', label: { fr: 'Développer un plan de management du projet intégré et planifier la livraison', en: 'Develop an integrated project management plan and plan delivery' } },
  { id: 'process-02', domain: 'process', label: { fr: 'Développer et gérer le périmètre du projet', en: 'Develop and manage project scope' } },
  { id: 'process-03', domain: 'process', label: { fr: 'Garantir une livraison axée sur la valeur', en: 'Ensure value-driven delivery' } },
  { id: 'process-04', domain: 'process', label: { fr: 'Planifier et gérer les ressources', en: 'Plan and manage resources' } },
  { id: 'process-05', domain: 'process', label: { fr: 'Planifier et gérer les approvisionnements', en: 'Plan and manage procurement' } },
  { id: 'process-06', domain: 'process', label: { fr: 'Planifier et gérer les finances', en: 'Plan and manage finances' } },
  { id: 'process-07', domain: 'process', label: { fr: 'Planifier et optimiser la qualité des produits/livrables', en: 'Plan and optimize quality of products/deliverables' } },
  { id: 'process-08', domain: 'process', label: { fr: "Planifier et gérer l'échéancier", en: 'Plan and manage schedule' } },
  { id: 'process-09', domain: 'process', label: { fr: "Évaluer l'état du projet", en: 'Evaluate project status' } },
  { id: 'process-10', domain: 'process', label: { fr: 'Gérer la clôture du projet', en: 'Manage project closure' } },

  // ─────────────────────── BUSINESS ENVIRONMENT (8) ─────────────────
  { id: 'business-01', domain: 'business', label: { fr: 'Définir et établir la gouvernance du projet', en: 'Define and establish project governance' } },
  { id: 'business-02', domain: 'business', label: { fr: 'Planifier et gérer la conformité du projet', en: 'Plan and manage project compliance' } },
  { id: 'business-03', domain: 'business', label: { fr: 'Gérer et maîtriser les changements', en: 'Manage and control changes' } },
  { id: 'business-04', domain: 'business', label: { fr: 'Éliminer les obstacles et gérer les points à traiter', en: 'Remove impediments and manage issues' } },
  { id: 'business-05', domain: 'business', label: { fr: 'Planifier et gérer les risques', en: 'Plan and manage risk' } },
  { id: 'business-06', domain: 'business', label: { fr: 'Amélioration continue', en: 'Continuous improvement' } },
  { id: 'business-07', domain: 'business', label: { fr: 'Soutenir le changement organisationnel', en: 'Support organizational change' } },
  { id: 'business-08', domain: 'business', label: { fr: "Évaluer les changements dans l'environnement commercial externe", en: 'Evaluate external business environment changes' } },
]

export const ECO_TASK_BY_ID: Record<string, EcoTask> = Object.fromEntries(
  ECO_TASKS.map((t) => [t.id, t]),
)

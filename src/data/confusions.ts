import type { Localized } from '../types'

/**
 * "Frequent confusions": pairs/groups of concepts the exam loves to mix up.
 * Each entry gives a one-glance contrast and the ids of bank questions that
 * drill exactly that distinction (launched from /confusions).
 */
export interface Confusion {
  id: string
  title: Localized
  items: { term: Localized; def: Localized }[]
  /** the one-line rule to remember */
  tip: Localized
  questionIds: string[]
}

export const CONFUSIONS: Confusion[] = [
  {
    id: 'spi-critical-path',
    title: { fr: 'Indicateurs « verts » ≠ risque nul', en: '“Green” indicators ≠ no risk' },
    items: [
      { term: { fr: 'SPI / CPI', en: 'SPI / CPI' }, def: { fr: 'Mesures agrégées du passé : le SPI ignore le chemin critique.', en: 'Aggregate measures of the past: SPI ignores the critical path.' } },
      { term: { fr: 'Chemin critique, marges, dépendances externes', en: 'Critical path, float, external dependencies' }, def: { fr: 'Disent où le retard futur peut surgir (marge consommée, chemin quasi critique).', en: 'Show where future delay can appear (float used up, near-critical path).' } },
    ],
    tip: { fr: 'Un SPI proche de 1 ne protège pas la date : recalculez le réseau avant de rassurer.', en: 'An SPI near 1 does not protect the date: recalculate the network before reassuring.' },
    questionIds: ['xd19', 'xd20', 'xd25', 'xd26', 'xd27', 'xb19', 'q14', 'q02'],
  },
  {
    id: 'financial-metrics',
    title: { fr: 'ROI, VAN, TRI, délai de récupération', en: 'ROI, NPV, IRR, payback' },
    items: [
      { term: { fr: 'ROI', en: 'ROI' }, def: { fr: '(Bénéfices − coût) / coût, en % : ignore taille et temps.', en: '(Benefits − cost) / cost, in %: ignores size and timing.' } },
      { term: { fr: 'VAN (NPV)', en: 'NPV' }, def: { fr: 'Valeur créée en montant, flux actualisés : critère de référence pour maximiser la valeur.', en: 'Value created in money, discounted flows: the reference criterion to maximize value.' } },
      { term: { fr: 'TRI (IRR)', en: 'IRR' }, def: { fr: 'Taux d’actualisation qui annule la VAN : en %, comme le ROI il ignore la taille.', en: 'Discount rate that makes NPV zero: a %, like ROI it ignores size.' } },
      { term: { fr: 'Délai de récupération', en: 'Payback' }, def: { fr: 'Vitesse de retour de la mise : ignore ce qui arrive ensuite.', en: 'Speed of recovering the outlay: ignores what comes after.' } },
    ],
    tip: { fr: 'Projets exclusifs et objectif de valeur : la VAN prime. Payback = liquidité / risque.', en: 'Mutually exclusive projects and a value goal: NPV prevails. Payback = liquidity / risk.' },
    questionIds: ['xb01', 'xb02', 'xb03', 'xb04', 'xb05', 'xo04', 'xo06', 'hb01', 'xt29', 'xt30'],
  },
  {
    id: 'reserves-baseline',
    title: { fr: 'Réserves, baseline et budget', en: 'Reserves, baseline and budget' },
    items: [
      { term: { fr: 'Réserve pour aléas', en: 'Contingency reserve' }, def: { fr: 'Risques IDENTIFIÉS ; dans la référence des coûts ; utilisée par le chef de projet.', en: 'IDENTIFIED risks; inside the cost baseline; used by the project manager.' } },
      { term: { fr: 'Réserve de gestion', en: 'Management reserve' }, def: { fr: 'Inconnus NON identifiés ; hors baseline ; approbation du sponsor/gouvernance.', en: 'UNIDENTIFIED unknowns; outside the baseline; needs sponsor/governance approval.' } },
      { term: { fr: 'Baseline vs budget', en: 'Baseline vs budget' }, def: { fr: 'Budget = référence des coûts + réserve de gestion.', en: 'Budget = cost baseline + management reserve.' } },
    ],
    tip: { fr: 'Aléas dans la baseline, gestion au-dessus : y toucher passe par la gouvernance.', en: 'Contingency inside the baseline, management reserve above it: touching it goes through governance.' },
    questionIds: ['xb08', 'xb09', 'xb20', 'xb22', 'xd28', 'hq41', 'hq53', 'xd24'],
  },
  {
    id: 'compression',
    title: { fr: 'Crashing, fast tracking, nivellement, lissage', en: 'Crashing, fast tracking, leveling, smoothing' },
    items: [
      { term: { fr: 'Crashing', en: 'Crashing' }, def: { fr: 'Ajoute des ressources : coût ↑, sur le chemin critique.', en: 'Adds resources: cost ↑, on the critical path.' } },
      { term: { fr: 'Fast tracking', en: 'Fast tracking' }, def: { fr: 'Chevauche des activités : risque de reprise ↑, souvent sans coût direct.', en: 'Overlaps activities: rework risk ↑, often no direct cost.' } },
      { term: { fr: 'Nivellement', en: 'Leveling' }, def: { fr: 'Résout un conflit de ressources, peut allonger l’échéancier.', en: 'Resolves resource conflicts, may lengthen the schedule.' } },
      { term: { fr: 'Lissage', en: 'Smoothing' }, def: { fr: 'Utilise la marge, sans toucher au chemin critique ni à la fin.', en: 'Uses float, without touching the critical path or end date.' } },
    ],
    tip: { fr: 'Comprimer hors du chemin critique ne raccourcit pas le projet.', en: 'Compressing off the critical path does not shorten the project.' },
    questionIds: ['xd16', 'xd17', 'xd18', 'eq03', 'hq31', 'hq24', 'xd24', 'xd26'],
  },
  {
    id: 'estimating',
    title: { fr: 'Techniques d’estimation', en: 'Estimating techniques' },
    items: [
      { term: { fr: 'Analogique', en: 'Analogous' }, def: { fr: 'Projet comparable passé ; rapide, peu précis (peu de détails).', en: 'Comparable past project; fast, less precise (little detail).' } },
      { term: { fr: 'Paramétrique', en: 'Parametric' }, def: { fr: 'Taux statistique × quantité (m², km…).', en: 'Statistical rate × quantity (m², km…).' } },
      { term: { fr: 'Ascendante', en: 'Bottom-up' }, def: { fr: 'Somme de composants détaillés : la plus précise, la plus coûteuse.', en: 'Sum of detailed components: most accurate, most costly.' } },
      { term: { fr: 'Trois points / Delphi', en: 'Three-point / Delphi' }, def: { fr: 'PERT = (O+4M+P)/6 ; Delphi = experts anonymes, tours itératifs.', en: 'PERT = (O+4M+P)/6; Delphi = anonymous experts, iterative rounds.' } },
    ],
    tip: { fr: 'Choisissez selon le niveau de détail disponible et la qualité des données historiques.', en: 'Choose by the level of detail available and the quality of historical data.' },
    questionIds: ['xd10', 'xd11', 'xd12', 'xd13', 'xd14', 'xb12', 'xt10', 'hq43', 'xt09', 'xt08'],
  },
  {
    id: 'dependencies',
    title: { fr: 'Dépendances et relations logiques', en: 'Dependencies and logical relationships' },
    items: [
      { term: { fr: 'Obligatoire / discrétionnaire / externe', en: 'Mandatory / discretionary / external' }, def: { fr: 'Nature du travail / choix de l’équipe / hors du projet.', en: 'Nature of the work / team choice / outside the project.' } },
      { term: { fr: 'FS, SS, FF, SF', en: 'FS, SS, FF, SF' }, def: { fr: 'Fin→début (le plus courant), début→début, fin→fin, début→fin (le plus rare).', en: 'Finish→start (most common), start→start, finish→finish, start→finish (rarest).' } },
      { term: { fr: 'Avance (lead) / décalage (lag)', en: 'Lead / lag' }, def: { fr: 'Avance : le successeur démarre plus tôt ; décalage : plus tard.', en: 'Lead: successor starts earlier; lag: later.' } },
    ],
    tip: { fr: 'Seule la logique discrétionnaire se renégocie pour gagner du temps.', en: 'Only discretionary logic can be renegotiated to save time.' },
    questionIds: ['xd03', 'xd04', 'xd05', 'xd06', 'xd07', 'xd08', 'xd09'],
  },
  {
    id: 'risk-issue-change',
    title: { fr: 'Risque, problème (issue) et changement', en: 'Risk, issue and change' },
    items: [
      { term: { fr: 'Risque', en: 'Risk' }, def: { fr: 'Événement incertain, futur, positif ou négatif.', en: 'Uncertain, future event, positive or negative.' } },
      { term: { fr: 'Problème (issue)', en: 'Issue' }, def: { fr: 'Événement déjà survenu, à traiter maintenant.', en: 'An event that has already occurred, to be handled now.' } },
      { term: { fr: 'Demande de changement', en: 'Change request' }, def: { fr: 'Modification formelle d’une baseline ou d’un livrable.', en: 'Formal modification of a baseline or deliverable.' } },
    ],
    tip: { fr: 'Pas encore arrivé = risque ; arrivé = problème ; modifie la baseline = changement.', en: 'Not happened yet = risk; happened = issue; alters the baseline = change.' },
    questionIds: ['xc14', 'mq06', 'hq07', 'xc23', 'xp24'],
  },
  {
    id: 'quality',
    title: { fr: 'Assurance qualité vs contrôle qualité', en: 'Quality assurance vs quality control' },
    items: [
      { term: { fr: 'Assurance qualité (QA)', en: 'Quality assurance (QA)' }, def: { fr: 'Le PROCESSUS : audits, amélioration, prévention.', en: 'The PROCESS: audits, improvement, prevention.' } },
      { term: { fr: 'Contrôle qualité (QC)', en: 'Quality control (QC)' }, def: { fr: 'Le PRODUIT : inspections, tests, mesure des livrables.', en: 'The PRODUCT: inspections, tests, measuring deliverables.' } },
    ],
    tip: { fr: 'Auditer le processus = QA ; tester le livrable = QC.', en: 'Auditing the process = QA; testing the deliverable = QC.' },
    questionIds: ['xm01', 'mq14', 'xh04', 'xs06'],
  },
  {
    id: 'communication-methods',
    title: { fr: 'Communication push, pull, interactive', en: 'Push, pull, interactive communication' },
    items: [
      { term: { fr: 'Push', en: 'Push' }, def: { fr: 'Envoyée au destinataire (courriel, mémo) : n’assure pas la compréhension.', en: 'Sent to the recipient (email, memo): does not ensure understanding.' } },
      { term: { fr: 'Pull', en: 'Pull' }, def: { fr: 'Le destinataire va chercher (intranet, base documentaire).', en: 'The recipient goes to get it (intranet, document base).' } },
      { term: { fr: 'Interactive', en: 'Interactive' }, def: { fr: 'Échange en temps réel : conflits, décisions, consensus.', en: 'Real-time exchange: conflicts, decisions, consensus.' } },
    ],
    tip: { fr: 'Décision ou désaccord = interactive ; obligation formelle = push avec accusé.', en: 'Decision or disagreement = interactive; formal obligation = push with acknowledgment.' },
    questionIds: ['xm02', 'xc04', 'xc12', 'xp11', 'xp12'],
  },
  {
    id: 'engagement-levels',
    title: { fr: 'Niveaux d’engagement des parties prenantes', en: 'Stakeholder engagement levels' },
    items: [
      { term: { fr: 'Non informé → résistant → neutre → favorable → leader', en: 'Unaware → resistant → neutral → supportive → leading' }, def: { fr: 'On compare l’engagement ACTUEL au SOUHAITÉ : l’écart génère les actions.', en: 'Compare CURRENT to DESIRED engagement: the gap drives actions.' } },
      { term: { fr: 'Déclaré vs réel', en: 'Stated vs actual' }, def: { fr: 'L’engagement se juge sur les actes, pas sur les paroles.', en: 'Engagement is judged by actions, not words.' } },
    ],
    tip: { fr: 'Pas d’écart ne veut pas dire « ne rien faire » : maintenir et surveiller.', en: 'No gap does not mean “do nothing”: maintain and monitor.' },
    questionIds: ['xc02', 'xc06', 'xc11', 'xp01', 'xp13', 'xp18', 'xc10'],
  },
  {
    id: 'stakeholder-models',
    title: { fr: 'Grilles et modèles d’analyse des parties prenantes', en: 'Stakeholder analysis grids and models' },
    items: [
      { term: { fr: 'Pouvoir / intérêt', en: 'Power / interest' }, def: { fr: 'Priorise l’effort : gérer de près, tenir satisfait, informer, surveiller.', en: 'Prioritizes effort: manage closely, keep satisfied, inform, monitor.' } },
      { term: { fr: 'Cube', en: 'Cube' }, def: { fr: 'Intérêt, pouvoir et influence en 3 dimensions.', en: 'Interest, power and influence in 3 dimensions.' } },
      { term: { fr: 'Saillance', en: 'Salience' }, def: { fr: 'Pouvoir, légitimité, urgence (dormante, dangereuse, définitive…).', en: 'Power, legitimacy, urgency (dormant, dangerous, definitive…).' } },
    ],
    tip: { fr: 'Les positions changent : réévaluez après chaque événement important.', en: 'Positions change: reassess after each significant event.' },
    questionIds: ['ep02', 'xc01', 'xc10', 'xp02', 'xp07', 'xp22'],
  },
  {
    id: 'sunk-opportunity',
    title: { fr: 'Coût irrécupérable vs coût d’opportunité', en: 'Sunk cost vs opportunity cost' },
    items: [
      { term: { fr: 'Coût irrécupérable (sunk)', en: 'Sunk cost' }, def: { fr: 'Déjà dépensé, non récupérable : ne doit JAMAIS influencer la décision.', en: 'Already spent, unrecoverable: must NEVER influence the decision.' } },
      { term: { fr: 'Coût d’opportunité', en: 'Opportunity cost' }, def: { fr: 'La meilleure alternative abandonnée : il doit, lui, éclairer le choix.', en: 'The best alternative forgone: it SHOULD inform the choice.' } },
    ],
    tip: { fr: 'On décide sur le coût restant et les bénéfices futurs, pas sur le passé.', en: 'Decide on remaining cost and future benefits, not on the past.' },
    questionIds: ['hb02', 'xo03', 'xo07', 'xt23', 'xt24', 'xo14'],
  },
  {
    id: 'eef-opa',
    title: { fr: 'Facteurs environnementaux (EEF) vs actifs organisationnels (OPA)', en: 'Enterprise environmental factors (EEF) vs organizational process assets (OPA)' },
    items: [
      { term: { fr: 'EEF', en: 'EEF' }, def: { fr: 'Conditions subies, souvent externes : lois, marché, culture, réglementations.', en: 'Conditions endured, often external: laws, market, culture, regulations.' } },
      { term: { fr: 'OPA', en: 'OPA' }, def: { fr: 'Ressources internes réutilisables : gabarits, leçons apprises, procédures.', en: 'Reusable internal resources: templates, lessons learned, procedures.' } },
    ],
    tip: { fr: 'On subit un EEF ; on réutilise un OPA.', en: 'You endure an EEF; you reuse an OPA.' },
    questionIds: ['xt03', 'xt04', 'xe01', 'xt08'],
  },
]

import type { Question } from '../types'

/**
 * Schedule-management batch (ECO process-06 "Plan and manage schedule"),
 * inspired by the long scenario-style screenshots in samples/new. Contexts,
 * numbers and wording are original.
 *
 * Covers: activity definition vs. estimating order, rolling-wave planning,
 * dependency types (mandatory / discretionary / external), logical
 * relationships (FS, SS, FF, SF), lead and lag, estimating techniques
 * (analogous, parametric, three-point/PERT, Delphi, bottom-up), float
 * arithmetic, crashing vs. fast tracking, resource leveling vs. smoothing,
 * critical-chain buffers, Monte Carlo, schedule-baseline control, and the
 * "healthy SPI hides real exposure" family of judgment scenarios
 * (near-critical paths, external dependencies, overloaded experts).
 */
export const SCHEDULE_ADVANCED_QUESTIONS: Question[] = [
  {
    id: 'xd01',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Une équipe construit un site d'e-learning. Le WBS est approuvé, mais la liste détaillée des activités n'est pas terminée et aucune séquence n'est définie. Plusieurs responsables commencent déjà à estimer les durées « pour gagner du temps ». Que doit faire le chef de projet ?",
      en: 'A team is building an e-learning site. The WBS is approved, but the detailed activity list is not finished and no sequence is defined. Several leads are already estimating durations "to save time". What should the project manager do?',
    },
    options: [
      { fr: "Laisser faire : les estimations serviront de base pour définir les activités manquantes", en: 'Let them continue: the estimates will help define the missing activities' },
      { fr: "Terminer la définition des activités et leur séquencement avant de poursuivre les estimations", en: "Finish defining and sequencing the activities before continuing the estimates" },
      { fr: "Lancer l'analyse du chemin critique avec les estimations disponibles", en: 'Start critical path analysis with the estimates available' },
      { fr: "Établir tout de suite la référence de base de l'échéancier pour stabiliser rapidement la planification", en: "Immediately set the schedule baseline to quickly stabilize planning" },
    ],
    correct: 1,
    explanation: {
      fr: "Les processus d'échéancier s'enchaînent : définir les activités → séquencer → estimer les durées → élaborer l'échéancier. Estimer sur une liste incomplète produit des durées partielles, un chemin critique faux et une référence de base non fiable.",
      en: 'Schedule processes follow a logical order: define activities → sequence → estimate durations → develop the schedule. Estimating on an incomplete list gives partial durations, a wrong critical path and an unreliable baseline.',
    },
  },
  {
    id: 'xd02',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Dans un projet d'intégration, plusieurs activités dépendent des spécifications d'un partenaire, qui ne seront disponibles que dans trois mois. Le chef de projet doit pourtant finaliser un échéancier approuvable. Quelle est la meilleure approche ?",
      en: 'On an integration project, several activities depend on a partner’s specifications, which will not be available for three months. The project manager must still produce a schedule that can be approved. What is the best approach?',
    },
    options: [
      { fr: "Suspendre toute la planification jusqu'à la réception des spécifications du partenaire", en: "Suspend all planning until the partner’s specifications are received" },
      { fr: "Estimer les activités concernées avec les durées les plus pessimistes possibles", en: "Estimate the affected activities with the most pessimistic durations possible" },
      { fr: "Retirer ces activités de l'échéancier jusqu'à leur clarification complète", en: "Remove those activities from the schedule until fully clarified" },
      { fr: "Détailler le proche et connu, planifier le lointain en macro et le détailler plus tard", en: "Detail the near and known, plan the distant at a high level and detail it later" },
    ],
    correct: 3,
    explanation: {
      fr: "La planification par vagues successives (rolling wave) détaille ce qui est connu à court terme et garde le reste en macro-lots, à raffiner quand l'information arrive. Attendre bloque le projet ; tout estimer au pire gonfle artificiellement ; retirer des activités rend l'échéancier incomplet.",
      en: 'Rolling-wave planning details what is known in the near term and keeps the rest at a higher level, refining it as information arrives. Waiting stalls the project; pessimistic estimates inflate it artificially; removing activities leaves the schedule incomplete.',
    },
  },
  {
    id: 'xd03',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Lors de la construction d'un entrepôt frigorifique, la mise en service d'un équipement ne peut avoir lieu qu'après l'obtention d'un permis délivré par une autorité locale, sur laquelle l'équipe n'a aucun contrôle. Comment cette dépendance se qualifie-t-elle ?",
      en: 'On a cold-storage warehouse build, commissioning a piece of equipment can only occur after a permit is issued by a local authority the team does not control. How is this dependency classified?',
    },
    options: [
      { fr: 'Dépendance externe', en: 'External dependency' },
      { fr: 'Dépendance discrétionnaire', en: 'Discretionary dependency' },
      { fr: 'Dépendance interne facultative', en: 'Optional internal dependency' },
      { fr: 'Contrainte de ressources', en: 'Resource constraint' },
    ],
    correct: 0,
    explanation: {
      fr: "Une dépendance externe relie une activité du projet à une activité ou un événement hors du projet (autorité, fournisseur, autre projet). Elle échappe au contrôle de l'équipe : à surveiller activement comme risque. Une dépendance obligatoire est inhérente à la nature du travail ; discrétionnaire = choix de l'équipe.",
      en: 'An external dependency links a project activity to something outside the project (authority, supplier, other project). It is beyond the team’s control and should be watched as a risk. Mandatory dependencies are inherent to the work; discretionary ones are the team’s choice.',
    },
  },
  {
    id: 'xd04',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Sur un chantier, les plans d'exécution peuvent commencer dès que le relevé topographique a démarré depuis deux jours, sans attendre qu'il soit terminé. Quelle représentation correspond le mieux ?",
      en: 'On a construction project, working drawings can begin once the land survey has been under way for two days, without waiting for it to finish. Which representation fits best?',
    },
    options: [
      { fr: 'Fin à début (FS) sans décalage', en: 'Finish-to-start (FS) with no offset' },
      { fr: 'Début à début (SS) avec un décalage (lag) de 2 jours', en: 'Start-to-start (SS) with a 2-day lag' },
      { fr: "Fin à fin (FF) avec une avance (lead) de 2 jours sur le relevé topographique", en: "Finish-to-finish (FF) with a 2-day lead on the land survey" },
      { fr: 'Début à fin (SF) avec un décalage de 2 jours', en: 'Start-to-finish (SF) with a 2-day lag' },
    ],
    correct: 1,
    explanation: {
      fr: "Le successeur démarre quand le prédécesseur a DÉMARRÉ (SS), avec un délai (lag) de 2 jours. FS exigerait la fin du relevé ; FF et SF relient des fins, ce qui ne correspond pas à l'énoncé.",
      en: 'The successor starts once the predecessor has STARTED (SS), plus a 2-day delay (lag). FS would require the survey to finish; FF and SF relate finishes, which does not match.',
    },
  },
  {
    id: 'xd05',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Sur un chantier, les murs ne peuvent être montés qu'après la prise complète du béton des fondations. De quel type de dépendance s'agit-il ?",
      en: 'On a construction site, walls can only be raised after the foundation concrete has fully cured. What type of dependency is this?',
    },
    options: [
      { fr: 'Discrétionnaire (logique préférentielle)', en: 'Discretionary (preferred logic)' },
      { fr: 'Externe', en: 'External' },
      { fr: 'Obligatoire (logique impérative)', en: 'Mandatory (hard logic)' },
      { fr: 'Facultative', en: 'Optional' },
    ],
    correct: 2,
    explanation: {
      fr: "Une dépendance obligatoire est imposée par la nature du travail (contrainte physique, contractuelle ou légale) : on ne peut pas monter les murs avant que les fondations soient prises. Elle ne peut pas être contournée par du fast tracking.",
      en: 'A mandatory dependency is imposed by the nature of the work (physical, contractual or legal): walls cannot go up before the foundations cure. It cannot be bypassed through fast tracking.',
    },
  },
  {
    id: 'xd06',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Une équipe logicielle décide de toujours développer l'interface avant l'API « parce que c'est son habitude », alors qu'aucune contrainte technique ne l'impose. Le sponsor demande de raccourcir l'échéancier. Que peut en conclure le chef de projet ?",
      en: 'A software team always builds the UI before the API "because that is their habit", although no technical constraint requires it. The sponsor asks to shorten the schedule. What can the project manager conclude?',
    },
    options: [
      { fr: "C'est une dépendance obligatoire qu'il faut impérativement respecter dans le réseau", en: "It is a mandatory dependency that must be respected in the network" },
      { fr: "C'est une dépendance externe qui nécessite l'accord préalable d'un tiers", en: "It is an external dependency that requires a third party’s prior consent" },
      { fr: "C'est une dépendance discrétionnaire : on peut la revoir (parallélisation) en mesurant les risques", en: "It is a discretionary dependency: it can be revisited (parallelizing) after weighing the risks" },
      { fr: "C'est une contrainte de ressources, donc il n'est pas possible de rien changer", en: "It is a resource constraint, so nothing can be changed" },
    ],
    correct: 2,
    explanation: {
      fr: "Une logique préférentielle (discrétionnaire) est un choix de l'équipe, pas une contrainte. C'est justement là qu'on peut agir pour comprimer l'échéancier (chevauchement/fast tracking), en mesurant le risque de reprise de travail.",
      en: 'Preferred (discretionary) logic is a team choice, not a constraint. That is exactly where you can act to compress the schedule (overlap/fast tracking), weighing the rework risk.',
    },
  },
  {
    id: 'xd07',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "La rédaction de la documentation utilisateur peut démarrer dès que le développement est en cours, mais elle ne peut pas se terminer avant la fin des tests. Quelle relation logique exprime cette contrainte de fin ?",
      en: 'User documentation can start while development is under way, but it cannot be completed before testing finishes. Which logical relationship expresses this finishing constraint?',
    },
    options: [
      { fr: 'Fin à début (FS)', en: 'Finish-to-start (FS)' },
      { fr: 'Début à début (SS)', en: 'Start-to-start (SS)' },
      { fr: 'Fin à fin (FF)', en: 'Finish-to-finish (FF)' },
      { fr: 'Début à fin (SF)', en: 'Start-to-finish (SF)' },
    ],
    correct: 2,
    explanation: {
      fr: "Fin à fin (FF) : le successeur (documentation) ne peut pas se terminer avant que le prédécesseur (tests) soit terminé, tout en pouvant commencer plus tôt. FS bloquerait aussi le début ; SS ne contraint que les débuts.",
      en: 'Finish-to-finish (FF): the successor (documentation) cannot finish before the predecessor (testing) finishes, while it may start earlier. FS would also block the start; SS only constrains starts.',
    },
  },
  {
    id: 'xd08',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Lors d'une migration de serveurs, l'ancien système ne peut être arrêté qu'une fois le nouveau système démarré (aucune interruption de service n'est tolérée). Quelle relation logique modélise cette contrainte ?",
      en: 'During a server migration, the old system can only be shut down once the new system has started (no service interruption is tolerated). Which logical relationship models this constraint?',
    },
    options: [
      { fr: 'Début à fin (SF) : la fin de l\'ancien dépend du démarrage du nouveau', en: 'Start-to-finish (SF): the old system’s finish depends on the new one’s start' },
      { fr: "Fin à début (FS) : le nouveau système démarre quand l'ancien est complètement arrêté", en: "Finish-to-start (FS): the new system starts when the old one is fully stopped" },
      { fr: 'Début à début (SS) : les deux démarrent ensemble', en: 'Start-to-start (SS): both start together' },
      { fr: 'Fin à fin (FF) : les deux se terminent ensemble', en: 'Finish-to-finish (FF): both finish together' },
    ],
    correct: 0,
    explanation: {
      fr: "Début à fin (SF) est la relation la plus rare : la fin du successeur (arrêt de l'ancien système) dépend du début du prédécesseur (démarrage du nouveau). Les trois autres ne reflètent pas cette logique de relève.",
      en: 'Start-to-finish (SF) is the rarest relationship: the successor’s finish (old system shutdown) depends on the predecessor’s start (new system startup). The others do not capture this handover logic.',
    },
  },
  {
    id: 'xd09',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Dans un chantier de rénovation, la peinture peut commencer deux jours avant la fin complète de l'enduit. Quelle technique d'échéancier représente cette situation ?",
      en: 'On a renovation job, painting may start two days before plastering is fully finished. Which scheduling technique represents this?',
    },
    options: [
      { fr: "Un décalage (lag) de 2 jours entre l'enduit et la peinture", en: "A 2-day lag between plastering and painting" },
      { fr: "Une avance (lead) de 2 jours en fin à début", en: "A 2-day lead on finish-to-start" },
      { fr: "Une marge libre de 2 jours sur l'activité d'enduit", en: "Two days of free float on the plastering activity" },
      { fr: "Un jalon intermédiaire placé deux jours avant la fin de l'enduit", en: "An intermediate milestone placed two days before plastering ends" },
    ],
    correct: 1,
    explanation: {
      fr: "Une avance (lead) permet au successeur de démarrer avant la fin du prédécesseur ; un décalage (lag) retarde le successeur. C'est souvent utilisé pour accélérer l'échéancier en acceptant un certain risque de reprise.",
      en: 'A lead lets the successor start before the predecessor finishes; a lag delays the successor. Leads are often used to speed up a schedule at the cost of some rework risk.',
    },
  },
  {
    id: 'xd10',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Un chef de projet doit donner une première durée pour une activité de migration de messagerie. Il dispose d'une activité très proche, réalisée l'an dernier avec des données fiables (9 jours). Peu de détails sont connus pour la nouvelle activité. Quelle technique est la plus adaptée ?",
      en: 'A project manager must give a first duration for a mailbox-migration activity. A very similar activity was done last year with reliable data (9 days). Little detail is known about the new one. Which technique fits best?',
    },
    options: [
      { fr: "L'estimation ascendante", en: 'Bottom-up estimating' },
      { fr: "L'estimation analogique", en: 'Analogous estimating' },
      { fr: "L'estimation à trois points", en: 'Three-point estimating' },
      { fr: "L'analyse de Monte-Carlo", en: 'Monte Carlo analysis' },
    ],
    correct: 1,
    explanation: {
      fr: "L'estimation analogique s'appuie sur un projet ou une activité comparable passé(e) : rapide et peu coûteuse, adaptée quand peu de détails sont connus, mais moins précise. L'ascendante exige un travail détaillé que l'on n'a pas encore.",
      en: 'Analogous estimating relies on a comparable past project or activity: quick and cheap, suited when little detail is known, though less precise. Bottom-up requires detail not yet available.',
    },
  },
  {
    id: 'xd11',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Les données historiques montrent qu'une équipe pose en moyenne 45 m² de revêtement de sol par jour. Le projet prévoit 900 m². Quelle technique et quelle durée en résultent ?",
      en: 'Historical data show a crew lays 45 m² of flooring per day on average. The project requires 900 m². Which technique and duration result?',
    },
    options: [
      { fr: 'Estimation analogique — 45 jours', en: 'Analogous estimating — 45 days' },
      { fr: 'Estimation à trois points — 20 jours', en: 'Three-point estimating — 20 days' },
      { fr: 'Estimation paramétrique — 20 jours', en: 'Parametric estimating — 20 days' },
      { fr: 'Estimation ascendante — 900 jours', en: 'Bottom-up estimating — 900 days' },
    ],
    correct: 2,
    explanation: {
      fr: "L'estimation paramétrique applique un taux statistique (m² par jour) à une quantité : 900 ÷ 45 = 20 jours. Elle est d'autant plus fiable que les données historiques sont fiables et le travail linéaire/évolutif.",
      en: 'Parametric estimating applies a statistical rate (m² per day) to a quantity: 900 ÷ 45 = 20 days. It is as reliable as the historical data and the scalability of the work.',
    },
  },
  {
    id: 'xd12',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Une activité a une durée optimiste de 6 jours, la plus probable de 9 jours et pessimiste de 18 jours. Quelle est l'estimation PERT (distribution bêta) ?",
      en: 'An activity has an optimistic duration of 6 days, a most likely duration of 9 days and a pessimistic duration of 18 days. What is the PERT (beta distribution) estimate?',
    },
    options: [
      { fr: '9 jours', en: '9 days' },
      { fr: '10 jours', en: '10 days' },
      { fr: '11 jours', en: '11 days' },
      { fr: '12 jours', en: '12 days' },
    ],
    correct: 1,
    explanation: {
      fr: "PERT = (O + 4M + P) / 6 = (6 + 36 + 18) / 6 = 10 jours (écart-type (P − O)/6 = 2). La moyenne triangulaire (O + M + P)/3 donnerait 11 jours : c'est le piège classique.",
      en: 'PERT = (O + 4M + P) / 6 = (6 + 36 + 18) / 6 = 10 days (standard deviation (P − O)/6 = 2). The triangular average (O + M + P)/3 would give 11 days — the classic trap.',
    },
  },
  {
    id: 'xd13',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Cinq experts donnent des durées très divergentes (4 à 16 jours) pour la même activité. L'architecte principal, très respecté, impose systématiquement son avis en réunion. Le chef de projet veut un consensus fiable en réduisant cette influence. Quelle technique choisir ?",
      en: 'Five experts give widely different durations (4 to 16 days) for the same activity. The lead architect, highly respected, systematically imposes their view in meetings. The project manager wants a reliable consensus while reducing that influence. Which technique should be used?',
    },
    options: [
      { fr: "La technique Delphi : tours d'estimation anonymes jusqu'à convergence", en: "The Delphi technique: anonymous estimation rounds until convergence" },
      { fr: "La moyenne simple des cinq estimations en réunion plénière", en: 'A simple average of the five estimates in a plenary meeting' },
      { fr: "L'estimation paramétrique sur la base d'un ratio quelconque", en: 'Parametric estimating based on an arbitrary ratio' },
      { fr: "L'estimation ascendante réalisée par l'architecte seul", en: 'Bottom-up estimating performed by the architect alone' },
    ],
    correct: 0,
    explanation: {
      fr: "Delphi est une méthode itérative et ANONYME : les experts révisent leurs estimations après avoir vu une synthèse, ce qui limite l'effet d'autorité et les biais de groupe. Une réunion plénière reproduit justement l'influence qu'on veut éviter.",
      en: 'Delphi is an iterative, ANONYMOUS method: experts revise estimates after seeing a summary, limiting authority effects and group bias. A plenary meeting reproduces precisely the influence to avoid.',
    },
  },
  {
    id: 'xd14',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Un client exige un échéancier contractuel très précis. Le WBS est complet jusqu'aux lots de travaux, les ressources et quantités sont connues. Quelle technique donnera en général l'estimation de durée la plus fiable (au prix d'un effort plus important) ?",
      en: 'A client requires a highly accurate contractual schedule. The WBS is complete down to work packages, and resources and quantities are known. Which technique will generally give the most reliable duration estimate (at higher effort)?',
    },
    options: [
      { fr: "L'estimation analogique", en: 'Analogous estimating' },
      { fr: "L'estimation ascendante", en: 'Bottom-up estimating' },
      { fr: "Le jugement d'expert seul", en: 'Expert judgment alone' },
      { fr: "L'estimation paramétrique à partir d'un ratio sectoriel", en: 'Parametric estimating from an industry ratio' },
    ],
    correct: 1,
    explanation: {
      fr: "L'estimation ascendante agrège des estimations détaillées de chaque composant : elle est généralement la plus précise, mais plus longue et coûteuse, et nécessite un périmètre bien décomposé (ici le WBS est complet).",
      en: 'Bottom-up estimating aggregates detailed estimates of each component: generally the most accurate, but slower and costlier, and it needs a well-decomposed scope (here the WBS is complete).',
    },
  },
  {
    id: 'xd15',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Une activité A a les dates suivantes : début au plus tôt = jour 5, fin au plus tôt = jour 12, début au plus tard = jour 9, fin au plus tard = jour 16. Elle prend finalement 6 jours de retard sur sa propre durée. Quel est l'effet sur la date de fin du projet (A étant sur son seul chemin) ?",
      en: 'Activity A has: early start = day 5, early finish = day 12, late start = day 9, late finish = day 16. It then overruns by 6 days. What is the effect on the project end date (A being on its own path)?',
    },
    options: [
      { fr: "Aucun effet : l'activité n'est pas critique", en: 'No effect: the activity is not critical' },
      { fr: "2 jours de retard (6 − 4 de marge)", en: "2-day delay (6 − 4 days of float)" },
      { fr: "Retard de 6 jours", en: '6-day delay' },
      { fr: "Retard de 4 jours", en: '4-day delay' },
    ],
    correct: 1,
    explanation: {
      fr: "Marge totale = LS − ES = 9 − 5 = 4 jours (ou LF − EF = 16 − 12). Les 4 premiers jours de retard sont absorbés par la marge ; au-delà, la fin du projet recule : 6 − 4 = 2 jours.",
      en: 'Total float = LS − ES = 9 − 5 = 4 days (or LF − EF = 16 − 12). The first 4 days of delay are absorbed by the float; beyond that the end date slips: 6 − 4 = 2 days.',
    },
  },
  {
    id: 'xd16',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Le sponsor demande de gagner 2 jours. Options de compression (par jour gagné) : activité A (critique) 3 000 € ; activité B (critique) 2 000 € ; activité C (critique) 5 000 € ; activité D (NON critique) 1 000 €. Quelle activité le chef de projet doit-il comprimer en premier (ajout de ressources) ?",
      en: 'The sponsor asks to save 2 days. Crashing options (cost per day saved): activity A (critical) €3,000; B (critical) €2,000; C (critical) €5,000; D (NOT critical) €1,000. Which activity should the project manager crash first (adding resources)?',
    },
    options: [
      { fr: 'A', en: 'A' },
      { fr: 'B', en: 'B' },
      { fr: 'C', en: 'C' },
      { fr: 'D', en: 'D' },
    ],
    correct: 1,
    explanation: {
      fr: "La compression ne raccourcit le projet que sur le chemin critique, et on choisit d'abord l'activité critique au plus faible coût par jour gagné : B (2 000 €/jour). D est la moins chère mais, non critique, elle ne réduit pas la durée du projet — c'est le piège.",
      en: 'Compression only shortens the project on the critical path, and you pick first the critical activity with the lowest cost per day saved: B (€2,000/day). D is cheapest but non-critical, so it does not reduce project duration — the trap.',
    },
  },
  {
    id: 'xd17',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Quelle est la principale contrepartie de la compression par chevauchement (fast tracking), par rapport à la compression par ajout de ressources (crashing) ?",
      en: 'What is the main trade-off of fast tracking compared with crashing?',
    },
    options: [
      { fr: "Elle augmente presque toujours les coûts de main-d'œuvre, puisqu'il faut plus de personnel", en: "It almost always increases labor costs, since more staff is needed" },
      { fr: "Elle augmente surtout le risque de reprise de travail, sans coût direct obligatoire", en: "It mainly raises rework risk, without necessarily adding direct cost" },
      { fr: "Elle ne fonctionne que sur les activités non critiques de l'échéancier", en: "It only works on the schedule’s non-critical activities" },
      { fr: "Elle supprime des activités du périmètre pour gagner du temps sur le projet", en: "It removes activities from scope to save time on the project" },
    ],
    correct: 1,
    explanation: {
      fr: "Fast tracking = faire en parallèle des activités normalement séquentielles : peu ou pas de coût direct, mais davantage de risque (reprise, communication). Crashing = ajouter des ressources : coût plus élevé, mais pas de chevauchement. Les deux ne valent que sur le chemin critique.",
      en: 'Fast tracking = performing normally sequential activities in parallel: little or no direct cost, but more risk (rework, coordination). Crashing = adding resources: higher cost, no overlap. Both only pay off on the critical path.',
    },
  },
  {
    id: 'xd18',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Un ingénieur est affecté à deux activités parallèles pendant deux semaines (surallocation). Ces activités ont chacune de la marge, et la date de fin du projet ne doit pas changer. Quelle technique de gestion des ressources convient le mieux ?",
      en: 'An engineer is assigned to two parallel activities for two weeks (over-allocation). Each activity has float, and the project end date must not change. Which resource-management technique fits best?',
    },
    options: [
      { fr: "Le nivellement des ressources, qui accepte de décaler la date de fin si besoin est", en: "Resource leveling, which accepts moving the end date if needed" },
      { fr: "Le lissage : ajuster les activités dans leur marge sans toucher à la date de fin", en: "Smoothing: adjust activities within their float without touching the end date" },
      { fr: "La compression par ajout de ressources (crashing)", en: 'Crashing' },
      { fr: "La suppression de l'une des deux activités", en: 'Removing one of the two activities' },
    ],
    correct: 1,
    explanation: {
      fr: "Le lissage (smoothing) utilise la marge des activités pour étaler la charge sans toucher au chemin critique ni à la date de fin. Le nivellement (leveling) résout les conflits de disponibilité, quitte à allonger l'échéancier et à modifier le chemin critique.",
      en: 'Smoothing uses activity float to spread the load without touching the critical path or end date. Leveling resolves availability conflicts, even if that lengthens the schedule and alters the critical path.',
    },
  },
  {
    id: 'xd19',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "À mi-parcours d'un projet, l'indice SPI est de 1,06. Pourtant, une activité du chemin critique a déjà cinq jours de retard ; l'avance globale provient de lots non critiques terminés plus tôt que prévu. Le sponsor dit : « le SPI est supérieur à 1, tout va bien ». Quelle est la meilleure réponse ?",
      en: 'Midway through a project, SPI is 1.06. Yet a critical-path activity is already five days late; the overall lead comes from non-critical packages finished early. The sponsor says "SPI is above 1, all is well". What is the best response?',
    },
    options: [
      { fr: "Confirmer : un SPI supérieur à 1 indique que le projet tiendra sa date de fin", en: "Confirm: an SPI above 1 indicates the project will meet its end date", note: { fr: "Le SPI agrège le travail réalisé : un retard critique peut être masqué par des gains non critiques.", en: "SPI aggregates work done: a critical delay can be masked by non-critical gains." } },
      { fr: "Expliquer que le SPI ignore le chemin critique et analyser l'échéancier pour mesurer l'impact", en: "Explain that SPI ignores the critical path and analyze the schedule to measure the impact" },
      { fr: "Rebaseliner immédiatement l'échéancier pour intégrer l'avance globale constatée", en: "Immediately rebaseline the schedule to include the overall lead observed", note: { fr: "Rebaseliner pour intégrer une avance globale masque le retard critique et fausse la mesure.", en: "Rebaselining to include an overall lead hides the critical delay and distorts measurement." } },
      { fr: "Ajouter des ressources sur tous les lots non critiques afin d'accroître l'avance", en: "Add resources to all non-critical packages to widen the lead", note: { fr: "Accélérer des lots non critiques ne change pas la date de fin, déterminée par le chemin critique.", en: "Speeding up non-critical packages does not change the end date, set by the critical path." } },
    ],
    correct: 1,
    explanation: {
      fr: "Le SPI (EV/PV) agrège la valeur du travail réalisé, sans distinguer le chemin critique : des gains sur des lots non critiques peuvent masquer un retard critique, seul déterminant de la date de fin. Il faut compléter par l'analyse du réseau (chemin critique, marges).",
      en: 'SPI (EV/PV) aggregates the value of work done without distinguishing the critical path: gains on non-critical packages can mask a critical delay, which alone drives the end date. Complement it with network analysis (critical path, float).',
    },
  },
  {
    id: 'xd20',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Un fournisseur annonce un retard de deux jours sur une activité qui possède un seul jour de marge totale et dont un autre chemin est déjà très proche du chemin critique. Le chef de projet doit d'abord :",
      en: 'A supplier announces a two-day delay on an activity that has only one day of total float, and another path is already very close to critical. The project manager should first:',
    },
    options: [
      { fr: "Considérer le retard comme absorbé puisque l'activité n'est pas sur le chemin critique du projet", en: "Treat the delay as absorbed since the activity is not on the project’s critical path", note: { fr: "Avec 1 jour de marge et 2 jours de retard, l'activité consomme sa marge et devient critique.", en: "With 1 day of float and a 2-day delay, the activity uses up its float and becomes critical." } },
      { fr: "Ajouter deux jours à la fin du projet dans le rapport officiel", en: 'Add two days to the project end date in the official report', note: { fr: "On ne reporte pas une date avant d'avoir recalculé le réseau pour connaître l'effet réel.", en: "You do not report a date before recalculating the network to know the real effect." } },
      { fr: "Recalculer l'échéancier pour voir si le chemin critique change et l'effet sur la date de fin", en: "Recalculate the schedule to see whether the critical path changes and the effect on the end date" },
      { fr: "Remplacer immédiatement le fournisseur", en: 'Replace the supplier immediately', note: { fr: "Remplacer le fournisseur est une réponse possible, mais seulement après avoir mesuré l'impact.", en: "Replacing the supplier is a possible response, but only after measuring the impact." } },
    ],
    correct: 2,
    explanation: {
      fr: "Avec 1 jour de marge et 2 jours de retard, l'activité consomme sa marge et devient critique, voire prolonge le projet d'un jour ; un chemin quasi critique peut aussi basculer. Il faut recalculer le réseau avant de choisir une réponse (actions, risques, remplacement).",
      en: 'With 1 day of float and a 2-day delay, the activity uses up its float and becomes critical, possibly extending the project by a day; a near-critical path may also take over. Recalculate the network before choosing a response (actions, risks, replacement).',
    },
  },
  {
    id: 'xd21',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-03',
    question: {
      fr: "Après trois semaines de retard, un chef de projet voudrait « mettre à jour discrètement » la référence de base de l'échéancier pour que le projet apparaisse de nouveau à l'heure. Quelle est la bonne démarche ?",
      en: 'After a three-week slip, a project manager would like to "quietly update" the schedule baseline so the project looks on time again. What is the right approach?',
    },
    options: [
      { fr: "Mettre à jour la référence de base discrètement : un échéancier à jour est plus fiable", en: "Quietly update the baseline: an up-to-date schedule is more reliable", note: { fr: "Modifier discrètement la baseline masque l'écart et détruit la capacité de mesurer la performance.", en: "Quietly changing the baseline hides the variance and destroys the ability to measure performance." } },
      { fr: "Analyser les causes et options, puis passer par une demande de changement approuvée si la baseline doit changer", en: "Analyze causes and options, then use an approved change request if the baseline must change" },
      { fr: "Ajouter trois semaines de réserve de gestion dans l'échéancier sans en parler", en: "Add three weeks of management reserve to the schedule without telling anyone", note: { fr: "La réserve de gestion n'est pas un mécanisme d'ajustement de l'échéancier et exige une autorisation.", en: "Management reserve is not a schedule-adjustment mechanism and requires authorization." } },
      { fr: "Ne rien faire tant que le sponsor ne pose pas explicitement la question du retard", en: "Do nothing until the sponsor explicitly asks about the delay", note: { fr: "Attendre qu'on pose la question est de la passivité : l'écart doit être analysé et communiqué.", en: "Waiting to be asked is passivity: the variance must be analyzed and communicated." } },
    ],
    correct: 1,
    explanation: {
      fr: "La référence de base ne se modifie que par la maîtrise intégrée des changements. On analyse d'abord l'écart (causes, options, effets) ; si un rebaselining se justifie, il est soumis et approuvé — jamais pour masquer un écart, sinon on perd la capacité de mesurer la performance.",
      en: 'The baseline only changes through integrated change control. Analyze the variance first (causes, options, effects); if a rebaseline is warranted, submit and obtain approval — never to hide a variance, or performance can no longer be measured.',
    },
  },
  {
    id: 'xd22',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Le comité de direction demande : « quelle est la probabilité de livrer avant le 15 décembre ? ». Les durées de l'échéancier sont incertaines et plusieurs chemins sont proches. Quelle technique répond le mieux à cette question ?",
      en: 'The executive board asks, "what is the probability of delivering before December 15?" Schedule durations are uncertain and several paths are close. Which technique best answers this?',
    },
    options: [
      { fr: "La simulation de Monte-Carlo appliquée à l'échéancier", en: 'Monte Carlo simulation applied to the schedule' },
      { fr: "L'estimation analogique de la durée totale", en: 'Analogous estimating of total duration' },
      { fr: "Le calcul du chemin critique en valeurs déterministes", en: 'Critical path calculation with deterministic values' },
      { fr: "L'analyse de la valeur acquise (EVM)", en: 'Earned value analysis (EVM)' },
    ],
    correct: 0,
    explanation: {
      fr: "La simulation de Monte-Carlo exécute l'échéancier des milliers de fois avec des durées aléatoires issues de distributions : elle fournit une distribution de probabilités des dates de fin (ex. 70 % de chances avant le 15 décembre). Le CPM déterministe donne une seule date.",
      en: 'Monte Carlo simulation runs the schedule thousands of times with random durations drawn from distributions: it yields a probability distribution of end dates (e.g., 70% chance before December 15). Deterministic CPM gives one date.',
    },
  },
  {
    id: 'xd23',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Selon la méthode de la chaîne critique (critical chain), quel est le rôle d'un tampon d'alimentation (feeding buffer) ?",
      en: 'According to the critical chain method, what is the role of a feeding buffer?',
    },
    options: [
      { fr: "Protéger la date de fin du projet en cas de dépassement de la durée de la chaîne critique", en: "Protect the project end date in case the critical chain duration overruns" },
      { fr: "Protéger la chaîne critique des retards des chemins non critiques qui l'alimentent", en: "Protect the critical chain from delays of the non-critical paths feeding it" },
      { fr: "Réserver du budget pour les risques inconnus", en: 'Set aside budget for unknown risks' },
      { fr: "Remplacer la marge totale sur chaque activité", en: 'Replace the total float on every activity' },
    ],
    correct: 1,
    explanation: {
      fr: "Le tampon d'alimentation est placé là où un chemin non critique rejoint la chaîne critique, pour que ses retards ne la perturbent pas. Le tampon de projet (en fin de chaîne critique) protège la date de fin. Les tampons agrègent les marges de sécurité au lieu de les disperser dans chaque tâche.",
      en: 'A feeding buffer sits where a non-critical path joins the critical chain so its delays do not disrupt it. The project buffer (at the end of the critical chain) protects the end date. Buffers aggregate safety margins instead of scattering them across tasks.',
    },
  },
  {
    id: 'xd24',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Le sponsor veut gagner dix jours. L'analyse a déjà été faite : la compression par ajout de ressources coûterait 18 000 € avec un risque faible ; le chevauchement des tests serait gratuit mais présente 60 % de probabilité de reprise coûteuse. Le budget approuvé n'inclut pas ces 18 000 €. Quelle est la meilleure suite ?",
      en: 'The sponsor wants to save ten days. The analysis is done: crashing would cost €18,000 with low risk; overlapping the tests would be free but carries a 60% probability of costly rework. The approved budget does not include the €18,000. What is the best next step?',
    },
    options: [
      { fr: "Appliquer le chevauchement : il ne coûte rien", en: 'Apply the overlap: it costs nothing', note: { fr: "Le chevauchement est gratuit en coût direct mais 60 % de risque de reprise coûteuse le rend peu attractif.", en: "Overlap is free in direct cost but a 60% rework probability makes it unattractive." } },
      { fr: "Appliquer la compression par ajout de ressources et puiser dans la réserve de gestion sans en informer personne", en: 'Apply crashing and draw on management reserve without telling anyone', note: { fr: "Puiser dans la réserve de gestion sans en informer personne contourne la gouvernance.", en: "Drawing on management reserve without telling anyone bypasses governance." } },
      { fr: "Refuser toute compression : elle dépasse le budget approuvé", en: 'Refuse any compression: it exceeds the approved budget', note: { fr: "Refuser toute compression sans présenter d'options ne répond pas à la demande du sponsor.", en: "Refusing all compression without presenting options does not answer the sponsor's request." } },
      { fr: "Présenter les options chiffrées au sponsor, recommander le crashing via une demande de changement (baseline des coûts modifiée)", en: "Present the quantified options to the sponsor, recommend crashing via a change request (cost baseline changes)" },
    ],
    correct: 3,
    explanation: {
      fr: "Les options sont déjà analysées : le rôle du chef de projet est de recommander (ici la moins risquée) et de faire approuver par la maîtrise des changements, car la référence des coûts évolue. L'utilisation de la réserve de gestion exige l'aval du sponsor/gouvernance. Un risque de 60 % de reprise rend le chevauchement peu attractif.",
      en: 'The options are already analyzed: the project manager’s job is to recommend (here the lower-risk one) and have it approved via change control, as the cost baseline changes. Using management reserve requires sponsor/governance approval. A 60% rework probability makes overlap unattractive.',
    },
  },
  {
    id: 'xd25',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Un projet d'importation dépend du dédouanement d'un équipement critique, attendu dans cinq semaines. L'administration vient d'annoncer un allongement des délais de traitement pour des dossiers similaires. L'échéancier actuel montre un SPI de 1,00 et aucun retard. Le sponsor juge qu'il n'y a rien à faire. Quelle est la meilleure action ?",
      en: 'An import project depends on customs clearance of critical equipment, expected in five weeks. The administration has just announced longer processing times for similar files. The current schedule shows an SPI of 1.00 and no delays. The sponsor sees nothing to do. What is the best action?',
    },
    options: [
      { fr: "Suivre la position du sponsor : aucun retard n'est constaté pour l'instant dans le projet", en: "Follow the sponsor’s position: no delay has been observed so far in the project", note: { fr: "Le SPI mesure le passé : une dépendance externe qui se dégrade est un risque futur.", en: "SPI measures the past: a deteriorating external dependency is a future risk." } },
      { fr: "Réévaluer l'exposition de la dépendance externe et simuler les scénarios d'impact", en: "Reassess the external dependency’s exposure and model the impact scenarios" },
      { fr: "Repousser immédiatement la date de fin d'un mois dans la référence de base de l'échéancier", en: "Immediately push the end date back one month in the schedule baseline", note: { fr: "Repousser la date sans quantifier l'exposition est disproportionné et non documenté.", en: "Pushing the date without quantifying exposure is disproportionate and undocumented." } },
      { fr: "Ajouter une réserve pour aléas à toutes les activités du projet par précaution", en: "Add a contingency reserve to every project activity as a precaution", note: { fr: "Une réserve sur toutes les activités n'est pas ciblée sur le risque réel de dédouanement.", en: "A reserve on every activity is not targeted at the real customs-clearance risk." } },
    ],
    correct: 1,
    explanation: {
      fr: "Le SPI mesure le passé ; une dépendance externe dont le délai se dégrade est un risque futur. On quantifie l'exposition (scénarios, probabilités, effet sur le chemin critique) puis on prépare des réponses (plan B, accélération de la demande, réserve ciblée). Repousser la date ou gonfler tout le projet est disproportionné et non documenté.",
      en: 'SPI measures the past; an external dependency whose lead time is deteriorating is a future risk. Quantify the exposure (scenarios, probabilities, effect on the critical path) then prepare responses (plan B, expediting, targeted reserve). Moving the date or padding everything is disproportionate and undocumented.',
    },
  },
  {
    id: 'xd26',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Toutes les activités du chemin critique sont terminées. Une activité non critique, mais obligatoire pour une exigence réglementaire de mise en service, a 5 jours de marge, alors que son fournisseur annonce 7 jours de retard. Le sponsor déclare : « le chemin critique est terminé, nous sommes protégés ». Quelle est la meilleure réponse ?",
      en: 'All critical-path activities are complete. A non-critical activity, mandatory for a regulatory go-live requirement, has 5 days of float, while its supplier announces a 7-day delay. The sponsor says, "the critical path is done, we are safe." What is the best response?',
    },
    options: [
      { fr: "Confirmer le sponsor : seul le chemin critique détermine la date de fin du projet", en: "Confirm the sponsor: only the critical path determines the project end date", note: { fr: "Une activité qui dépasse sa marge devient critique : le chemin critique n'est pas figé.", en: "An activity that exceeds its float becomes critical: the critical path is not fixed." } },
      { fr: "Recalculer : 7 jours de retard pour 5 de marge en font un nouveau chemin critique (+2 jours)", en: "Recalculate: 7 days late against 5 of float makes it a new critical path (+2 days)" },
      { fr: "Appliquer immédiatement un crashing sur l'ensemble du projet pour se protéger", en: "Immediately apply crashing across the whole project to protect itself", note: { fr: "Un crashing généralisé est coûteux et non ciblé sur l'activité réellement concernée.", en: "Blanket crashing is costly and not targeted at the activity actually concerned." } },
      { fr: "Consigner le risque au registre puis poursuivre l'exécution selon le plan actuel", en: "Log the risk in the register then continue execution per the current plan", note: { fr: "Consigner sans recalculer laisse le retard réel de 2 jours sur le lancement non traité.", en: "Logging without recalculating leaves the real 2-day launch delay unaddressed." } },
    ],
    correct: 1,
    explanation: {
      fr: "Le chemin critique n'est pas figé : quand une activité dépasse sa marge, elle devient critique. Ici 7 − 5 = 2 jours de dépassement, sur une activité obligatoire avant le lancement. Il faut recalculer, informer le sponsor de l'effet réel et décider des actions (accélérer le fournisseur, etc.).",
      en: 'The critical path is not fixed: when an activity exceeds its float, it becomes critical. Here 7 − 5 = 2 days over, on an activity required before launch. Recalculate, inform the sponsor of the real effect and decide actions (expedite the supplier, etc.).',
    },
  },
  {
    id: 'xd27',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Les indicateurs sont verts (SPI 0,97, aucun retard critique), mais deux experts travaillent à plus de 130 % de leur capacité depuis plusieurs mois pour tenir les dates, et une phase d'intégration complexe démarre dans quatre semaines. Le sponsor est satisfait. Quelle est la meilleure action ?",
      en: 'Indicators are green (SPI 0.97, no critical delay), but two experts have been working at over 130% of capacity for months to hold the dates, and a complex integration phase starts in four weeks. The sponsor is satisfied. What is the best action?',
    },
    options: [
      { fr: "Ne rien changer : les indicateurs sont proches de 1", en: 'Change nothing: the indicators are close to 1', note: { fr: "Des indicateurs proches de 1 peuvent reposer sur une surcharge non soutenable.", en: "Indicators close to 1 may rest on an unsustainable overload." } },
      { fr: "Évaluer la durabilité de cette performance et le risque de surcharge, puis proposer des options au sponsor", en: "Assess the sustainability of this performance and the overload risk, then propose options to the sponsor" },
      { fr: "Ajouter des ressources à toutes les activités critiques", en: 'Add resources to all critical activities', note: { fr: "Ajouter des ressources partout n'est pas ciblé sur les experts surchargés.", en: "Adding resources everywhere is not targeted at the overloaded experts." } },
      { fr: "Réduire immédiatement la charge des experts, quel qu'en soit l'effet sur l'échéancier", en: 'Immediately cut the experts’ load, whatever the effect on the schedule', note: { fr: "Supprimer la surcharge sans analyse peut compromettre l'échéancier de la phase d'intégration.", en: "Removing the overload without analysis may jeopardize the integration-phase schedule." } },
    ],
    correct: 1,
    explanation: {
      fr: "Des indicateurs corrects peuvent reposer sur une surcharge non soutenable : c'est un risque futur (qualité, rotation, retard à l'intégration). On le quantifie et on propose des options documentées au sponsor. Supprimer la surcharge sans analyse peut casser l'échéancier ; ajouter des ressources partout est non ciblé.",
      en: 'Healthy-looking indicators may rest on unsustainable overload — a future risk (quality, attrition, integration delay). Quantify it and propose documented options to the sponsor. Removing the overload without analysis may break the schedule; adding resources everywhere is untargeted.',
    },
  },
  {
    id: 'xd28',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Dans la planification de l'échéancier, l'équipe ajoute une durée supplémentaire de 10 jours à des activités pour couvrir des risques déjà identifiés. Comment cette durée est-elle traitée ?",
      en: 'In schedule planning, the team adds 10 extra days to activities to cover risks already identified. How is this extra duration treated?',
    },
    options: [
      { fr: "Une réserve pour aléas de l'échéancier, intégrée à la baseline et suivie à sa consommation", en: "A schedule contingency reserve, built into the baseline and tracked as it is used" },
      { fr: "C'est une réserve de gestion hors référence de base, utilisable sans autorisation", en: 'It is a management reserve outside the baseline, usable without approval' },
      { fr: "C'est une marge libre qui peut être consommée par n'importe quelle activité", en: 'It is free float that any activity may consume' },
      { fr: "C'est du gold plating à supprimer", en: 'It is gold plating to be removed' },
    ],
    correct: 0,
    explanation: {
      fr: "La réserve pour aléas (contingency) couvre des risques IDENTIFIÉS : elle est intégrée à l'échéancier/référence de base, liée aux risques, et sa consommation est documentée. La réserve de gestion, elle, couvre les inconnus non identifiés et nécessite une autorisation.",
      en: 'Contingency covers IDENTIFIED risks: it is built into the schedule/baseline, tied to risks, and its use is documented. Management reserve covers unidentified unknowns and requires authorization.',
    },
  },
]

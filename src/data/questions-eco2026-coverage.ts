import type { Question } from '../types'

/**
 * Coverage batch written after the ECO 2026 task list was imported: the
 * remap from the 2021 structure left some of the 26 tasks empty or thin
 * (Plan and manage resources, Manage stakeholder expectations, Continuous
 * improvement, Evaluate project status, Remove impediments and manage issues,
 * Develop a common vision, Ensure knowledge transfer, Manage project closure).
 * Contexts and wording are original; each question exercises one enabler of
 * its task as listed in the official ECO.
 *
 * Answer lengths are deliberately balanced: the correct option is not
 * systematically the longest (see scripts/check-answer-length.mjs).
 */
export const ECO2026_COVERAGE_QUESTIONS: Question[] = [
  // ───────────────────── process-04 · Plan and manage resources ─────────────────────
  {
    id: 'xz01',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "L'histogramme des ressources montre qu'un ingénieur réseau est affecté à 160 % de sa capacité pendant trois semaines, alors qu'aucune autre personne ne possède cette compétence. Que doit faire le chef de projet ?",
      en: 'The resource histogram shows a network engineer assigned at 160% of capacity for three weeks, while nobody else has that skill. What should the project manager do?',
    },
    options: [
      { fr: "Laisser l'ingénieur absorber la surcharge : elle est temporaire", en: 'Let the engineer absorb the overload: it is temporary' },
      { fr: "Rééquilibrer la charge : décaler des tâches dans leur marge ou former un renfort", en: "Rebalance the load: shift tasks within their float or train backup" },
      { fr: "Retirer les tâches excédentaires du périmètre sans consulter le sponsor ni les parties prenantes", en: "Remove the excess tasks from scope without consulting the sponsor or stakeholders" },
      { fr: "Demander à l'ingénieur de travailler le week-end et en heures supplémentaires pour tenir le planning", en: "Ask the engineer to work weekends and overtime to keep the schedule" },
    ],
    correct: 1,
    explanation: {
      fr: "Une surallocation signale un risque (épuisement, goulot, qualité). On l'optimise : lissage dans les marges, renfort, négociation avec le responsable fonctionnel. Subir la surcharge ou la faire absorber en heures supplémentaires déplace le problème.",
      en: 'Over-allocation signals a risk (burnout, bottleneck, quality). Optimize it: smoothing within float, backup, negotiation with the functional manager. Absorbing it or covering it with overtime only moves the problem.',
    },
  },
  {
    id: 'xz02',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-04',
    question: {
      fr: "Un expert clé a été promis à 50 % sur votre projet, mais son responsable fonctionnel le réaffecte à 20 % sans prévenir. L'activité critique dont il est responsable démarre dans deux semaines. Quelle est la meilleure approche ?",
      en: 'A key expert was promised at 50% to your project, but their functional manager quietly cuts them to 20%. The critical activity they own starts in two weeks. What is the best approach?',
    },
    options: [
      { fr: "Accepter la décision : le responsable fonctionnel a l'autorité sur son personnel et décide de son temps", en: "Accept the decision: the functional manager has authority over their staff and decides on their time" },
      { fr: "Escalader tout de suite au sponsor en dénonçant le non-respect de l'engagement", en: 'Escalate to the sponsor right away, denouncing the broken commitment' },
      { fr: "Chiffrer l'impact sur le chemin critique et négocier avec le responsable des options acceptables", en: "Quantify the critical-path impact and negotiate acceptable options with the manager" },
      { fr: "Recruter un prestataire externe pour remplacer l'expert, sans en discuter avec le responsable ni le sponsor", en: "Hire an external contractor to replace the expert, without discussing it with the manager or sponsor" },
    ],
    correct: 2,
    explanation: {
      fr: "En organisation matricielle, l'accès aux ressources se négocie. On chiffre l'effet sur le chemin critique, puis on cherche des options avec le responsable (créneaux, partage, renfort). Escalader d'emblée ou contourner abîme la relation ; subir met le projet en danger.",
      en: 'In a matrix organization, access to resources is negotiated. Quantify the effect on the critical path, then look for options with the manager (slots, sharing, backup). Escalating at once or bypassing damages the relationship; accepting endangers the project.',
    },
  },
  {
    id: 'xz03',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Le chef de projet doit lister, par catégorie (développeurs, testeurs, équipements, licences), les types de ressources nécessaires, sans encore nommer de personnes. Quel outil est adapté ?",
      en: 'The project manager must list, by category (developers, testers, equipment, licenses), the types of resources needed, without naming people yet. Which tool fits?',
    },
    options: [
      { fr: "La structure de découpage des ressources (RBS)", en: "The resource breakdown structure (RBS)" },
      { fr: "La structure de découpage du projet (WBS), qui décompose le travail à réaliser", en: "The work breakdown structure (WBS), which decomposes the work to be done" },
      { fr: "Le diagramme de Gantt, qui présente les activités dans le temps", en: "The Gantt chart, which shows activities over time" },
      { fr: "La matrice de traçabilité des exigences", en: 'The requirements traceability matrix' },
    ],
    correct: 0,
    explanation: {
      fr: "La RBS est une décomposition hiérarchique des ressources par catégorie et type. La WBS décompose le travail ; le Gantt représente le calendrier ; la matrice de traçabilité relie des exigences.",
      en: 'The RBS is a hierarchical breakdown of resources by category and type. The WBS breaks down work; the Gantt chart shows the schedule; the traceability matrix links requirements.',
    },
  },
  {
    id: 'xz04',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-04',
    question: {
      fr: "Une équipe agile de 7 personnes planifie son sprint de deux semaines. Deux membres seront absents trois jours chacun et un jour férié tombe pendant le sprint. L'équipe veut s'engager sur la même charge que le sprint précédent. Que doit faire le Scrum Master ?",
      en: 'A seven-person agile team plans its two-week sprint. Two members will be absent three days each and a public holiday falls in the sprint. The team wants to commit to the same load as the previous sprint. What should the Scrum Master do?',
    },
    options: [
      { fr: "Valider l'engagement identique : la vélocité reste la meilleure référence", en: 'Approve the identical commitment: velocity remains the best reference' },
      { fr: "Ajuster l'engagement à la capacité réelle disponible, en s'appuyant sur la vélocité", en: 'Adjust the commitment to the real available capacity, using velocity as input' },
      { fr: "Demander aux membres présents de compenser les absences par des heures en plus", en: 'Ask present members to make up for absences with extra hours' },
      { fr: "Reporter le démarrage du sprint jusqu'au retour de toute l'équipe", en: 'Postpone the sprint start until the whole team is back' },
    ],
    correct: 1,
    explanation: {
      fr: "La vélocité suppose une capacité comparable. Quand la disponibilité change (absences, jours fériés), on recalcule la capacité et on s'engage en conséquence plutôt que de forcer le même volume ou de surcharger l'équipe.",
      en: 'Velocity assumes comparable capacity. When availability changes (absences, holidays), recompute capacity and commit accordingly rather than forcing the same volume or overloading the team.',
    },
  },
  {
    id: 'xz05',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Un équipement de test spécialisé doit être loué pour une activité d'avril, mais le loueur exige 10 semaines de préavis. L'activité est sur le chemin critique. Quand le chef de projet aurait-il dû agir ?",
      en: 'Specialized test equipment must be rented for an April activity, but the lessor requires 10 weeks’ notice. The activity is on the critical path. When should the project manager have acted?',
    },
    options: [
      { fr: "À l'approche de l'activité, quand le besoin d'équipement devient certain pour tous", en: "Close to the activity, when the equipment need becomes certain for everyone" },
      { fr: "Pendant l'exécution de l'activité précédente, pour gagner un peu de temps sur la location", en: "During the preceding activity, to save a little time on the rental" },
      { fr: "À la planification des ressources, en intégrant les délais d'acquisition", en: "At resource planning, building in the acquisition lead times" },
      { fr: "Après avoir confirmé le budget du trimestre suivant et obtenu l'accord de la direction", en: "After confirming next quarter’s budget and obtaining management’s agreement" },
    ],
    correct: 2,
    explanation: {
      fr: "Les ressources physiques ont des délais d'acquisition qui doivent figurer dans la planification des ressources et l'échéancier. Les découvrir tard sur un chemin critique retarde directement le projet.",
      en: 'Physical resources have acquisition lead times that belong in resource planning and the schedule. Discovering them late on a critical path directly delays the project.',
    },
  },
  {
    id: 'xz06',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "À mi-projet, deux spécialistes n'ont presque plus de travail pendant un mois, alors qu'ils coûtent cher et seront nécessaires plus tard. Quelle est la meilleure action ?",
      en: 'Midway through a project, two specialists will have almost no work for a month, while costing a lot and being needed again later. What is the best action?',
    },
    options: [
      { fr: "Les garder inactifs pour être certain de leur disponibilité future sur le projet", en: "Keep them idle to be certain of their future availability on the project" },
      { fr: "Les libérer définitivement pour réduire les coûts du projet, quitte à les rappeler", en: "Release them permanently to cut project costs, even if they must be called back" },
      { fr: "Les affecter à du travail utile ou les prêter, avec un retour planifié", en: "Assign them useful work or lend them, with a planned return" },
      { fr: "Leur demander de prendre leurs congés pendant cette période creuse", en: "Ask them to take their leave during this lull" },
    ],
    correct: 2,
    explanation: {
      fr: "Optimiser les ressources, c'est aussi utiliser les creux : affecter à du travail utile ou prêter temporairement avec un retour planifié. Laisser inactif coûte ; libérer définitivement fait perdre l'expertise.",
      en: 'Optimizing resources also means using lulls: assign useful work or lend temporarily with a planned return. Idle time costs money; permanent release loses the expertise.',
    },
  },
  {
    id: 'xz07',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-04',
    question: {
      fr: "Dans l'espoir de tenir un jalon, le chef de projet affecte tous les testeurs seniors à une nouvelle fonctionnalité. Deux semaines plus tard, les tests de régression ne sont plus assurés. Quelle pratique de gestion des ressources a manqué ?",
      en: 'Hoping to hit a milestone, the project manager assigns all senior testers to a new feature. Two weeks later, regression testing is no longer covered. Which resource-management practice was missing?',
    },
    options: [
      { fr: "Une vue consolidée des besoins et de la disponibilité avant d'affecter", en: "A consolidated view of needs and availability before assigning" },
      { fr: "Un budget de formation supplémentaire pour les testeurs juniors de l'équipe", en: "An additional training budget for the team’s junior testers" },
      { fr: "Une réunion d'équipe quotidienne plus longue pour mieux se coordonner", en: "A longer daily team meeting to coordinate better" },
      { fr: "Un registre des risques plus détaillé sur le jalon concerné", en: "A more detailed risk register for the milestone concerned" },
    ],
    correct: 0,
    explanation: {
      fr: "Affecter sans vue d'ensemble des besoins et de la disponibilité crée des trous ailleurs. La gestion des ressources consiste à arbitrer sur l'ensemble du portefeuille d'activités, pas à optimiser un seul jalon.",
      en: 'Assigning without an overall view of needs and availability creates gaps elsewhere. Resource management means trading off across all activities, not optimizing a single milestone.',
    },
  },
  {
    id: 'xz08',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Une équipe projet distribuée manque de clarté sur qui est responsable de quoi lors des livraisons. Quel livrable de planification des ressources aide le plus à clarifier cela ?",
      en: 'A distributed project team lacks clarity on who is responsible for what at delivery time. Which resource-planning deliverable helps most to clarify this?',
    },
    options: [
      { fr: "Une matrice RACI alignée sur les livrables", en: "A RACI matrix aligned with deliverables" },
      { fr: "Un plan de continuité d'activité de l'ensemble de l'organisation", en: "The organization’s overall business continuity plan" },
      { fr: "Un rapport mensuel des coûts réels consommés par chaque ressource", en: "A monthly report of actual costs consumed by each resource" },
      { fr: "Un diagramme d'Ishikawa des causes de retard du projet", en: "An Ishikawa diagram of the project’s delay causes" },
    ],
    correct: 0,
    explanation: {
      fr: "La matrice RACI relie chaque livrable aux rôles responsable, approbateur, consulté et informé. Les autres outils ne répondent pas à la question « qui fait quoi ».",
      en: 'The RACI matrix links each deliverable to responsible, accountable, consulted and informed roles. The other tools do not answer “who does what”.',
    },
  },

  // ───────────────── people-06 · Manage stakeholder expectations ─────────────────
  {
    id: 'xz09',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Le baromètre de satisfaction trimestriel des utilisateurs passe de 82 % à 61 % alors que le projet respecte son planning et son budget. Que doit faire le chef de projet ?",
      en: 'The quarterly user satisfaction barometer falls from 82% to 61% while the project meets its schedule and budget. What should the project manager do?',
    },
    options: [
      { fr: "Considérer le résultat comme du bruit : les indicateurs du projet sont bons par ailleurs", en: "Treat the result as noise: the project’s indicators are good otherwise" },
      { fr: "Comprendre avec les utilisateurs ce qui a changé dans leurs attentes", en: "Find out with users what changed in their expectations" },
      { fr: "Envoyer plus de communications pour rappeler les bons résultats du projet aux utilisateurs", en: "Send more communications reminding users of the project’s good results" },
      { fr: "Demander au sponsor de relancer le sondage dans un mois", en: 'Ask the sponsor to rerun the survey in a month' },
    ],
    correct: 1,
    explanation: {
      fr: "Le respect des contraintes ne garantit pas la satisfaction : les attentes évoluent. On surveille la satisfaction et on réagit en comprenant l'écart. Communiquer davantage sans écouter, ou relancer un sondage, ne traite pas la cause.",
      en: 'Meeting constraints does not guarantee satisfaction: expectations evolve. Monitor satisfaction and react by understanding the gap. Communicating more without listening, or rerunning a survey, does not address the cause.',
    },
  },
  {
    id: 'xz10',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-06',
    question: {
      fr: "À la démonstration, un client déclare qu'il pensait recevoir une application mobile, alors que le contrat et le périmètre approuvé ne couvrent que la version web. Aucun document ne mentionne le mobile. Quelle est la meilleure réponse ?",
      en: 'At the demo, a client says they expected a mobile app, while the contract and approved scope cover only the web version. No document mentions mobile. What is the best response?',
    },
    options: [
      { fr: "Rappeler fermement que seul le web figure au contrat et dans le périmètre approuvé", en: "Firmly point out that only web appears in the contract and approved scope" },
      { fr: "Livrer une version mobile simplifiée sans changement formel, pour éviter tout conflit avec le client", en: "Deliver a simplified mobile version with no formal change, to avoid any conflict with the client" },
      { fr: "Reconnaître l'écart, clarifier le périmètre et traiter le mobile en demande de changement", en: "Acknowledge the gap, clarify scope and handle mobile as a change request" },
      { fr: "Escalader au sponsor pour qu'il tranche immédiatement entre le client et l'équipe", en: "Escalate to the sponsor to settle at once between the client and the team" },
    ],
    correct: 2,
    explanation: {
      fr: "L'écart vient d'une attente jamais alignée. On reconnaît l'attente, on clarifie le périmètre et on traite le mobile par la maîtrise des changements. Réciter le contrat braque ; livrer sans changement crée de l'extension de périmètre.",
      en: 'The gap comes from an expectation never aligned. Acknowledge it, clarify scope and handle mobile through change control. Reciting the contract antagonizes; delivering without a change creates scope creep.',
    },
  },
  {
    id: 'xz11',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Un projet de migration vers un nouveau système finance livre dans les délais, mais l'équipe des opérations, qui l'utilisera au quotidien, n'a jamais été consultée sur la facilité d'usage. Quelle attente aurait dû être identifiée ?",
      en: 'A migration to a new finance system delivers on time, but the operations team, who will use it daily, was never consulted on ease of use. Which expectation should have been identified?',
    },
    options: [
      { fr: "Celle des clients internes : le système doit s'intégrer à leur façon de travailler", en: "Internal customers’ expectation: the system must fit how they work" },
      { fr: "Celle du fournisseur : un contrat clair sur le périmètre et les délais de livraison", en: "The supplier’s expectation: a clear contract on scope and delivery times" },
      { fr: "Celle du comité de pilotage : un rapport mensuel standardisé et comparable d'un mois à l'autre", en: "The steering committee’s expectation: a standardized monthly report comparable month to month" },
      { fr: "Celle des auditeurs : des preuves de conformité complètes et archivées", en: "The auditors’ expectation: complete, archived compliance evidence" },
    ],
    correct: 0,
    explanation: {
      fr: "Les attentes des clients internes (ici les opérations) font partie des attentes à identifier et à suivre. Ne pas les consulter produit un livrable conforme mais peu adopté.",
      en: 'Internal customers’ expectations (here operations) are expectations to identify and monitor. Not consulting them yields a compliant deliverable that is little adopted.',
    },
  },
  {
    id: 'xz12',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-06',
    question: {
      fr: "Après chaque sprint, le client approuve les incréments mais exprime en privé des doutes de plus en plus nets sur la direction du produit. Le chef de projet l'apprend par un tiers. Que faire ?",
      en: 'After each sprint, the client approves the increments but privately voices increasingly clear doubts about the product direction. The project manager learns this from a third party. What to do?',
    },
    options: [
      { fr: "Ignorer cette information : seules les approbations officielles font foi dans un projet", en: "Ignore this information: only official approvals count in a project" },
      { fr: "Confronter le client en réunion plénière avec les propos qui ont été rapportés par ce tiers", en: "Confront the client in a plenary meeting with the remarks reported by that third party" },
      { fr: "Demander au product owner de figer la feuille de route", en: 'Ask the product owner to freeze the roadmap' },
      { fr: "Proposer un échange direct et ouvert pour explorer ses doutes et recalibrer la feuille de route", en: "Offer a direct, open conversation to explore their doubts and recalibrate the roadmap" },
    ],
    correct: 3,
    explanation: {
      fr: "L'approbation formelle peut masquer un écart d'attentes. On va chercher l'information à la source, dans un échange ouvert, plutôt que de l'ignorer ou d'exposer le client publiquement.",
      en: 'Formal approval can mask an expectations gap. Go to the source in an open conversation rather than ignoring it or exposing the client publicly.',
    },
  },
  {
    id: 'xz13',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Quelle pratique aide le mieux à maintenir l'alignement entre les résultats livrés et les attentes des clients tout au long du projet ?",
      en: 'Which practice best keeps delivered results aligned with customers’ expectations throughout the project?',
    },
    options: [
      { fr: "Un rapport final détaillé remis à la clôture du projet à tous les clients", en: "A detailed final report delivered at project closure to all customers" },
      { fr: "Des points de retour réguliers avec les clients pour vérifier leurs attentes", en: "Regular feedback points with customers to verify their expectations" },
      { fr: "Une signature unique du cahier des charges au démarrage, puis aucun changement", en: "A single sign-off of the specification at kickoff, then no change" },
      { fr: "Un tableau de bord interne visible seulement de l'équipe projet et du sponsor", en: "An internal dashboard visible only to the project team and sponsor" },
    ],
    correct: 1,
    explanation: {
      fr: "Les attentes évoluent : des retours réguliers permettent de les vérifier et d'ajuster avant l'écart. Un rapport final ou une signature unique arrivent trop tôt ou trop tard.",
      en: 'Expectations evolve: regular feedback lets you check them and adjust before a gap appears. A final report or a one-time sign-off comes too early or too late.',
    },
  },
  {
    id: 'xz14',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-06',
    question: {
      fr: "Un client externe et un client interne ont des attentes divergentes sur la même livraison : l'externe veut la date contractuelle, l'interne veut des fonctionnalités supplémentaires. Quelle est la première étape du chef de projet ?",
      en: 'An external customer and an internal customer have diverging expectations about the same delivery: the external wants the contractual date, the internal wants extra features. What is the project manager’s first step?',
    },
    options: [
      { fr: "Satisfaire d'abord le client externe, car il est lié au projet par un contrat ferme", en: "Satisfy the external customer first, as it is bound to the project by a firm contract" },
      { fr: "Satisfaire d'abord le client interne, car il pèse davantage dans l'organisation", en: "Satisfy the internal customer first, as it weighs more in the organization" },
      { fr: "Annoncer un compromis aux deux sans les avoir consultés", en: 'Announce a compromise to both without consulting them' },
      { fr: "Clarifier chaque attente, en mesurer l'impact et faciliter l'alignement", en: "Clarify each expectation, measure its impact and facilitate alignment" },
    ],
    correct: 3,
    explanation: {
      fr: "Avant de trancher, on clarifie les attentes réelles, leur impact sur les objectifs du projet, puis on facilite l'alignement. Privilégier d'office l'un des clients, ou décréter un compromis, repose sur des suppositions.",
      en: 'Before deciding, clarify the real expectations and their impact on project objectives, then facilitate alignment. Automatically favoring one customer, or decreeing a compromise, rests on assumptions.',
    },
  },
  {
    id: 'xz15',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Quel indicateur mesure le mieux la facilité avec laquelle les utilisateurs accomplissent une tâche avec la solution livrée, afin de détecter des frictions ?",
      en: 'Which indicator best measures how easily users accomplish a task with the delivered solution, in order to detect friction?',
    },
    options: [
      { fr: "Le nombre de réunions tenues avec les utilisateurs", en: 'The number of meetings held with users' },
      { fr: "Le pourcentage d'avancement du planning", en: 'Schedule percent complete' },
      { fr: "Le score d'effort client (CES)", en: 'The customer effort score (CES)' },
      { fr: "Le coût réel par livrable", en: 'Actual cost per deliverable' },
    ],
    correct: 2,
    explanation: {
      fr: "Le CES mesure l'effort perçu pour accomplir une action et révèle les frictions. Les autres indicateurs mesurent l'activité du projet, son avancement ou son coût, pas l'expérience des utilisateurs.",
      en: 'CES measures the perceived effort to accomplish an action and reveals friction. The other indicators measure project activity, progress or cost, not the user experience.',
    },
  },

  // ───────────────────── business-06 · Continuous improvement ─────────────────────
  {
    id: 'xz16',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "En démarrant un projet d'intégration, le chef de projet apprend que trois projets similaires ont rencontré le même problème de données de référence. Où chercher en premier pour éviter de refaire l'erreur ?",
      en: 'Starting an integration project, the project manager learns that three similar projects hit the same reference-data problem. Where should they look first to avoid repeating the mistake?',
    },
    options: [
      { fr: "Dans le registre des leçons apprises et les actifs de processus", en: "In the lessons-learned register and process assets" },
      { fr: "Dans le rapport financier annuel de l'organisation, section des investissements", en: "In the organization’s annual financial report, investments section" },
      { fr: "Dans le registre des parties prenantes d'un autre service de l'organisation", en: "In another department’s stakeholder register within the organization" },
      { fr: "Dans le contrat du fournisseur de l'outil d'intégration utilisé par les trois projets", en: "In the contract of the integration-tool vendor used by the three projects" },
    ],
    correct: 0,
    explanation: {
      fr: "Les leçons apprises et les actifs de processus (OPA) sont le réservoir d'expérience à consulter dès la planification. Les autres sources ne contiennent pas ce retour d'expérience.",
      en: 'Lessons learned and process assets (OPA) are the experience pool to consult from planning onward. The other sources do not hold this feedback.',
    },
  },
  {
    id: 'xz17',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-06',
    question: {
      fr: "Les rétrospectives de l'équipe produisent chaque fois les mêmes actions d'amélioration, qui ne sont jamais mises en œuvre. L'équipe s'en désintéresse. Que doit faire le chef de projet ?",
      en: 'The team’s retrospectives produce the same improvement actions every time, which are never implemented. The team is losing interest. What should the project manager do?',
    },
    options: [
      { fr: "Annuler les rétrospectives, qui ne servent manifestement à rien pour l'équipe", en: "Cancel the retrospectives, which clearly serve no purpose for the team" },
      { fr: "Rendre les actions visibles au backlog, avec un responsable et une échéance", en: "Make the actions visible in the backlog, with an owner and a deadline" },
      { fr: "Ajouter une deuxième rétrospective par sprint pour insister sur les mêmes actions", en: "Add a second retrospective per sprint to insist on the same actions" },
      { fr: "Remplacer le facilitateur actuel par un consultant externe plus expérimenté", en: "Replace the current facilitator with a more experienced external consultant" },
    ],
    correct: 1,
    explanation: {
      fr: "L'amélioration continue exige de transformer les constats en actions suivies. Sans responsable, échéance et visibilité, la rétrospective devient un rituel stérile. Plus de réunions ne change pas la mise en œuvre.",
      en: 'Continuous improvement requires turning findings into tracked actions. Without an owner, a deadline and visibility, the retrospective becomes a sterile ritual. More meetings does not change implementation.',
    },
  },
  {
    id: 'xz18',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "À la fin d'un projet, l'équipe a rédigé des leçons apprises, mais elles restent dans un dossier personnel. Quelle étape garantit qu'elles servent aux projets suivants ?",
      en: 'At the end of a project, the team wrote lessons learned, but they stay in a personal folder. Which step ensures they benefit later projects?',
    },
    options: [
      { fr: "Les envoyer une seule fois par courriel à tous les chefs de projet de l'organisation", en: "Email them once to all the organization’s project managers" },
      { fr: "Les imprimer et les remettre au sponsor", en: 'Print them and hand them to the sponsor' },
      { fr: "Les mettre à jour dans le référentiel de l'organisation (OPA), classées et accessibles", en: "Update them in the organization’s repository (OPA), categorized and accessible" },
      { fr: "Les présenter oralement en réunion de clôture, puis supprimer les notes", en: "Present them orally at the closing meeting, then delete the notes" },
    ],
    correct: 2,
    explanation: {
      fr: "L'amélioration continue passe par la mise à jour des actifs de processus organisationnels (OPA) dans un référentiel accessible. Un envoi ponctuel ou une présentation orale n'assurent pas la réutilisation.",
      en: 'Continuous improvement works by updating the organizational process assets (OPA) in an accessible repository. A one-off email or an oral presentation does not ensure reuse.',
    },
  },
  {
    id: 'xz19',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "Quel cycle d'amélioration en quatre étapes (planifier, faire, vérifier, agir) sert de base à l'amélioration continue d'un processus ?",
      en: 'Which four-step improvement cycle (plan, do, check, act) underpins continuous process improvement?',
    },
    options: [
      { fr: "Le cycle PDCA (Planifier-Faire-Vérifier-Agir)", en: "The PDCA cycle (Plan-Do-Check-Act)" },
      { fr: "Le cycle de vie du projet en cascade, avec ses phases successives", en: "The waterfall project life cycle, with its successive phases" },
      { fr: "Le modèle de Tuckman, qui décrit le développement d'une équipe", en: "The Tuckman model, which describes team development" },
      { fr: "La courbe en S des coûts cumulés sur la durée du projet", en: "The S-curve of cumulative costs over the project’s duration" },
    ],
    correct: 0,
    explanation: {
      fr: "Le PDCA (Deming) est le cycle itératif d'amélioration continue. Tuckman décrit le développement d'équipe ; la courbe en S, les coûts cumulés ; la cascade, un cycle de vie.",
      en: 'PDCA (Deming) is the iterative continuous-improvement cycle. Tuckman describes team development; the S-curve, cumulative costs; waterfall, a life cycle.',
    },
  },
  {
    id: 'xz20',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-06',
    question: {
      fr: "Un audit interne constate qu'un processus de revue de code est suivi à 60 % seulement, mais que les projets qui l'appliquent ont deux fois moins de défauts. Quelle est la meilleure suite ?",
      en: 'An internal audit finds a code review process is followed only 60% of the time, but projects that apply it have half the defects. What is the best next step?',
    },
    options: [
      { fr: "Sanctionner les équipes qui ne l'appliquent pas, pour faire respecter la règle", en: "Penalize the teams that do not apply it, to enforce the rule" },
      { fr: "Retirer le processus puisqu'il n'est pas suivi par une partie des équipes", en: "Remove the process since part of the teams do not follow it" },
      { fr: "Comprendre les freins, simplifier si besoin, puis l'inscrire dans les standards", en: "Understand the barriers, simplify if needed, then add it to the standards" },
      { fr: "Attendre le prochain audit pour voir si le taux d'application évolue de lui-même", en: "Wait for the next audit to see whether the adoption rate changes by itself" },
    ],
    correct: 2,
    explanation: {
      fr: "Les données montrent la valeur du processus : on cherche pourquoi il n'est pas suivi, on le simplifie si nécessaire et on le consolide dans les standards. Sanctionner, supprimer ou attendre ne génèrent pas d'amélioration.",
      en: 'The data show the process’s value: find why it is not followed, simplify it if needed and consolidate it in standards. Penalizing, removing or waiting generates no improvement.',
    },
  },
  {
    id: 'xz21',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "Quelle différence principale existe-t-il entre une rétrospective agile et une séance de leçons apprises de clôture ?",
      en: 'What is the main difference between an agile retrospective and a closing lessons-learned session?',
    },
    options: [
      { fr: "Il n'y en a aucune : ce sont simplement deux noms pour la même séance", en: "There is none: they are simply two names for the same session" },
      { fr: "La rétrospective ne concerne que les développeurs, pas le reste de l'équipe", en: "The retrospective concerns only developers, not the rest of the team" },
      { fr: "La leçon apprise ne sert qu'aux audits et aux contrôles de conformité", en: "Lessons learned serve only audits and compliance checks" },
      { fr: "La rétrospective améliore le travail en cours ; les leçons de clôture capitalisent", en: "The retrospective improves ongoing work; closing lessons capitalize" },
    ],
    correct: 3,
    explanation: {
      fr: "La rétrospective est régulière et améliore le travail en cours ; les leçons apprises de clôture capitalisent l'expérience pour d'autres projets. Les deux se complètent.",
      en: 'The retrospective is regular and improves current work; closing lessons capitalize experience for other projects. The two complement each other.',
    },
  },
  {
    id: 'xz22',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-06',
    question: {
      fr: "Après un incident de production, l'équipe corrige le bug mais ne modifie ni sa définition de « terminé » ni ses tests automatisés. Le même type d'incident survient deux mois plus tard. Quel principe d'amélioration continue a été négligé ?",
      en: 'After a production incident, the team fixes the bug but changes neither its definition of done nor its automated tests. The same type of incident occurs two months later. Which continuous-improvement principle was neglected?',
    },
    options: [
      { fr: "Corriger le symptôme sans mettre à jour le processus contre la récurrence", en: "Fixing the symptom without updating the process against recurrence" },
      { fr: "Réduire le nombre de livraisons par mois pour limiter les risques de production", en: "Reducing the number of releases per month to limit production risks" },
      { fr: "Multiplier les approbations manuelles avant chaque mise en production", en: "Multiplying manual approvals before each release" },
      { fr: "Augmenter la taille de l'équipe de maintenance chargée des incidents", en: "Increasing the size of the maintenance team handling incidents" },
    ],
    correct: 0,
    explanation: {
      fr: "L'amélioration continue consiste à agir sur la cause et à mettre à jour le processus (définition de terminé, tests) pour éviter la récurrence. Corriger le seul symptôme laisse la porte ouverte au même incident.",
      en: 'Continuous improvement means acting on the cause and updating the process (definition of done, tests) to prevent recurrence. Fixing only the symptom leaves the door open to the same incident.',
    },
  },

  // ───────────────────── process-09 · Evaluate project status ─────────────────────
  {
    id: 'xz23',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Un sponsor demande un tableau de bord de projet. Que doit faire le chef de projet avant de choisir les métriques ?",
      en: 'A sponsor asks for a project dashboard. What should the project manager do before choosing metrics?',
    },
    options: [
      { fr: "Reprendre le modèle de tableau de bord du dernier projet sans le remettre en cause", en: "Reuse the last project’s dashboard template without questioning it" },
      { fr: "Afficher toutes les données disponibles pour ne rien cacher au sponsor", en: "Display all available data so nothing is hidden from the sponsor" },
      { fr: "Comprendre les décisions du sponsor et choisir des métriques qui les éclairent", en: "Understand the sponsor’s decisions and pick metrics that inform them" },
      { fr: "Choisir des métriques faciles à calculer pour limiter le coût de suivi du projet", en: "Choose easy-to-compute metrics to limit the project’s tracking cost" },
    ],
    correct: 2,
    explanation: {
      fr: "Des métriques utiles servent une décision. On part des besoins du destinataire plutôt que de reprendre un modèle, de tout afficher ou de ne mesurer que ce qui est facile.",
      en: 'Useful metrics serve a decision. Start from the recipient’s needs rather than reusing a template, showing everything or measuring only what is easy.',
    },
  },
  {
    id: 'xz24',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-09',
    question: {
      fr: "Le tableau de bord affiche « vert » depuis trois mois, mais le chef de projet constate que les données sont saisies une fois par mois, souvent de mémoire. Que doit-il faire ?",
      en: 'The dashboard has shown “green” for three months, but the project manager notices data is entered once a month, often from memory. What should they do?',
    },
    options: [
      { fr: "Garder le tableau de bord tel quel : un vert est un vert, quelle que soit la source", en: "Keep the dashboard as is: green is green, whatever the source" },
      { fr: "Fiabiliser la collecte (source, fréquence, responsable) avant d'annoncer « vert »", en: "Make collection reliable (source, frequency, owner) before announcing “green”" },
      { fr: "Remplacer les couleurs par des pourcentages pour paraître plus précis et plus rigoureux", en: "Replace colors with percentages to look more precise and rigorous" },
      { fr: "Demander à l'équipe de saisir davantage de données chaque semaine", en: "Ask the team to enter more data every week" },
    ],
    correct: 1,
    explanation: {
      fr: "Un indicateur n'a de valeur que si la donnée est fiable et fraîche. Avant de communiquer un état « vert », on fiabilise la collecte ; changer la forme ou ajouter du volume ne règle pas la qualité.",
      en: 'An indicator is only valuable if the data is reliable and current. Before reporting “green”, make collection reliable; changing the format or adding volume does not fix quality.',
    },
  },
  {
    id: 'xz25',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Dans un projet agile, quel artefact montre en un coup d'œil la quantité de travail terminée et l'évolution du périmètre total au fil des sprints ?",
      en: 'In an agile project, which artifact shows at a glance the amount of work completed and the change in total scope across sprints?',
    },
    options: [
      { fr: "Le diagramme d'avancement cumulé (burnup)", en: "The burnup chart" },
      { fr: "La matrice de responsabilités du projet et de ses livrables", en: "The responsibility matrix of the project and its deliverables" },
      { fr: "Le registre des parties prenantes et de leur niveau d'engagement", en: "The stakeholder register and their engagement levels" },
      { fr: "Le diagramme de Pareto des défauts, classés par fréquence", en: "The Pareto chart of defects, ranked by frequency" },
    ],
    correct: 0,
    explanation: {
      fr: "Le burnup affiche le travail terminé et la ligne du périmètre total : il rend visible une croissance de périmètre. Les autres artefacts répondent à d'autres questions.",
      en: 'The burnup shows completed work and the total scope line: it makes scope growth visible. The other artifacts answer other questions.',
    },
  },
  {
    id: 'xz26',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-09',
    question: {
      fr: "À chaque réunion, le chef de projet communique l'état du projet par un long rapport. Les décideurs disent ne pas savoir où se trouvent les vrais problèmes. Quelle amélioration est la plus adaptée ?",
      en: 'At each meeting, the project manager reports status through a long report. Decision-makers say they cannot see where the real problems are. Which improvement fits best?',
    },
    options: [
      { fr: "Ajouter des annexes pour détailler chaque activité du projet en profondeur", en: "Add appendices detailing each project activity in depth" },
      { fr: "Réduire la fréquence des rapports pour limiter la charge de lecture des décideurs", en: "Reduce report frequency to limit decision-makers’ reading load" },
      { fr: "Envoyer le rapport en avance par courriel uniquement, sans le présenter", en: "Send the report ahead by email only, without presenting it" },
      { fr: "Mettre en avant écarts, tendances et décisions attendues, détail en annexe", en: "Highlight variances, trends and decisions needed, detail in an appendix" },
    ],
    correct: 3,
    explanation: {
      fr: "Communiquer l'état, c'est rendre visibles écarts, tendances et décisions attendues. Plus de détail, moins de fréquence ou un envoi à l'avance ne traitent pas le manque de lisibilité.",
      en: 'Communicating status means making variances, trends and needed decisions visible. More detail, lower frequency or advance sending does not address the readability problem.',
    },
  },
  {
    id: 'xz27',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Les membres d'un projet réparti ne retrouvent plus la dernière version du plan de test ; trois versions circulent. Quelle pratique de gestion des artefacts corrige le mieux ce problème ?",
      en: 'Members of a distributed project cannot find the latest test plan; three versions are circulating. Which artifact-management practice best fixes this?',
    },
    options: [
      { fr: "Un référentiel partagé avec une version de référence et un responsable", en: "A shared repository with a reference version and an owner" },
      { fr: "Un envoi hebdomadaire par courriel de la dernière version à toute l'équipe", en: "A weekly email of the latest version to the whole team" },
      { fr: "Une règle demandant à chacun de garder sa propre copie de travail à jour", en: "A rule asking everyone to keep their own working copy up to date" },
      { fr: "Une réunion de synchronisation hebdomadaire consacrée à chaque document", en: "A weekly synchronization meeting devoted to each document" },
    ],
    correct: 0,
    explanation: {
      fr: "Les artefacts doivent être accessibles, à jour et versionnés. Un référentiel avec version de référence et responsable évite la prolifération des copies.",
      en: 'Artifacts must be accessible, current and versioned. A repository with a reference version and an owner prevents copies from multiplying.',
    },
  },
  {
    id: 'xz28',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-09',
    question: {
      fr: "Les trois derniers jalons ont glissé de 2, 4 puis 6 jours, bien que l'indicateur d'avancement global reste proche du plan. Que doit conclure le chef de projet ?",
      en: 'The last three milestones slipped by 2, 4 and then 6 days, although the overall progress indicator remains close to plan. What should the project manager conclude?',
    },
    options: [
      { fr: "Rien de particulier : l'indicateur global reste proche du plan et fait foi", en: "Nothing in particular: the overall indicator stays close to plan and prevails" },
      { fr: "Que le planning est inutilisable et doit être abandonné au profit d'un nouveau", en: "That the schedule is unusable and must be dropped in favor of a new one" },
      { fr: "Que l'équipe travaille moins qu'avant et qu'il faut la recadrer rapidement", en: "That the team is working less than before and must be reined in quickly" },
      { fr: "Qu'une dérive s'installe : analyser les causes et projeter l'effet sur la fin", en: "That a drift is setting in: analyze causes and project the effect on the end date" },
    ],
    correct: 3,
    explanation: {
      fr: "Une dérive qui s'accentue d'un jalon à l'autre est un signal que l'indicateur global peut masquer. On analyse les causes et on projette l'effet sur la date de fin avant qu'il ne devienne un retard avéré.",
      en: 'A growing slip from milestone to milestone is a signal the overall indicator can mask. Analyze causes and project the effect on the end date before it becomes a confirmed delay.',
    },
  },
  {
    id: 'xz29',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Le sponsor demande à connaître l'état réel du projet. Quelle approche respecte le mieux l'honnêteté et l'utilité de la communication de l'état ?",
      en: 'The sponsor asks for the real project status. Which approach best respects honesty and usefulness in status communication?',
    },
    options: [
      { fr: "Présenter les faits, y compris les écarts, avec causes, actions et décisions attendues", en: "Present the facts, including variances, with causes, actions and decisions needed" },
      { fr: "Présenter uniquement les bonnes nouvelles pour préserver la confiance du sponsor", en: "Present only good news to preserve the sponsor’s trust" },
      { fr: "Attendre d'avoir résolu les écarts avant d'en parler au sponsor et aux équipes", en: "Wait until variances are resolved before mentioning them to the sponsor and teams" },
      { fr: "Reporter l'état sous forme d'un pourcentage global unique, sans aucun détail", en: "Report status as a single overall percentage, with no detail whatsoever" },
    ],
    correct: 0,
    explanation: {
      fr: "L'état doit être factuel et utile à la décision : écarts, causes, actions, décisions attendues. Taire les mauvaises nouvelles ou les différer prive les décideurs de leur capacité d'agir.",
      en: 'Status must be factual and decision-useful: variances, causes, actions, decisions needed. Hiding or deferring bad news deprives decision-makers of the ability to act.',
    },
  },

  // ───────────────── business-04 · Remove impediments and manage issues ─────────────────
  {
    id: 'xz30',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-04',
    question: {
      fr: "Le déploiement d'une release est bloqué parce qu'un environnement de test est indisponible depuis cinq jours. L'équipe d'infrastructure dépend d'un autre département. Quelle est la meilleure première action ?",
      en: 'A release deployment is blocked because a test environment has been unavailable for five days. The infrastructure team depends on another department. What is the best first action?',
    },
    options: [
      { fr: "Attendre patiemment que l'autre département termine son travail sur l'environnement", en: "Patiently wait for the other department to finish its work on the environment" },
      { fr: "Évaluer l'impact, consigner le blocage et agir avec les parties concernées, en escaladant si besoin", en: "Assess the impact, log the blocker and act with those concerned, escalating if needed" },
      { fr: "Contourner les procédures de l'organisation et déployer directement sur un autre environnement", en: "Bypass the organization’s procedures and deploy directly to another environment" },
      { fr: "Reporter la release de plusieurs semaines sans autre forme d'analyse préalable", en: "Postpone the release by several weeks without any prior analysis" },
    ],
    correct: 1,
    explanation: {
      fr: "Un obstacle se traite : on évalue son impact, on le consigne, on agit avec les parties concernées et on escalade si l'action dépasse l'autorité du projet. Attendre ou contourner les règles ne le résout pas.",
      en: 'An impediment is dealt with: assess its impact, log it, act with those concerned and escalate if the action exceeds the project’s authority. Waiting or bypassing rules does not resolve it.',
    },
  },
  {
    id: 'xz31',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-04',
    question: {
      fr: "Un risque de pénurie de composants figurait au registre avec une probabilité moyenne. Le fournisseur annonce aujourd'hui qu'il ne livrera pas ce trimestre. Que doit faire le chef de projet ?",
      en: 'A component-shortage risk was in the register with medium probability. The supplier now announces it will not deliver this quarter. What should the project manager do?',
    },
    options: [
      { fr: "Laisser le risque ouvert au registre et continuer à suivre sa probabilité chaque mois", en: "Leave the risk open in the register and keep tracking its probability each month" },
      { fr: "Le requalifier en point à traiter, le prioriser et appliquer la réponse prévue", en: "Requalify it as an issue, prioritize it and apply the planned response" },
      { fr: "Supprimer le risque du registre et attendre calmement la livraison suivante", en: "Delete the risk from the register and calmly wait for the next delivery" },
      { fr: "Informer le sponsor à la prochaine revue trimestrielle plutôt qu'immédiatement", en: "Inform the sponsor at the next quarterly review rather than immediately" },
    ],
    correct: 1,
    explanation: {
      fr: "Quand un risque se réalise, il devient un point à traiter : on le requalifie, on le priorise et on déclenche la réponse prévue. Le laisser « ouvert » ou le supprimer fausse le suivi.",
      en: 'When a risk occurs, it becomes an issue: requalify it, prioritize it and trigger the planned response. Leaving it open or deleting it distorts tracking.',
    },
  },
  {
    id: 'xz32',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-04',
    question: {
      fr: "Quatre points à traiter sont ouverts : une erreur d'affichage mineure, un blocage empêchant la recette, un retard de formulaire, une demande esthétique. Lequel traiter en premier ?",
      en: 'Four issues are open: a minor display error, a blocker preventing acceptance testing, a late form, a cosmetic request. Which to handle first?',
    },
    options: [
      { fr: "L'erreur d'affichage mineure, qui est la plus rapide à corriger de toute la liste", en: "The minor display error, the fastest to fix on the whole list" },
      { fr: "Le retard de formulaire, car c'est le point ouvert depuis le plus longtemps", en: "The late form, as it is the issue that has been open the longest" },
      { fr: "La demande esthétique, car elle émane d'un dirigeant de l'organisation", en: "The cosmetic request, as it comes from an executive of the organization" },
      { fr: "Le blocage de la recette, dont l'impact sur les objectifs est le plus fort", en: "The acceptance-testing blocker, with the greatest impact on objectives" },
    ],
    correct: 3,
    explanation: {
      fr: "On priorise les points selon leur impact sur les objectifs du projet, pas selon la facilité, l'ancienneté ou l'origine de la demande.",
      en: 'Prioritize issues by their impact on project objectives, not by ease, age or who requested them.',
    },
  },
  {
    id: 'xz33',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-04',
    question: {
      fr: "Le même blocage (arrivée tardive des spécifications du client) revient sprint après sprint. L'équipe le traite chaque fois en urgence. Quelle est la meilleure action ?",
      en: 'The same impediment (late arrival of client specifications) comes back sprint after sprint. The team handles it as an emergency each time. What is the best action?',
    },
    options: [
      { fr: "Continuer à le traiter en urgence : cela fonctionne bien à chaque fois jusqu'ici", en: "Keep handling it as an emergency: it has worked fine every time so far" },
      { fr: "Chercher la cause racine avec le client et installer un mécanisme préventif", en: "Find the root cause with the client and set up a preventive mechanism" },
      { fr: "Demander à l'équipe de démarrer les sprints même sans les spécifications du client", en: "Ask the team to start sprints even without the client’s specifications" },
      { fr: "Ajouter un tampon de deux jours à chaque sprint pour absorber l'attente", en: "Add a two-day buffer to each sprint to absorb the wait" },
    ],
    correct: 1,
    explanation: {
      fr: "Un obstacle récurrent révèle un problème systémique : on traite la cause racine avec les parties prenantes concernées, pas seulement le symptôme. Un buffer ou le travail sans spécifications masquent le problème.",
      en: 'A recurring impediment reveals a systemic problem: address the root cause with the stakeholders concerned, not just the symptom. A buffer or working without specifications masks the problem.',
    },
  },
  {
    id: 'xz34',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-04',
    question: {
      fr: "Un point à traiter dépasse l'autorité du chef de projet, car il exige une décision budgétaire de la direction. Que doit-il faire ?",
      en: 'An issue exceeds the project manager’s authority because it requires a budget decision from management. What should they do?',
    },
    options: [
      { fr: "Prendre la décision budgétaire elle-même pour ne pas ralentir l'avancement du projet", en: "Make the budget decision itself so as not to slow down the project’s progress" },
      { fr: "Laisser le point ouvert jusqu'à ce que la direction finisse par s'en apercevoir", en: "Leave the issue open until management eventually notices" },
      { fr: "Escalader par la voie définie, avec impact, options et décision attendue", en: "Escalate through the defined path, with impact, options and the decision needed" },
      { fr: "Demander à l'équipe de résoudre le problème par ses propres moyens, sans budget", en: "Ask the team to solve the problem with its own means, without budget" },
    ],
    correct: 2,
    explanation: {
      fr: "Quand un point dépasse l'autorité du projet, on escalade par la voie prévue en présentant impact, options et décision attendue. Décider hors de son autorité ou attendre aggrave la situation.",
      en: 'When an issue exceeds project authority, escalate through the defined path presenting impact, options and the decision needed. Deciding beyond one’s authority or waiting makes it worse.',
    },
  },

  // ───────────────────── people-01 · Develop a common vision ─────────────────────
  {
    id: 'xz35',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-01',
    question: {
      fr: "Au lancement d'un programme, chaque responsable décrit l'objectif du projet de manière différente. Quelle action permet d'abord de poser une vision partagée ?",
      en: 'At program kickoff, each manager describes the project objective differently. Which action first creates a shared vision?',
    },
    options: [
      { fr: "Rédiger seul un énoncé de vision soigné et le diffuser ensuite par courriel", en: "Write a polished vision statement alone and then circulate it by email" },
      { fr: "Animer un atelier avec les parties prenantes clés pour formuler la vision ensemble", en: "Run a workshop with key stakeholders to formulate the vision together" },
      { fr: "Laisser chacun conserver sa propre version et gérer les écarts plus tard au fil de l'eau", en: "Let everyone keep their own version and manage discrepancies later as they arise" },
      { fr: "Reprendre telle quelle la vision du dernier projet mené dans l'organisation", en: "Reuse as is the vision from the last project run in the organization" },
    ],
    correct: 1,
    explanation: {
      fr: "Une vision partagée se construit avec les principales parties prenantes, pas à leur place. Une version imposée par courriel ou héritée d'un autre projet ne crée pas l'adhésion.",
      en: 'A shared vision is built with key stakeholders, not on their behalf. A version imposed by email or inherited from another project does not create buy-in.',
    },
  },
  {
    id: 'xz36',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-01',
    question: {
      fr: "Après une réorientation stratégique de l'entreprise, la vision du projet affichée dans la charte ne correspond plus aux priorités actuelles. L'équipe continue pourtant de la citer. Que doit faire le chef de projet ?",
      en: 'After a company strategic shift, the project vision shown in the charter no longer matches current priorities. The team still cites it. What should the project manager do?',
    },
    options: [
      { fr: "Maintenir la vision de la charte : elle a été approuvée et n'a pas à être modifiée", en: "Keep the charter vision: it was approved and need not be changed" },
      { fr: "Réécrire seul la vision pour qu'elle colle parfaitement à la nouvelle stratégie", en: "Rewrite the vision alone so that it fits the new strategy perfectly" },
      { fr: "Réviser la vision avec le sponsor et les parties prenantes, puis la communiquer", en: "Revise the vision with the sponsor and stakeholders, then communicate it" },
      { fr: "Ne pas en parler tant que l'équipe continue de livrer dans les délais prévus", en: "Not mention it as long as the team keeps delivering within the planned times" },
    ],
    correct: 2,
    explanation: {
      fr: "La vision doit rester à jour : on la révise avec le sponsor et les parties prenantes clés puis on la communique. Conserver une vision périmée, la réécrire seul ou l'ignorer dissocie l'équipe des priorités réelles.",
      en: 'The vision must stay current: revise it with the sponsor and key stakeholders then communicate it. Keeping an outdated vision, rewriting it alone or ignoring it disconnects the team from real priorities.',
    },
  },
  {
    id: 'xz37',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-01',
    question: {
      fr: "Les livrables d'une équipe divergent régulièrement des attentes, bien que les exigences soient documentées. Des entretiens révèlent que les membres comprennent l'objectif final de façons différentes. Que faire en priorité ?",
      en: 'A team’s deliverables regularly diverge from expectations, although requirements are documented. Interviews reveal members understand the end goal in different ways. What to do first?',
    },
    options: [
      { fr: "Ajouter des exigences encore plus détaillées au document de référence du projet", en: "Add even more detailed requirements to the project reference document" },
      { fr: "Remplacer les membres de l'équipe qui comprennent mal l'objectif du projet", en: "Replace the team members who misunderstand the project’s goal" },
      { fr: "Faire reformuler la vision par l'équipe avec ses mots, puis la promouvoir", en: "Have the team restate the vision in its own words, then promote it" },
      { fr: "Exiger des rapports quotidiens pour détecter plus tôt chaque nouvel écart de compréhension", en: "Require daily reports to spot each new misunderstanding earlier" },
    ],
    correct: 2,
    explanation: {
      fr: "La cause racine est une mauvaise compréhension de la vision, pas un manque de détail. Faire reformuler la vision par l'équipe et la promouvoir crée une compréhension commune ; plus de documents ou de contrôle ne la crée pas.",
      en: 'The root cause is a misunderstanding of the vision, not a lack of detail. Having the team restate the vision and promoting it creates shared understanding; more documents or control does not.',
    },
  },
  {
    id: 'xz38',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-01',
    question: {
      fr: "Lequel de ces énoncés est le plus utile comme vision de projet partagée ?",
      en: 'Which of these statements is the most useful as a shared project vision?',
    },
    options: [
      { fr: "Livrer le projet dans les délais et le budget, comme prévu à l'origine", en: "Deliver the project on time and on budget, as originally planned" },
      { fr: "Appliquer les meilleures pratiques de management de projet reconnues", en: "Apply the recognized best project management practices" },
      { fr: "Permettre à tout patient de réserver en ligne en moins de deux minutes d'ici fin d'année", en: "Let any patient book online in under two minutes by year-end" },
      { fr: "Être le meilleur projet de toute l'organisation cette année", en: "Be the best project in the whole organization this year" },
    ],
    correct: 2,
    explanation: {
      fr: "Une bonne vision décrit un résultat concret, mobilisateur et compréhensible par tous. Les autres énoncés parlent de contraintes ou de généralités.",
      en: 'A good vision describes a concrete, motivating result everyone can understand. The other statements speak of constraints or generalities.',
    },
  },

  // ───────────────────── people-07 · Ensure knowledge transfer ─────────────────────
  {
    id: 'xz39',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Un architecte, seul à connaître le fonctionnement d'un module critique, quittera le projet dans deux mois. Quelle est la meilleure approche ?",
      en: 'An architect, the only one who knows how a critical module works, will leave the project in two months. What is the best approach?',
    },
    options: [
      { fr: "Lui demander de rédiger un document complet pendant la toute dernière semaine", en: "Ask them to write a complete document during the very last week" },
      { fr: "Cibler les connaissances essentielles et organiser un transfert progressif en plusieurs modes", en: "Target the essential knowledge and organize a gradual transfer through several modes" },
      { fr: "Recruter un remplaçant sans prévoir aucune période de recouvrement avec l'architecte", en: "Recruit a replacement without planning any overlap period with the architect" },
      { fr: "Retirer le module du périmètre du projet pour supprimer la dépendance", en: "Remove the module from the project scope to eliminate the dependency" },
    ],
    correct: 1,
    explanation: {
      fr: "Le transfert de connaissances commence tôt et combine plusieurs modes (binômage, ateliers, documentation). Tout concentrer sur la dernière semaine ou ne pas prévoir de recouvrement fait perdre la connaissance tacite.",
      en: 'Knowledge transfer starts early and combines several modes (pairing, workshops, documentation). Concentrating everything in the last week or planning no overlap loses tacit knowledge.',
    },
  },
  {
    id: 'xz40',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Quelle pratique favorise le mieux un environnement propice au partage des connaissances au sein d'une équipe ?",
      en: 'Which practice best fosters an environment conducive to knowledge sharing within a team?',
    },
    options: [
      { fr: "Récompenser uniquement les performances individuelles des membres de l'équipe", en: "Reward only the team members’ individual performance" },
      { fr: "Valoriser le partage et lui réserver du temps (démonstrations, binômage)", en: "Value sharing and reserve time for it (demos, pairing)" },
      { fr: "Centraliser l'ensemble de la connaissance du projet chez le chef de projet", en: "Centralize all of the project’s knowledge with the project manager" },
      { fr: "Limiter l'accès aux documents du projet pour éviter toute erreur d'utilisation", en: "Limit access to project documents to avoid any usage error" },
    ],
    correct: 1,
    explanation: {
      fr: "Le partage s'encourage en le valorisant et en lui réservant du temps. Récompenser seulement l'individuel, centraliser ou restreindre l'accès freinent la circulation de la connaissance.",
      en: 'Sharing is encouraged by valuing it and reserving time for it. Rewarding only the individual, centralizing or restricting access hinders knowledge circulation.',
    },
  },
  {
    id: 'xz41',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-07',
    question: {
      fr: "Une équipe documente soigneusement ses décisions, mais les nouveaux arrivants peinent encore à devenir autonomes : l'essentiel du savoir-faire n'est pas écrit. Quel complément est le plus adapté ?",
      en: 'A team documents its decisions carefully, but newcomers still struggle to become autonomous: most know-how is not written down. Which complement fits best?',
    },
    options: [
      { fr: "Plus de documentation, avec des modèles plus détaillés pour chaque décision", en: "More documentation, with more detailed templates for each decision" },
      { fr: "Des modes de transmission du savoir tacite : binômage, mentorat, revues commentées", en: "Ways to pass on tacit know-how: pairing, mentoring, commented reviews" },
      { fr: "Une période d'essai plus longue pour les nouveaux arrivants dans l'équipe", en: "A longer probation period for newcomers to the team" },
      { fr: "Un test écrit sur la documentation avant toute affectation à une tâche", en: "A written test on the documentation before any task assignment" },
    ],
    correct: 1,
    explanation: {
      fr: "La connaissance tacite se transmet par la pratique et l'échange (binômage, mentorat, revues commentées), pas seulement par l'écrit. Ajouter de la documentation ou des tests ne l'atteint pas.",
      en: 'Tacit knowledge is passed on through practice and exchange (pairing, mentoring, commented reviews), not just writing. Adding documentation or tests does not reach it.',
    },
  },
  {
    id: 'xz42',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Avant de démarrer un transfert de connaissances, que doit faire le chef de projet ?",
      en: 'Before starting a knowledge transfer, what should the project manager do?',
    },
    options: [
      { fr: "Demander à chaque membre de documenter l'intégralité de ce qu'il sait faire", en: "Ask each member to document everything they know how to do" },
      { fr: "Choisir d'abord un outil de gestion de connaissances, sans autre analyse du besoin", en: "First pick a knowledge management tool, with no further analysis of the need" },
      { fr: "Reporter entièrement le transfert de connaissances à la clôture du projet", en: "Postpone knowledge transfer entirely until project closure" },
      { fr: "Identifier les connaissances critiques du projet et ceux qui les détiennent", en: "Identify the project’s critical knowledge and who holds it" },
    ],
    correct: 3,
    explanation: {
      fr: "On commence par identifier la connaissance essentielle et ceux qui la détiennent, afin de cibler l'effort. Tout documenter, choisir un outil d'abord ou attendre la clôture est inefficace.",
      en: 'Start by identifying the essential knowledge and who holds it, to target effort. Documenting everything, choosing a tool first or waiting for closure is inefficient.',
    },
  },

  // ───────────────────── process-10 · Manage project closure ─────────────────────
  {
    id: 'xz43',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-10',
    question: {
      fr: "Les livrables d'un projet sont terminés, mais le client n'a pas défini ce qui permettrait de déclarer le projet clos. Que doit faire le chef de projet ?",
      en: 'A project’s deliverables are complete, but the client has not defined what would allow the project to be declared closed. What should the project manager do?',
    },
    options: [
      { fr: "Considérer le projet clos puisque tous les livrables prévus ont été remis", en: "Consider the project closed since all planned deliverables have been handed over" },
      { fr: "Attendre patiemment que le client formule lui-même ses critères de clôture", en: "Patiently wait for the client to formulate its own closure criteria" },
      { fr: "Convenir des critères de clôture avec les parties prenantes et obtenir leur accord", en: "Agree closure criteria with stakeholders and obtain their sign-off" },
      { fr: "Libérer immédiatement l'équipe pour réduire les coûts restants du projet", en: "Immediately release the team to reduce the project’s remaining costs" },
    ],
    correct: 2,
    explanation: {
      fr: "La clôture repose sur des critères convenus et sur l'approbation des parties prenantes. Déclarer le projet clos unilatéralement ou libérer l'équipe avant risque une contestation.",
      en: 'Closure rests on agreed criteria and stakeholder approval. Unilaterally declaring the project closed or releasing the team beforehand risks disputes.',
    },
  },
  {
    id: 'xz44',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-10',
    question: {
      fr: "Le produit est livré et accepté, mais l'équipe d'exploitation n'a reçu ni formation ni documentation et ne se sent pas prête à le prendre en charge. Que doit faire le chef de projet avant de clore ?",
      en: 'The product is delivered and accepted, but the operations team received neither training nor documentation and does not feel ready to take it over. What should the project manager do before closing?',
    },
    options: [
      { fr: "Clore le projet : l'acceptation formelle du livrable suffit pour l'organisation", en: "Close the project: the formal acceptance of the deliverable is enough for the organization" },
      { fr: "Valider la préparation de l'exploitation (formation, documentation, support) avant de clore", en: "Validate operations’ readiness (training, documentation, support) before closing" },
      { fr: "Laisser l'exploitation se débrouiller et attendre qu'elle formule une demande d'aide", en: "Let operations fend for itself and wait for it to ask for help" },
      { fr: "Demander au sponsor de nommer un autre responsable d'exploitation, plus réceptif", en: "Ask the sponsor to name another, more receptive operations manager" },
    ],
    correct: 1,
    explanation: {
      fr: "La clôture inclut la validation de la préparation à la transition vers les opérations. Une acceptation formelle sans passation réelle laisse le produit sans personne prête à l'exploiter.",
      en: 'Closure includes validating transition readiness to operations. A formal acceptance without real handover leaves the product with nobody ready to operate it.',
    },
  },
  {
    id: 'xz45',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-10',
    question: {
      fr: "Quelle activité doit être achevée avant de libérer les ressources et de clore administrativement un projet comportant des contrats fournisseurs ?",
      en: 'Which activity must be completed before releasing resources and administratively closing a project that has supplier contracts?',
    },
    options: [
      { fr: "Fermer les contrats d'approvisionnement et solder les aspects financiers", en: "Close the procurement contracts and settle financial aspects" },
      { fr: "Créer un nouveau plan de communication pour la phase d'exploitation du produit", en: "Create a new communications plan for the product’s operating phase" },
      { fr: "Démarrer une nouvelle estimation de coûts pour la prochaine évolution du produit", en: "Start a new cost estimate for the product’s next evolution" },
      { fr: "Rédiger le business case du prochain projet envisagé par la direction", en: "Write the business case of the next project envisaged by management" },
    ],
    correct: 0,
    explanation: {
      fr: "La clôture implique de conclure les approvisionnements et les finances, puis de libérer les ressources. Les autres activités n'ont pas leur place dans une clôture.",
      en: 'Closure means concluding procurement and finances, then releasing resources. The other activities do not belong in closure.',
    },
  },
  {
    id: 'xz46',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-10',
    question: {
      fr: "Un projet est arrêté prématurément par décision stratégique. Le sponsor souhaite « tourner la page sans rien formaliser ». Quelle est la meilleure réponse du chef de projet ?",
      en: 'A project is stopped early by strategic decision. The sponsor wants to “turn the page without formalizing anything”. What is the project manager’s best response?',
    },
    options: [
      { fr: "Accepter : un projet arrêté n'a plus d'enjeux à formaliser pour l'organisation", en: "Accept: a stopped project has no stakes left to formalize for the organization" },
      { fr: "Quitter discrètement le projet pour éviter toute tension avec le sponsor", en: "Quietly leave the project to avoid any tension with the sponsor" },
      { fr: "Clôturer formellement, même de façon abrégée : livrables, contrats, leçons, ressources", en: "Close formally, even in abridged form: deliverables, contracts, lessons, resources" },
      { fr: "Conserver l'équipe en attente d'une éventuelle reprise du projet par la direction", en: "Keep the team on hold in case management eventually restarts the project" },
    ],
    correct: 2,
    explanation: {
      fr: "Un arrêt anticipé se clôture aussi : on documente l'état, on conclut les contrats, on capitalise les leçons et on libère les ressources. Ne rien formaliser laisse des engagements et des enseignements en suspens.",
      en: 'An early stop is also closed: document the state, conclude contracts, capture lessons and release resources. Formalizing nothing leaves commitments and learnings hanging.',
    },
  },
]

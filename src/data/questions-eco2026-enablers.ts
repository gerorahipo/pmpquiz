import type { Question } from '../types'

/**
 * ECO 2026 conformity batch. A mapping audit of the bank against the July
 * 2026 ECO showed gaps in (1) the new themes the ECO explicitly calls out —
 * artificial intelligence and sustainability —, (2) enablers with no question
 * in their own task (sources of conflict, ground-rule violations, team voice,
 * classifying stakeholders, reporting to sponsors/governance, integrated plan
 * and execution strategy, incremental value, success metrics, communicating
 * change status, communicating risk impact…), and (3) the 60 % adaptive /
 * agile / hybrid share of the exam, under-represented in the bank.
 * Scenarios are therefore mostly agile or hybrid. Contexts and wording are
 * original; answer lengths are balanced on purpose.
 */
export const ECO2026_ENABLERS_QUESTIONS: Question[] = [
  // ───────────────────────── Artificial intelligence ─────────────────────────
  {
    id: 'xy01',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "Un outil d'IA générative propose, en quelques secondes, une estimation d'effort et un découpage pour un nouveau produit. L'équipe veut l'intégrer tel quel au plan de projet. Que doit faire le chef de projet ?",
      en: 'A generative AI tool proposes, in seconds, an effort estimate and breakdown for a new product. The team wants to put it in the project plan as is. What should the project manager do?',
    },
    options: [
      { fr: "L'accepter tel quel : un outil entraîné sur des milliers de projets est plus fiable que l'équipe", en: "Accept it as is: a tool trained on thousands of projects is more reliable than the team" },
      { fr: "S'en servir comme point de départ, puis le faire valider par l'équipe", en: "Use it as a starting point, then have the team validate it" },
      { fr: "Interdire tout usage d'IA dans la planification pour éviter les erreurs de l'outil", en: 'Ban any use of AI in planning to avoid the tool’s errors' },
      { fr: "Ne retenir que les durées les plus courtes proposées afin de gagner du temps", en: 'Keep only the shortest durations proposed to save time' },
    ],
    correct: 1,
    explanation: {
      fr: "L'IA peut accélérer la préparation, mais la responsabilité du plan reste humaine : on confronte la proposition à l'expertise de l'équipe et aux données historiques. L'accepter aveuglément ou l'interdire en bloc sont deux extrêmes.",
      en: 'AI can speed up preparation, but accountability for the plan remains human: challenge the proposal against team expertise and historical data. Accepting it blindly or banning it altogether are both extremes.',
    },
  },
  {
    id: 'xy02',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-02',
    question: {
      fr: "Un développeur a collé des extraits d'un contrat client confidentiel dans un assistant d'IA public pour en obtenir un résumé. Il l'avoue ensuite au chef de projet. Quelle est la meilleure réponse ?",
      en: 'A developer pasted excerpts of a confidential client contract into a public AI assistant to get a summary. They then admit it to the project manager. What is the best response?',
    },
    options: [
      { fr: "Ne rien faire : le résumé n'a pas été diffusé à l'extérieur", en: 'Do nothing: the summary was not shared outside' },
      { fr: "Sanctionner publiquement le développeur devant l'équipe pour dissuader tous les autres d'en faire autant", en: "Publicly penalize the developer in front of the team to deter everyone else from doing the same" },
      { fr: "Évaluer l'exposition, suivre la politique de sécurité et clarifier les règles d'usage", en: "Assess the exposure, follow the security policy and clarify the usage rules" },
      { fr: "Demander au développeur de supprimer l'historique et ne plus en parler", en: 'Ask the developer to delete the history and not mention it again' },
    ],
    correct: 2,
    explanation: {
      fr: "Une fuite potentielle de données confidentielles est un sujet de conformité : on mesure l'exposition, on applique la procédure (sécurité, contrat, notification éventuelle) et on clarifie les règles d'usage de l'IA. Minimiser, humilier ou effacer ne règle rien.",
      en: 'A potential leak of confidential data is a compliance matter: measure exposure, apply the procedure (security, contract, possible notification) and clarify AI usage rules. Downplaying, shaming or deleting settles nothing.',
    },
  },
  {
    id: 'xy03',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Le chef de projet utilise un assistant d'IA pour rédiger le rapport d'état hebdomadaire. Le sponsor relève que le rapport annonce 92 % d'avancement alors que le tableau de bord de l'équipe indique 78 %. Quelle pratique aurait évité l'erreur ?",
      en: 'The project manager uses an AI assistant to draft the weekly status report. The sponsor notices the report says 92% progress while the team dashboard says 78%. Which practice would have avoided the error?',
    },
    options: [
      { fr: "Vérifier le contenu généré par rapport aux données source", en: "Check the generated content against the source data" },
      { fr: "Rédiger le rapport en moins de temps pour limiter les écarts", en: 'Write the report in less time to limit discrepancies' },
      { fr: "Demander à l'outil de reformuler le rapport en termes plus rassurants pour le sponsor", en: "Ask the tool to rephrase the report in terms more reassuring for the sponsor" },
      { fr: "Remplacer le tableau de bord par le rapport généré", en: 'Replace the dashboard with the generated report' },
    ],
    correct: 0,
    explanation: {
      fr: "Un contenu généré peut être plausible mais faux : la fiabilité de l'état communiqué relève du chef de projet, qui vérifie les chiffres à la source avant diffusion.",
      en: 'Generated content can be plausible but wrong: the reliability of the reported status is the project manager’s responsibility, who checks the figures at the source before sharing.',
    },
  },
  {
    id: 'xy04',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-05',
    question: {
      fr: "Pour gagner du temps, une équipe projet confie à un outil d'IA l'identification complète des risques à partir des documents d'anciens projets. Le chef de projet doit décider du rôle de cet outil. Quelle position est la plus appropriée ?",
      en: 'To save time, a project team entrusts a complete risk identification to an AI tool fed with documents from past projects. The project manager must decide the tool’s role. Which position is most appropriate?',
    },
    options: [
      { fr: "Un complément : l'équipe confronte, complète et valide ses propositions", en: "A complement: the team tests, completes and validates its suggestions" },
      { fr: "Un remplacement : l'identification devient inutile pour l'équipe puisque l'outil couvre tout l'historique", en: "A replacement: identification becomes unnecessary for the team since the tool covers the whole history" },
      { fr: "Un risque à exclure du registre : aucune donnée issue d'une IA ne doit y figurer", en: 'A risk to exclude from the register: no AI-derived data should appear in it' },
      { fr: "Une source unique pour le plan de réponse, sans besoin de consulter les experts", en: 'A single source for the response plan, with no need to consult experts' },
    ],
    correct: 0,
    explanation: {
      fr: "L'IA enrichit l'identification (mémoire des projets passés) mais ne connaît pas le contexte propre du projet ni les signaux faibles. Elle complète le travail collectif ; elle ne le remplace pas.",
      en: 'AI enriches identification (memory of past projects) but does not know the project’s own context or weak signals. It complements collective work; it does not replace it.',
    },
  },
  {
    id: 'xy05',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Dans une équipe agile, certains utilisent l'IA pour rédiger des stories ou du code, d'autres s'y opposent. Des tensions apparaissent en rétrospective. Quelle action est la plus adaptée ?",
      en: 'On an agile team, some use AI to write stories or code while others object. Tensions surface in the retrospective. Which action fits best?',
    },
    options: [
      { fr: "Trancher seul et imposer la règle du chef de projet", en: 'Decide alone and impose the project manager’s rule' },
      { fr: "Laisser chacun faire comme il le souhaite pour préserver l'autonomie de chaque membre", en: "Let everyone do as they wish to preserve each member’s autonomy" },
      { fr: "Convenir ensemble de règles d'usage de l'IA et les consigner dans la charte", en: "Agree together on AI usage rules and record them in the charter" },
      { fr: "Reporter le sujet jusqu'à ce que l'organisation publie une politique officielle", en: 'Postpone the topic until the organization publishes an official policy' },
    ],
    correct: 2,
    explanation: {
      fr: "Les désaccords sur les pratiques se traitent par des règles de base co-construites et consignées. Imposer, laisser faire ou attendre ne crée ni cadre commun ni adhésion.",
      en: 'Disagreements about practices are handled with co-created, recorded ground rules. Imposing, letting go or waiting creates neither a common frame nor buy-in.',
    },
  },
  {
    id: 'xy06',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-08',
    question: {
      fr: "En cours de développement d'un produit de recrutement, un nouveau règlement encadre strictement l'usage d'algorithmes automatisés pour trier des candidatures. Le product owner demande si le backlog est affecté. Que doit faire le chef de projet ?",
      en: 'While a recruitment product is under development, a new regulation strictly governs the use of automated algorithms to screen applications. The product owner asks whether the backlog is affected. What should the project manager do?',
    },
    options: [
      { fr: "Poursuivre normalement : une réglementation externe n'est pas du ressort de l'équipe projet", en: "Carry on as normal: an external regulation is not the project team’s concern" },
      { fr: "Évaluer l'impact sur le périmètre et le backlog, puis prioriser avec le PO", en: "Assess the impact on scope and backlog, then prioritize with the PO" },
      { fr: "Retirer immédiatement toutes les fonctions d'IA du produit", en: 'Immediately remove all AI features from the product' },
      { fr: "Attendre la première amende d'un concurrent avant de réagir", en: 'Wait for a competitor’s first fine before reacting' },
    ],
    correct: 1,
    explanation: {
      fr: "Les changements réglementaires de l'environnement externe doivent être évalués et leur effet sur le périmètre ou le backlog priorisé, puis suivi en continu. Les ignorer ou réagir de façon excessive est risqué.",
      en: 'Regulatory changes in the external environment must be assessed, their effect on scope or backlog prioritized, then monitored continuously. Ignoring them or overreacting is risky.',
    },
  },
  {
    id: 'xy07',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-07',
    question: {
      fr: "Depuis l'adoption d'un assistant de code par IA, l'équipe livre plus vite, mais le nombre de défauts détectés en recette a doublé. Quelle réponse de gestion de la qualité est la plus pertinente ?",
      en: 'Since adopting an AI code assistant, the team delivers faster, but defects found in acceptance have doubled. Which quality-management response is most relevant?',
    },
    options: [
      { fr: "Renforcer la prévention : revues, tests automatisés, définition de terminé", en: "Strengthen prevention: reviews, automated tests, definition of done" },
      { fr: "Supprimer l'assistant, puisqu'il dégrade la qualité", en: 'Remove the assistant, since it degrades quality' },
      { fr: "Ajouter une phase de test manuelle à la fin du projet pour rattraper les défauts", en: "Add a manual testing phase at the end of the project to catch the defects" },
      { fr: "Accepter la hausse des défauts comme prix de la vitesse", en: 'Accept the rise in defects as the price of speed' },
    ],
    correct: 0,
    explanation: {
      fr: "On ajuste le plan de qualité en investissant dans la prévention (revues, tests, définition de terminé). Supprimer l'outil, tester tard ou tolérer la dégradation augmentent le coût de la non-qualité.",
      en: 'Adjust the quality plan by investing in prevention (reviews, tests, definition of done). Removing the tool, testing late or tolerating degradation increases the cost of poor quality.',
    },
  },
  {
    id: 'xy08',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-02',
    question: {
      fr: "Un outil d'IA utilisé pour présélectionner les profils d'une équipe projet écarte systématiquement un groupe de candidats sans justification claire. Que doit faire le chef de projet ?",
      en: 'An AI tool used to shortlist profiles for a project team systematically rules out one group of candidates with no clear justification. What should the project manager do?',
    },
    options: [
      { fr: "Continuer : l'outil est objectif par nature", en: 'Continue: the tool is objective by nature' },
      { fr: "Suspendre l'usage, signaler le biais potentiel et faire vérifier le processus", en: "Pause its use, flag the potential bias and have the process checked" },
      { fr: "Corriger discrètement les résultats à la main, sans en parler aux responsables concernés", en: "Quietly correct the results by hand, without telling those responsible" },
      { fr: "Réduire le nombre de candidats pour limiter l'effet", en: 'Reduce the number of candidates to limit the effect' },
    ],
    correct: 1,
    explanation: {
      fr: "Un biais potentiel est un sujet d'éthique et de conformité : on suspend l'usage pour cette décision, on alerte et on fait vérifier. Croire à l'objectivité de l'outil ou corriger en cachette ne protège ni les personnes ni le projet.",
      en: 'A potential bias is an ethics and compliance matter: pause use for this decision, alert and have it checked. Trusting the tool’s objectivity or fixing quietly protects neither people nor the project.',
    },
  },

  // ───────────────────────── Sustainability ─────────────────────────
  {
    id: 'xy09',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "Le sponsor d'un projet de centre logistique demande que l'empreinte carbone du chantier soit suivie et réduite. Cette exigence n'a pas été prévue. Où doit-elle être intégrée en premier lieu ?",
      en: 'The sponsor of a logistics-center project asks that the site’s carbon footprint be tracked and reduced. This requirement was not planned. Where should it first be integrated?',
    },
    options: [
      { fr: "Dans un rapport de fin de projet, une fois les travaux achevés et les mesures finalisées", en: "In an end-of-project report, once works are complete and measurements finalized" },
      { fr: "Dans le plan de management : exigences, métriques, activités, responsables", en: "In the management plan: requirements, metrics, activities, owners" },
      { fr: "Dans la communication externe de l'entreprise, sans modifier le plan", en: 'In the company’s external communications, without changing the plan' },
      { fr: "Dans le registre des problèmes, comme point à traiter", en: 'In the issue log, as an issue to handle' },
    ],
    correct: 1,
    explanation: {
      fr: "Les exigences de durabilité sont des informations indispensables à intégrer au plan : exigences, métriques, activités, responsabilités. Les traiter après coup ou hors plan les rend invérifiables.",
      en: 'Sustainability requirements are essential information to build into the plan: requirements, metrics, activities, responsibilities. Handling them afterwards or outside the plan makes them unverifiable.',
    },
  },
  {
    id: 'xy10',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-07',
    question: {
      fr: "Dans une usine pilote, les reprises de production génèrent 12 % de matière gaspillée, donc des coûts et des émissions inutiles. Le chef de projet doit justifier un investissement dans des contrôles en amont. Quel argument s'appuie sur le coût de la qualité ?",
      en: 'In a pilot plant, production rework wastes 12% of material, hence needless costs and emissions. The project manager must justify investing in upstream controls. Which argument rests on the cost of quality?',
    },
    options: [
      { fr: "Les contrôles en amont sont une dépense supplémentaire qui n'apporte rien au budget du projet", en: "Upstream controls are an extra expense that adds nothing to the project budget" },
      { fr: "Les coûts de non-conformité dépassent ceux de prévention ; prévenir réduit aussi l'impact", en: "Non-conformance costs exceed prevention costs; prevention also cuts the impact" },
      { fr: "Les reprises sont inévitables et doivent simplement être planifiées", en: 'Rework is unavoidable and must simply be planned for' },
      { fr: "Le coût de la qualité ne concerne que les produits finis, pas les procédés", en: 'Cost of quality concerns only finished products, not processes' },
    ],
    correct: 1,
    explanation: {
      fr: "Le coût de la qualité compare prévention et évaluation au coût de non-conformité. Ici, prévenir diminue les reprises, les déchets et l'empreinte : un double bénéfice financier et de durabilité.",
      en: 'Cost of quality compares prevention and appraisal to the cost of non-conformance. Here, preventing cuts rework, waste and footprint: a dual financial and sustainability benefit.',
    },
  },
  {
    id: 'xy11',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-05',
    question: {
      fr: "Dans un appel d'offres pour un projet de rénovation énergétique, la direction souhaite favoriser les fournisseurs engagés dans une démarche environnementale. Comment le chef de projet doit-il procéder ?",
      en: 'In a tender for an energy-renovation project, management wants to favor suppliers with an environmental commitment. How should the project manager proceed?',
    },
    options: [
      { fr: "Exclure d'office les fournisseurs sans certification, sans l'avoir précisé dans l'appel d'offres", en: "Exclude suppliers without certification outright, without stating it in the tender" },
      { fr: "Choisir le fournisseur le moins cher, puis demander une preuve environnementale", en: 'Pick the cheapest supplier, then ask for environmental proof' },
      { fr: "Se fier à la réputation des fournisseurs, sans critère écrit", en: 'Rely on suppliers’ reputation, with no written criterion' },
      { fr: "Intégrer des critères de durabilité pondérés dans les critères publiés", en: "Include weighted sustainability criteria in the published criteria" },
    ],
    correct: 3,
    explanation: {
      fr: "Les critères de sélection (y compris la durabilité) sont définis, pondérés et communiqués à l'avance pour garantir une évaluation équitable et vérifiable.",
      en: 'Selection criteria (including sustainability) are defined, weighted and communicated in advance to ensure a fair, verifiable evaluation.',
    },
  },
  {
    id: 'xy12',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-05',
    question: {
      fr: "Un projet de construction en zone côtière est exposé à des épisodes de submersion de plus en plus fréquents, mais ce risque climatique ne figure pas au registre. Que doit faire le chef de projet ?",
      en: 'A construction project in a coastal zone is exposed to increasingly frequent flooding episodes, but this climate risk is not in the register. What should the project manager do?',
    },
    options: [
      { fr: "Considérer qu'un risque climatique relève du contexte et non du projet", en: 'Consider that a climate risk belongs to the context and not to the project' },
      { fr: "Attendre un événement avant de l'inscrire au registre", en: 'Wait for an event before adding it to the register' },
      { fr: "L'identifier, l'analyser, définir des réponses et l'ajouter au registre", en: "Identify it, analyze it, define responses and add it to the register" },
      { fr: "L'inscrire uniquement au budget, sous forme de provision globale non affectée à un risque", en: "Record it only in the budget, as a global provision not tied to any risk" },
    ],
    correct: 2,
    explanation: {
      fr: "Les risques liés à la durabilité et au climat se gèrent comme tout risque : identification, analyse, réponses, responsables, suivi. Les ignorer ou n'y répondre que par une provision globale est insuffisant.",
      en: 'Sustainability and climate risks are managed like any risk: identification, analysis, responses, owners, monitoring. Ignoring them or answering only with a global provision is insufficient.',
    },
  },
  {
    id: 'xy13',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-02',
    question: {
      fr: "Un nouveau texte impose à l'organisation de publier des indicateurs de durabilité pour ses projets d'infrastructure. Quelle est la première démarche du chef de projet ?",
      en: 'A new text requires the organization to publish sustainability indicators for its infrastructure projects. What is the project manager’s first step?',
    },
    options: [
      { fr: "Confirmer les exigences applicables et définir comment mesurer la conformité", en: "Confirm the applicable requirements and define how to measure compliance" },
      { fr: "Attendre le premier contrôle pour savoir ce qui est demandé", en: 'Wait for the first inspection to learn what is required' },
      { fr: "Laisser le service juridique gérer le sujet sans impliquer l'équipe", en: 'Leave the legal department to handle it without involving the team' },
      { fr: "Publier les indicateurs que l'équipe juge les plus favorables à l'image du projet", en: "Publish the indicators the team finds most favorable to the project’s image" },
    ],
    correct: 0,
    explanation: {
      fr: "La conformité commence par confirmer les exigences applicables et définir la façon de les mesurer. Attendre un contrôle, déléguer sans impliquer l'équipe ou choisir les indicateurs flatteurs expose le projet.",
      en: 'Compliance starts with confirming applicable requirements and defining how to measure them. Waiting for an inspection, delegating without involving the team or cherry-picking flattering indicators exposes the project.',
    },
  },
  {
    id: 'xy14',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Un product owner classe deux fonctionnalités : l'une génère un revenu immédiat, l'autre réduit de 30 % la consommation énergétique du service et répond à une attente forte des clients. Comment doit-il décider ?",
      en: 'A product owner ranks two features: one generates immediate revenue, the other cuts the service’s energy use by 30% and meets a strong customer expectation. How should they decide?',
    },
    options: [
      { fr: "Toujours choisir le revenu immédiat, qui est la seule valeur réellement mesurable", en: "Always choose immediate revenue, the only value that is really measurable" },
      { fr: "Tirer au sort pour éviter les débats entre parties prenantes", en: 'Draw lots to avoid debates between stakeholders' },
      { fr: "Laisser les développeurs choisir la plus facile à réaliser", en: 'Let developers pick the easiest to build' },
      { fr: "Évaluer la valeur globale avec les parties prenantes et prioriser en conséquence", en: "Assess overall value with stakeholders and prioritize accordingly" },
    ],
    correct: 3,
    explanation: {
      fr: "La valeur se compose de plusieurs dimensions (financière, durabilité, attentes des clients). On la détermine avec les parties prenantes et on priorise en fonction d'elle, pas du seul revenu ni de la facilité.",
      en: 'Value has several dimensions (financial, sustainability, customer expectations). Determine it with stakeholders and prioritize accordingly, not on revenue alone or ease.',
    },
  },

  // ───────────────────────── Humain — enablers sans question ─────────────────────────
  {
    id: 'xy15',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-02',
    question: {
      fr: "Les tensions entre l'équipe de développement et l'équipe d'exploitation se répètent à chaque livraison. Le chef de projet a déjà arbitré trois fois sans effet durable. Que doit-il faire avant de choisir une stratégie de résolution ?",
      en: 'Tensions between the development and operations teams recur at every release. The project manager has already arbitrated three times with no lasting effect. What should they do before choosing a resolution strategy?',
    },
    options: [
      { fr: "Identifier les sources du conflit en écoutant les deux équipes", en: "Identify the sources of the conflict by listening to both teams" },
      { fr: "Séparer physiquement les deux équipes", en: 'Physically separate the two teams' },
      { fr: "Arbitrer une quatrième fois en donnant raison à l'équipe la plus ancienne dans l'organisation", en: "Arbitrate a fourth time, siding with the team that has been in the organization longest" },
      { fr: "Demander aux deux équipes de régler seules leurs différends", en: 'Ask the two teams to settle their disputes on their own' },
    ],
    correct: 0,
    explanation: {
      fr: "Un conflit récurrent révèle une cause de fond. On identifie et analyse ses sources avant de choisir la stratégie, sinon on ne traite que les symptômes.",
      en: 'A recurring conflict reveals an underlying cause. Identify and analyze its sources before choosing the strategy, otherwise only symptoms get treated.',
    },
  },
  {
    id: 'xy16',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Un membre arrive régulièrement en retard au point quotidien malgré la règle de base décidée par l'équipe. Les autres commencent à s'en agacer. Quelle est la meilleure réaction du chef de projet ?",
      en: 'A member regularly arrives late to the daily stand-up despite the ground rule set by the team. Others are getting irritated. What is the project manager’s best reaction?',
    },
    options: [
      { fr: "Le reprendre devant toute l'équipe lors du prochain point quotidien pour marquer le coup", en: "Call them out in front of the whole team at the next stand-up to make a point" },
      { fr: "En parler en privé pour comprendre, puis rappeler ou réviser la règle", en: "Talk privately to understand, then restate or revise the rule" },
      { fr: "Ignorer l'écart pour préserver l'ambiance de l'équipe", en: 'Ignore the lapse to preserve the team atmosphere' },
      { fr: "Supprimer la règle pour que le problème disparaisse", en: 'Remove the rule so the problem goes away' },
    ],
    correct: 1,
    explanation: {
      fr: "Une violation des règles de base se traite avec discernement : échange privé pour comprendre, puis rappel ou révision de la règle avec l'équipe. L'humiliation publique, l'indifférence ou la suppression de la règle affaiblissent le cadre commun.",
      en: 'A ground-rule violation is handled with discernment: private conversation to understand, then restating or revising the rule with the team. Public shaming, indifference or removing the rule weakens the common frame.',
    },
  },
  {
    id: 'xy17',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Un fournisseur externe est intégré à l'équipe projet pour six mois. Quelle action aide le mieux à prévenir les conflits dès le démarrage ?",
      en: 'An external vendor is embedded in the project team for six months. Which action best helps prevent conflicts from the start?',
    },
    options: [
      { fr: "Attendre un premier désaccord pour définir la façon dont il sera résolu avec le fournisseur", en: "Wait for a first disagreement to define how it will be resolved with the vendor" },
      { fr: "Réserver les règles de fonctionnement aux membres internes", en: 'Reserve working rules for internal members' },
      { fr: "Convenir de principes de gestion des conflits et de règles communes", en: "Agree on conflict-management principles and shared rules" },
      { fr: "Laisser le contrat gérer tout litige éventuel", en: 'Let the contract handle any dispute' },
    ],
    correct: 2,
    explanation: {
      fr: "Communiquer les principes de gestion des conflits et partager des règles de base avec l'équipe et les parties externes dès le départ évite que le contrat ne soit la seule voie de résolution.",
      en: 'Communicating conflict-management principles and sharing ground rules with the team and external parties from the start avoids the contract being the only resolution route.',
    },
  },
  {
    id: 'xy18',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-03',
    question: {
      fr: "Une équipe agile se forme avec des profils d'horizons très différents. Que doit faire le chef de projet pour établir dès le départ des attentes claires au niveau de l'équipe ?",
      en: 'An agile team forms with members from very different backgrounds. What should the project manager do to establish clear team-level expectations from the start?',
    },
    options: [
      { fr: "Envoyer un règlement détaillé et attendre l'acceptation écrite de chaque membre de l'équipe", en: "Send a detailed rulebook and wait for each team member’s written acceptance" },
      { fr: "Laisser les attentes se dégager spontanément au fil des sprints", en: 'Let expectations emerge spontaneously over the sprints' },
      { fr: "Animer un atelier où l'équipe élabore sa charte et sa définition de terminé", en: "Run a workshop where the team builds its charter and definition of done" },
      { fr: "Reprendre telle quelle la charte d'une autre équipe", en: 'Copy another team’s charter as is' },
    ],
    correct: 2,
    explanation: {
      fr: "Les attentes d'équipe se bâtissent avec l'équipe, par exemple dans un atelier de charte. Un règlement imposé, une émergence spontanée ou une charte copiée n'engagent pas les membres.",
      en: 'Team expectations are built with the team, for instance in a charter workshop. An imposed rulebook, spontaneous emergence or a copied charter does not commit members.',
    },
  },
  {
    id: 'xy19',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-03',
    question: {
      fr: "La direction demande à l'équipe d'ajouter deux grosses fonctionnalités au trimestre, alors que sa capacité est déjà pleinement engagée. Les membres craignent d'être contredits s'ils s'expriment. Quel rôle le chef de projet doit-il jouer ?",
      en: 'Management asks the team to add two big features this quarter although its capacity is already fully committed. Members fear being contradicted if they speak up. What role should the project manager play?',
    },
    options: [
      { fr: "Relayer la position de l'équipe auprès de la direction, avec des données", en: "Relay the team’s position to management, with data" },
      { fr: "Accepter la demande pour montrer l'engagement de l'équipe", en: 'Accept the request to show the team’s commitment' },
      { fr: "Demander aux membres de s'adresser eux-mêmes à la direction", en: 'Ask members to address management themselves' },
      { fr: "Répondre que l'équipe étudiera la demande, sans rien préciser sur sa capacité réelle", en: "Answer that the team will look into the request, without specifying anything about its real capacity" },
    ],
    correct: 0,
    explanation: {
      fr: "Représenter la voix de l'équipe signifie porter sa position et ses données devant la direction, pour protéger sa capacité et fonder une décision. Accepter ou éluder la demande ne la représente pas.",
      en: 'Representing the team’s voice means carrying its position and data to management, to protect its capacity and ground a decision. Accepting or dodging the request does not represent it.',
    },
  },
  {
    id: 'xy20',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-03',
    question: {
      fr: "Une équipe expérimentée aborde une technologie totalement nouvelle pour elle et perd confiance. Elle était jusqu'ici très autonome. Quel ajustement de leadership est le plus approprié ?",
      en: 'An experienced team tackles a technology entirely new to it and loses confidence. It was very autonomous until now. Which leadership adjustment is most appropriate?',
    },
    options: [
      { fr: "Maintenir le même style délégatif : l'équipe a toujours su se débrouiller par elle-même", en: "Keep the same delegating style: the team has always managed on its own" },
      { fr: "Passer durablement à un contrôle strict des tâches", en: 'Switch permanently to strict task control' },
      { fr: "Offrir temporairement plus de soutien, puis redonner l'autonomie", en: "Offer more support for a while, then give autonomy back" },
      { fr: "Remplacer l'équipe par des experts de la technologie", en: 'Replace the team with technology experts' },
    ],
    correct: 2,
    explanation: {
      fr: "Le style de leadership s'ajuste à la maturité face à la tâche : plus de soutien et de direction quand la compétence manque, puis retour progressif à l'autonomie. Un style figé ou un remplacement ne s'adapte pas.",
      en: 'Leadership style adjusts to maturity for the task: more support and direction when competence is missing, then gradual return to autonomy. A fixed style or replacement does not adapt.',
    },
  },
  {
    id: 'xy21',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-05',
    question: {
      fr: "Un programme compte plus de 40 parties prenantes aux profils très variés (utilisateurs, régulateurs, partenaires, direction). Que doit faire le chef de projet avant de s'occuper de leurs attentes ?",
      en: 'A program has over 40 stakeholders with very varied profiles (users, regulators, partners, management). What should the project manager do before handling their expectations?',
    },
    options: [
      { fr: "Les inviter toutes aux mêmes ateliers de conception pour gagner du temps sur le calendrier", en: "Invite them all to the same design workshops to save time on the calendar" },
      { fr: "Les classer par catégories pour adapter l'effort d'alignement à chaque groupe", en: "Categorize them to tailor the alignment effort to each group" },
      { fr: "Se concentrer sur les trois plus bruyantes", en: 'Focus on the three noisiest' },
      { fr: "Attendre que leurs attentes s'expriment d'elles-mêmes", en: 'Wait for their expectations to express themselves' },
    ],
    correct: 1,
    explanation: {
      fr: "Classer les parties prenantes par catégories permet d'identifier leurs attentes et d'organiser l'alignement de façon ciblée. Traiter tout le monde de la même façon ou seulement les plus visibles est inefficace.",
      en: 'Categorizing stakeholders makes it possible to identify their expectations and organize alignment in a targeted way. Treating everyone alike or only the most visible is ineffective.',
    },
  },
  {
    id: 'xy22',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-05',
    question: {
      fr: "L'équipe commerciale veut sortir une fonctionnalité avant un salon ; l'équipe conformité exige trois contrôles avant toute mise en production. Les deux ont une forte influence et ne s'écoutent plus. Que doit faire le chef de projet ?",
      en: 'The sales team wants a feature out before a trade show; the compliance team requires three checks before any release. Both are highly influential and no longer listen to each other. What should the project manager do?',
    },
    options: [
      { fr: "Donner raison à celle qui génère le plus de revenus", en: 'Side with the one generating the most revenue' },
      { fr: "Faciliter une discussion commune pour exposer besoins, contraintes et options", en: "Facilitate a joint discussion to lay out needs, constraints and options" },
      { fr: "Demander à chaque équipe de faire un compromis d'office, sans analyser les enjeux de chacune", en: "Ask each team to compromise outright, without analyzing each one’s stakes" },
      { fr: "Escalader immédiatement à la direction générale", en: 'Immediately escalate to general management' },
    ],
    correct: 1,
    explanation: {
      fr: "Aligner des attentes divergentes passe par la facilitation d'échanges où besoins, contraintes et options sont mis sur la table, en gardant les objectifs du projet comme référence. Trancher ou escalader d'emblée court-circuite l'alignement.",
      en: 'Aligning diverging expectations goes through facilitated exchanges where needs, constraints and options are put on the table, keeping project objectives as the reference. Deciding or escalating at once short-circuits alignment.',
    },
  },
  {
    id: 'xy23',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-05',
    question: {
      fr: "Une directrice métier, nouvelle dans une transformation agile, hésite à déléguer des décisions au product owner et exprime des craintes. Quelle action exploite le mieux une opportunité de mentorat ?",
      en: 'A business director, new to an agile transformation, hesitates to delegate decisions to the product owner and voices concerns. Which action best uses a mentoring opportunity?',
    },
    options: [
      { fr: "L'envoyer en formation générale sur l'agilité sans suivi", en: 'Send her to general agile training with no follow-up' },
      { fr: "Lui imposer la nouvelle gouvernance en indiquant qu'elle finira par s'y habituer avec le temps", en: "Impose the new governance, saying she will eventually get used to it with time" },
      { fr: "Éviter le sujet pour ne pas la braquer", en: 'Avoid the subject so as not to antagonize her' },
      { fr: "Organiser des échanges réguliers avec un pair expérimenté de l'agilité", en: "Set up regular exchanges with an agile-experienced peer" },
    ],
    correct: 3,
    explanation: {
      fr: "Le mentorat par un pair expérimenté crée un espace de confiance pour traiter des craintes concrètes. Une formation sans suivi, l'imposition ou l'évitement ne facilitent pas l'alignement.",
      en: 'Mentoring by an experienced peer creates a trusted space to address concrete concerns. Training with no follow-up, imposition or avoidance does not facilitate alignment.',
    },
  },
  {
    id: 'xy24',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Le comité de direction se plaint de rapports « trop techniques » alors que le sponsor réclame des chiffres de bénéfices. Quelle première démarche respecte les exigences en matière de rapports ?",
      en: 'The executive committee complains of “too technical” reports while the sponsor wants benefit figures. Which first step respects reporting requirements?',
    },
    options: [
      { fr: "Raccourcir tous les rapports sans consulter personne", en: 'Shorten all reports without consulting anyone' },
      { fr: "Rédiger un seul rapport très détaillé pour contenter tout le monde, quel que soit le destinataire", en: "Write a single very detailed report to please everyone, whoever the recipient" },
      { fr: "Comprendre leurs besoins d'information et adapter les rapports", en: "Understand their information needs and tailor the reports" },
      { fr: "Continuer ainsi : les rapports sont complets", en: 'Carry on as is: the reports are complete' },
    ],
    correct: 2,
    explanation: {
      fr: "On comprend d'abord les exigences de chaque destinataire (contenu, niveau de détail, fréquence), puis on crée des rapports conformes à leurs attentes. Raccourcir au hasard ou tout détailler ne répond à aucun besoin précis.",
      en: 'First understand each recipient’s requirements (content, level of detail, frequency), then build reports that meet their expectations. Cutting at random or detailing everything meets no specific need.',
    },
  },
  {
    id: 'xy25',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-08',
    question: {
      fr: "La gouvernance de l'organisation exige un rapport mensuel normalisé pour tous les projets, alors que l'équipe agile du projet produit déjà des indicateurs de flux en continu. Que doit faire le chef de projet ?",
      en: 'The organization’s governance requires a standardized monthly report for all projects, whereas the project’s agile team already produces continuous flow metrics. What should the project manager do?',
    },
    options: [
      { fr: "Ignorer l'exigence : les indicateurs de flux suffisent", en: 'Ignore the requirement: flow metrics are enough' },
      { fr: "Obliger l'équipe à abandonner ses indicateurs de flux", en: 'Force the team to drop its flow metrics' },
      { fr: "Alimenter le rapport normalisé depuis les données de flux de l'équipe", en: "Feed the standardized report from the team’s flow data" },
      { fr: "Produire deux rapports distincts, saisis à la main chaque mois par le chef de projet", en: "Produce two distinct reports, entered by hand each month by the project manager" },
    ],
    correct: 2,
    explanation: {
      fr: "Soutenir les processus de rapport et de gouvernance, c'est répondre à l'exigence en réutilisant les données existantes, sans alourdir l'équipe ni ignorer le cadre.",
      en: 'Supporting reporting and governance processes means meeting the requirement by reusing existing data, without burdening the team or ignoring the framework.',
    },
  },
  {
    id: 'xy26',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Les partenaires externes d'un projet hybride se plaignent de ne pas savoir si leurs retours sont pris en compte. Quelle pratique de communication installe le mieux une boucle de retour d'information ?",
      en: 'External partners on a hybrid project complain they do not know whether their feedback is taken into account. Which communication practice best sets up a feedback loop?',
    },
    options: [
      { fr: "Un point régulier où chaque retour reçoit une réponse motivée, partagée avec tous", en: "A regular point where each piece of feedback gets a reasoned reply, shared with all" },
      { fr: "Une boîte à idées dont le contenu n'est consulté qu'à la clôture du projet, avec un bilan global", en: "A suggestion box whose content is read only at project closure, with an overall review" },
      { fr: "Un courriel unique de remerciements à chaque trimestre", en: 'A single thank-you email each quarter' },
      { fr: "Aucune action : les partenaires doivent faire confiance à l'équipe", en: 'No action: partners must trust the team' },
    ],
    correct: 0,
    explanation: {
      fr: "Une boucle de retour d'information se ferme lorsque chaque retour reçoit une réponse visible et motivée. Une boîte à idées lue tard ou un simple merci n'établissent pas cette boucle.",
      en: 'A feedback loop closes when each piece of feedback gets a visible, reasoned reply. A suggestion box read late or a mere thank-you does not establish it.',
    },
  },
  {
    id: 'xy27',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Dans un projet réparti, les décisions se prennent en messages privés et plusieurs membres découvrent tard des changements qui les concernent. Quelle pratique favorise le mieux transparence et collaboration ?",
      en: 'On a distributed project, decisions are made in private messages and several members discover late the changes that affect them. Which practice best promotes transparency and collaboration?',
    },
    options: [
      { fr: "Interdire les messages privés dans toute l'organisation", en: 'Ban private messages across the whole organization' },
      { fr: "Convenir de canaux partagés et visibles pour les décisions et leur historique", en: "Agree on shared, visible channels for decisions and their history" },
      { fr: "Envoyer un résumé mensuel par courriel à la direction", en: 'Send a monthly summary by email to management' },
      { fr: "Désigner une personne qui tient seule la liste des décisions et la communique sur demande", en: "Designate one person who keeps the list of decisions alone and shares it on request" },
    ],
    correct: 1,
    explanation: {
      fr: "La transparence s'obtient en rendant les décisions et leur historique visibles dans des canaux partagés. Une interdiction générale, un résumé tardif ou un dépositaire unique ne résolvent pas l'asymétrie d'information.",
      en: 'Transparency comes from making decisions and their history visible in shared channels. A blanket ban, a late summary or a single custodian does not fix information asymmetry.',
    },
  },

  // ───────────────────────── Processus ─────────────────────────
  {
    id: 'xy28',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-01',
    question: {
      fr: "Un projet associe un équipement matériel à longs délais de commande et un logiciel dont les besoins évoluent. Quelle stratégie d'exécution le chef de projet doit-il recommander ?",
      en: 'A project combines hardware with long lead times and software whose needs evolve. Which execution strategy should the project manager recommend?',
    },
    options: [
      { fr: "Une approche hybride : prédictif pour le matériel, itératif pour le logiciel", en: "A hybrid approach: predictive for hardware, iterative for software" },
      { fr: "Une approche entièrement prédictive pour conserver un plan unique", en: 'A fully predictive approach to keep a single plan' },
      { fr: "Une approche entièrement agile, y compris pour la commande du matériel à longs délais", en: "A fully agile approach, including ordering the long-lead hardware" },
      { fr: "Laisser chaque équipe choisir sa méthode sans lien avec les autres", en: 'Let each team choose its method with no link to the others' },
    ],
    correct: 0,
    explanation: {
      fr: "Les éléments à longs délais et peu évolutifs se planifient en prédictif, ceux dont les besoins changent se livrent par itérations : l'approche hybride, avec des points de synchronisation, répond à la nature du projet.",
      en: 'Long-lead, stable elements are planned predictively, while those whose needs change are delivered iteratively: the hybrid approach, with synchronization points, fits the project’s nature.',
    },
  },
  {
    id: 'xy29',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-01',
    question: {
      fr: "Trois équipes ont chacune préparé leur plan (livraison, ressources, qualité). Une fois consolidés, le chef de projet remarque que la mise en production dépend d'un composant qu'aucun plan ne prévoit. Quelle pratique de planification a permis de le découvrir ?",
      en: 'Three teams each prepared their plan (delivery, resources, quality). Once consolidated, the project manager notices that go-live depends on a component no plan covers. Which planning practice made this discoverable?',
    },
    options: [
      { fr: "La lecture séparée de chaque plan par son propriétaire", en: 'Each plan being read separately by its owner' },
      { fr: "Évaluer les plans consolidés pour repérer dépendances et lacunes", en: "Evaluate the consolidated plans to spot dependencies and gaps" },
      { fr: "Le gel des plans après la première approbation", en: 'Freezing the plans after first approval' },
      { fr: "Le recours à un modèle de plan standard de l'organisation, rempli par chaque équipe", en: "Using the organization’s standard plan template, filled in by each team" },
    ],
    correct: 1,
    explanation: {
      fr: "Évaluer les plans consolidés fait apparaître les dépendances, les lacunes et les incohérences que chaque plan isolé ne montre pas.",
      en: 'Evaluating consolidated plans reveals the dependencies, gaps and inconsistencies that each isolated plan does not show.',
    },
  },
  {
    id: 'xy30',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "Deux options de livraison divisent l'équipe : sortir par petits lots chaque semaine ou en deux grandes versions. Qu'est-ce qui permet le mieux de décider de façon éclairée ?",
      en: 'Two delivery options divide the team: releasing small batches every week or two large releases. What best allows an informed decision?',
    },
    options: [
      { fr: "L'opinion du membre le plus ancien", en: 'The opinion of the longest-serving member' },
      { fr: "Un vote à main levée sans autre information", en: 'A show-of-hands vote with no other information' },
      { fr: "La méthode utilisée par le projet précédent, qui avait donné des résultats corrects", en: "The method used by the previous project, which had given decent results" },
      { fr: "Des données : délais de cycle, défauts, retours des utilisateurs", en: "Data: cycle times, defects, user feedback" },
    ],
    correct: 3,
    explanation: {
      fr: "Collecter et analyser des données (délais de cycle, défauts, retours, capacité) fonde une décision éclairée. L'ancienneté, le vote seul ou l'habitude ne le font pas.",
      en: 'Collecting and analyzing data (cycle times, defects, feedback, capacity) grounds an informed decision. Seniority, a bare vote or habit does not.',
    },
  },
  {
    id: 'xy31',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Un projet de portail client prévoit une livraison unique dans douze mois. Les analyses montrent que 60 % de la valeur viennent de trois fonctions simples. Quelle option livre de la valeur le plus tôt tout en limitant le risque ?",
      en: 'A customer-portal project plans a single delivery in twelve months. Analysis shows 60% of the value comes from three simple functions. Which option delivers value earliest while limiting risk?',
    },
    options: [
      { fr: "Maintenir la livraison unique : elle évite les perturbations liées aux mises en production successives", en: "Keep the single delivery: it avoids disruption from successive releases" },
      { fr: "Livrer d'abord les fonctions à forte valeur, puis ajuster selon les retours", en: "Deliver the high-value functions first, then adjust based on feedback" },
      { fr: "Livrer en premier les fonctions les plus faciles pour rassurer l'équipe", en: 'Deliver the easiest functions first to reassure the team' },
      { fr: "Retarder le lancement jusqu'à ce que toutes les fonctions soient prêtes", en: 'Delay launch until all functions are ready' },
    ],
    correct: 1,
    explanation: {
      fr: "Évaluer les opportunités de créer de la valeur de façon incrémentielle : livrer tôt ce qui en apporte le plus, recueillir des retours et réorienter. Une livraison unique tardive repousse la valeur et concentre le risque.",
      en: 'Assess opportunities to create value incrementally: deliver early what brings the most, gather feedback and adjust. A single late delivery postpones value and concentrates risk.',
    },
  },
  {
    id: 'xy32',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-02',
    question: {
      fr: "À la fin de l'affinage du backlog, le product owner et trois directions pensent chacun que l'épopée « Facturation » couvre un périmètre différent. Que doit faire le chef de projet ?",
      en: 'At the end of backlog refinement, the product owner and three directorates each think the “Billing” epic covers a different scope. What should the project manager do?',
    },
    options: [
      { fr: "Laisser chaque direction conserver sa définition jusqu'à la revue de sprint", en: 'Let each directorate keep its own definition until the sprint review' },
      { fr: "Obtenir l'accord des parties prenantes sur le périmètre, puis décomposer", en: "Obtain stakeholder agreement on the scope, then break it down" },
      { fr: "Faire rédiger les stories par l'équipe de développement seule", en: 'Have the development team write the stories alone' },
      { fr: "Réduire l'épopée à son plus petit dénominateur commun sans consulter les directions concernées", en: "Cut the epic down to its lowest common denominator without consulting the directorates concerned" },
    ],
    correct: 1,
    explanation: {
      fr: "Obtenir l'accord des parties prenantes sur le périmètre précède sa décomposition en éléments livrables. Décomposer sur une compréhension divergente multiplie les malentendus.",
      en: 'Obtaining stakeholder agreement on scope comes before breaking it down into deliverable items. Decomposing on a divergent understanding multiplies misunderstandings.',
    },
  },
  {
    id: 'xy33',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Une équipe de rénovation doit livrer sa phase en même temps qu'une opération de maintenance planifiée par le service des opérations, qui mobilise le même matériel. Quelle pratique d'échéancier est la plus appropriée ?",
      en: 'A renovation team must deliver its phase at the same time as a maintenance operation planned by operations, using the same equipment. Which scheduling practice is most appropriate?',
    },
    options: [
      { fr: "Maintenir le planning du projet et laisser les opérations s'adapter", en: 'Keep the project schedule and let operations adapt' },
      { fr: "Coordonner l'échéancier avec les opérations et les autres projets", en: "Coordinate the schedule with operations and other projects" },
      { fr: "Mettre en pause le projet jusqu'à la fin de la maintenance prévue par les opérations", en: "Pause the project until the maintenance planned by operations is finished" },
      { fr: "Réserver le matériel au projet sans en informer les opérations", en: 'Reserve the equipment for the project without informing operations' },
    ],
    correct: 1,
    explanation: {
      fr: "Un échéancier se coordonne avec les autres projets et les opérations. Imposer son planning, suspendre ou s'approprier du matériel crée des conflits plus coûteux.",
      en: 'A schedule is coordinated with other projects and operations. Imposing it, pausing or appropriating equipment creates costlier conflicts.',
    },
  },
  {
    id: 'xy34',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "Une équipe agile estime en points d'effort. Le PMO souhaite des dates fermes pour un jalon contractuel dans 5 mois. Que doit faire le chef de projet pour construire un échéancier crédible ?",
      en: 'An agile team estimates in effort points. The PMO wants firm dates for a contractual milestone in 5 months. What should the project manager do to build a credible schedule?',
    },
    options: [
      { fr: "Convertir les points en heures au taux de 1 point pour 4 heures, puis figer toutes les dates", en: "Convert points into hours at 1 point for 4 hours, then freeze all the dates" },
      { fr: "Refuser de donner une date : l'agilité ne permet pas de prévoir", en: 'Refuse to give a date: agility does not allow forecasting' },
      { fr: "Construire une prévision à partir de la vélocité, avec une fourchette qui s'affine", en: "Build a forecast from velocity, with a range that narrows" },
      { fr: "Demander à l'équipe d'estimer en jours-homme tous les éléments avant de commencer", en: 'Ask the team to estimate every item in person-days before starting' },
    ],
    correct: 2,
    explanation: {
      fr: "Les données historiques (vélocité) et le backlog restant permettent une prévision probabiliste, communiquée avec une fourchette qui se précise. Convertir arbitrairement ou refuser de s'engager ne répondent pas au besoin.",
      en: 'Historical data (velocity) and the remaining backlog allow a probabilistic forecast, communicated with a narrowing range. Arbitrary conversion or refusing to commit does not meet the need.',
    },
  },
  {
    id: 'xy35',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Dans un projet hybride, le matériel est suivi par la valeur acquise et le logiciel par des burnups. Le comité de direction veut une vue unique de l'état du projet. Que doit faire le chef de projet ?",
      en: 'On a hybrid project, hardware is tracked with earned value and software with burnups. The steering committee wants a single view of project status. What should the project manager do?',
    },
    options: [
      { fr: "Remplacer les burnups par la valeur acquise pour tout le projet", en: 'Replace burnups with earned value for the whole project' },
      { fr: "Présenter les deux séries de données séparément, sans aucune synthèse pour le comité de direction", en: "Present both data sets separately, with no synthesis for the steering committee" },
      { fr: "Se limiter aux indicateurs du matériel, plus faciles à chiffrer", en: 'Limit reporting to hardware indicators, easier to quantify' },
      { fr: "Définir des métriques communes et réconcilier les deux sources", en: "Define common metrics and reconcile the two sources" },
    ],
    correct: 3,
    explanation: {
      fr: "Développer les métriques, l'analyse et la réconciliation du projet consiste à rapprocher des sources hétérogènes en indicateurs communs. Imposer une seule méthode ou juxtaposer les données ne produit pas la vue unique demandée.",
      en: 'Developing project metrics, analysis and reconciliation means bringing heterogeneous sources together into common indicators. Imposing one method or juxtaposing data does not produce the single view requested.',
    },
  },

  // ───────────────────────── Environnement commercial ─────────────────────────
  {
    id: 'xy36',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-01',
    question: {
      fr: "Au lancement d'un projet, le sponsor et le chef de projet ne s'accordent pas sur ce qui fera dire que le projet est réussi. Quelle démarche relève de la mise en place de la gouvernance ?",
      en: 'At project launch, the sponsor and project manager disagree on what will make the project a success. Which action belongs to setting up governance?',
    },
    options: [
      { fr: "Attendre la clôture pour définir la réussite avec le recul nécessaire sur les résultats obtenus", en: "Wait until closure to define success with the necessary hindsight on the results obtained" },
      { fr: "Définir avec le sponsor des métriques de réussite précises et les consigner", en: "Define precise success metrics with the sponsor and record them" },
      { fr: "Retenir uniquement le respect du budget comme critère", en: 'Retain only budget compliance as the criterion' },
      { fr: "Laisser chaque partie prenante juger selon sa propre perception", en: 'Let each stakeholder judge by their own perception' },
    ],
    correct: 1,
    explanation: {
      fr: "Définir les métriques de réussite fait partie de la gouvernance : elles sont convenues d'emblée, consignées et couvrent la valeur, pas seulement le budget.",
      en: 'Defining success metrics is part of governance: they are agreed up front, recorded and cover value, not just budget.',
    },
  },
  {
    id: 'xy37',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-01',
    question: {
      fr: "Un projet de modernisation n'a défini aucun seuil au-delà duquel un écart doit être remonté. L'équipe hésite à alerter, le sponsor se plaint d'être prévenu trop tard. Que doit faire le chef de projet ?",
      en: 'A modernization project has defined no threshold beyond which a variance must be escalated. The team hesitates to alert, and the sponsor complains of being told too late. What should the project manager do?',
    },
    options: [
      { fr: "Alerter à chaque petit écart pour ne rien cacher au sponsor ni aux membres du comité", en: "Alert on every small variance so as not to hide anything from the sponsor or committee members" },
      { fr: "Déterminer avec la gouvernance des voies d'escalade et des seuils, puis les communiquer", en: "Determine escalation paths and thresholds with governance, then communicate them" },
      { fr: "N'alerter qu'à la fin du projet, dans le rapport de clôture", en: 'Alert only at project end, in the closure report' },
      { fr: "Laisser chaque membre décider de ce qui mérite une alerte", en: 'Let each member decide what deserves an alert' },
    ],
    correct: 1,
    explanation: {
      fr: "Les voies d'escalade et les seuils de gouvernance sont définis à l'avance avec la gouvernance, puis communiqués. Sans eux, on alerte trop ou trop tard.",
      en: 'Escalation paths and governance thresholds are defined in advance with governance, then communicated. Without them, people alert too much or too late.',
    },
  },
  {
    id: 'xy38',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-03',
    question: {
      fr: "Un client a déposé une demande de changement il y a trois semaines et n'a eu aucune nouvelle. Il s'impatiente et menace de la contourner. Quelle responsabilité du chef de projet a été négligée ?",
      en: 'A customer filed a change request three weeks ago and has heard nothing. They are growing impatient and threaten to bypass it. Which of the project manager’s responsibilities was neglected?',
    },
    options: [
      { fr: "Rédiger un nouveau plan de communication pour l'ensemble de l'organisation et de ses filiales", en: "Writing a new communications plan for the whole organization and its subsidiaries" },
      { fr: "Communiquer l'état des changements proposés à ceux qui les ont demandés", en: "Communicating the status of proposed changes to those who requested them" },
      { fr: "Approuver la demande sans analyse pour éviter le conflit", en: 'Approving the request without analysis to avoid conflict' },
      { fr: "Supprimer la demande du registre des changements", en: 'Deleting the request from the change log' },
    ],
    correct: 1,
    explanation: {
      fr: "Le processus de changement inclut la communication de l'état des changements proposés. Sans retour, les demandeurs contournent le processus. Approuver sans analyse ou supprimer n'est pas une réponse.",
      en: 'The change process includes communicating the status of proposed changes. Without feedback, requesters bypass the process. Approving without analysis or deleting is not an answer.',
    },
  },
  {
    id: 'xy39',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-03',
    question: {
      fr: "Un changement a été approuvé et mis en œuvre : l'équipe a modifié une interface. Trois mois plus tard, le support utilise une documentation obsolète et les tests échouent. Quelle étape du processus de changement a été oubliée ?",
      en: 'A change was approved and implemented: the team modified an interface. Three months later, support uses outdated documentation and tests fail. Which step of the change process was missed?',
    },
    options: [
      { fr: "La demande initiale du changement", en: 'The initial change request' },
      { fr: "L'analyse d'impact préalable", en: 'The prior impact analysis' },
      { fr: "La mise à jour de la documentation du projet pour refléter le changement", en: "Updating the project documentation to reflect the change" },
      { fr: "La clôture administrative du projet et la libération des ressources qui lui étaient affectées", en: "The project’s administrative closure and the release of the resources assigned to it" },
    ],
    correct: 2,
    explanation: {
      fr: "Après l'approbation et la mise en œuvre d'un changement, la documentation du projet doit être mise à jour pour le refléter. Oublier cette étape crée des écarts entre la réalité et les références.",
      en: 'After a change is approved and implemented, project documentation must be updated to reflect it. Missing this step creates gaps between reality and references.',
    },
  },
  {
    id: 'xy40',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-03',
    question: {
      fr: "Dans une équipe agile, une demande de changement majeure vient d'être approuvée par le comité. Comment le chef de projet doit-il la mettre en œuvre ?",
      en: 'On an agile team, a major change request has just been approved by the committee. How should the project manager implement it?',
    },
    options: [
      { fr: "L'insérer dans le sprint en cours, sans en informer le product owner ni les autres membres", en: "Insert it into the current sprint, without informing the product owner or other members" },
      { fr: "L'ignorer : l'agilité ne reconnaît pas les comités", en: 'Ignore it: agility does not recognize committees' },
      { fr: "La traduire en éléments de backlog priorisés avec le PO et mettre à jour les références", en: "Translate it into backlog items prioritized with the PO and update the baselines" },
      { fr: "Arrêter le sprint et recommencer tout le planning", en: 'Stop the sprint and redo the entire planning' },
    ],
    correct: 2,
    explanation: {
      fr: "Un changement approuvé est mis en œuvre en le traduisant en travail priorisé avec le product owner, puis en mettant à jour les références. Le glisser dans le sprint ou tout arrêter désorganise l'équipe.",
      en: 'An approved change is implemented by translating it into prioritized work with the product owner, then updating references. Slipping it into the sprint or stopping everything disrupts the team.',
    },
  },
  {
    id: 'xy41',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-05',
    question: {
      fr: "Un risque de dépendance à un fournisseur unique est passé de « moyen » à « élevé » ce mois-ci. Le sponsor et l'équipe n'en sont pas informés. Quelle pratique de gestion des risques est défaillante ?",
      en: 'A single-supplier dependency risk went from “medium” to “high” this month. Neither the sponsor nor the team has been told. Which risk-management practice is failing?',
    },
    options: [
      { fr: "L'identification initiale des risques", en: 'Initial risk identification' },
      { fr: "La communication de l'état et de l'impact des risques aux parties prenantes", en: "Communicating risk status and impact to stakeholders" },
      { fr: "Le choix du fournisseur unique, décidé lors de la phase de lancement du projet", en: "The choice of the single supplier, made during the project launch phase" },
      { fr: "La clôture du registre des risques", en: 'Closing the risk register' },
    ],
    correct: 1,
    explanation: {
      fr: "Suivre un risque suppose de communiquer son évolution et son impact aux parties prenantes concernées, avec les actions en cours. Ici le risque est connu mais pas partagé.",
      en: 'Monitoring a risk means communicating its evolution and impact to the stakeholders concerned, with ongoing actions. Here the risk is known but not shared.',
    },
  },
  {
    id: 'xy42',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-05',
    question: {
      fr: "Une équipe agile tient un registre de risques que personne ne consulte, tandis que le backlog est revu chaque semaine. Comment le chef de projet peut-il intégrer la gestion des risques à la façon de travailler de l'équipe ?",
      en: 'An agile team keeps a risk register nobody consults, while the backlog is reviewed weekly. How can the project manager integrate risk management into the team’s way of working?',
    },
    options: [
      { fr: "Supprimer le registre : l'agilité n'a pas besoin de gérer les risques", en: 'Delete the register: agility does not need risk management' },
      { fr: "Rendre les réponses aux risques visibles dans le backlog et les revoir régulièrement", en: "Make risk responses visible in the backlog and review them regularly" },
      { fr: "Confier la mise à jour du registre à un stagiaire une fois par trimestre, en fin de période", en: "Assign register updates to an intern once a quarter, at the end of the period" },
      { fr: "Garder le registre à part, réservé aux audits", en: 'Keep the register separate, reserved for audits' },
    ],
    correct: 1,
    explanation: {
      fr: "Exécuter le plan de gestion des risques dans un cadre agile revient à intégrer les réponses au backlog et à les revoir régulièrement. Un registre isolé ou rarement mis à jour reste inutile.",
      en: 'Executing the risk plan in an agile setting means integrating responses into the backlog and reviewing them regularly. An isolated or rarely updated register stays useless.',
    },
  },
  {
    id: 'xy43',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-02',
    question: {
      fr: "Une équipe hybride livre un logiciel de santé soumis à des exigences réglementaires. Quel dispositif intègre le mieux la conformité au rythme itératif de l'équipe ?",
      en: 'A hybrid team delivers health software subject to regulatory requirements. Which arrangement best integrates compliance into the team’s iterative pace?',
    },
    options: [
      { fr: "Un audit de conformité unique avant la mise en production", en: 'A single compliance audit before release' },
      { fr: "Des critères de conformité dans la définition de terminé et des contrôles à chaque itération", en: "Compliance criteria in the definition of done and checks each iteration" },
      { fr: "La conformité traitée par un service externe qui ne rencontre jamais l'équipe pendant le projet", en: "Compliance handled by an external department that never meets the team during the project" },
      { fr: "Un rapport de conformité rédigé de mémoire à la fin du projet", en: 'A compliance report written from memory at project end' },
    ],
    correct: 1,
    explanation: {
      fr: "Utiliser des techniques qui soutiennent la conformité, comme des critères dans la définition de terminé et des contrôles itératifs avec preuves, évite de découvrir les écarts à la fin.",
      en: 'Using techniques that support compliance, such as criteria in the definition of done and iterative checks with evidence, avoids discovering gaps at the end.',
    },
  },
  {
    id: 'xy44',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "À la revue d'itération, un client interne exprime sa frustration : les fonctionnalités livrées sont conformes au backlog, mais ne répondent plus à son besoin, qui a évolué. Que doit faire le chef de projet ?",
      en: 'At the iteration review, an internal customer voices frustration: delivered features match the backlog but no longer meet their need, which has evolved. What should the project manager do?',
    },
    options: [
      { fr: "Rappeler que le backlog a été approuvé et que l'équipe a livré ce qui avait été convenu", en: "Remind them that the backlog was approved and that the team delivered what had been agreed" },
      { fr: "Comprendre l'évolution de ses attentes et ajuster le backlog avec le PO", en: "Understand how their expectations evolved and adjust the backlog with the PO" },
      { fr: "Promettre de tout reprendre dans la prochaine itération", en: 'Promise to redo everything in the next iteration' },
      { fr: "Transférer la plainte au service qualité", en: 'Pass the complaint to the quality department' },
    ],
    correct: 1,
    explanation: {
      fr: "Gérer les attentes consiste à aligner et maintenir les résultats sur celles du client, même quand elles évoluent : on les comprend, on ajuste le backlog et on vérifie. Se retrancher derrière l'approbation ou sur-promettre aggrave l'écart.",
      en: 'Managing expectations means aligning and keeping results on the customer’s, even when they evolve: understand them, adjust the backlog and verify. Hiding behind approval or over-promising widens the gap.',
    },
  },
  {
    id: 'xy45',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-04',
    question: {
      fr: "Un chef de projet doit adapter sa communication à trois publics : développeurs, utilisateurs métier et direction. Quelle approche respecte le mieux les besoins de chacun ?",
      en: 'A project manager must adapt communication to three audiences: developers, business users and management. Which approach best respects each one’s needs?',
    },
    options: [
      { fr: "Un message unique et identique, pour garantir la cohérence", en: 'A single, identical message, to ensure consistency' },
      { fr: "Adapter détail, vocabulaire et canal à chaque public, avec un fond cohérent", en: "Adapt detail, vocabulary and channel to each audience, with consistent substance" },
      { fr: "Le canal le plus rapide pour tous, quel que soit le public", en: 'The fastest channel for all, whatever the audience' },
      { fr: "Laisser chaque public chercher l'information voulue dans l'outil de suivi, à son rythme", en: "Let each audience look for the information it wants in the tracking tool, at its own pace" },
    ],
    correct: 1,
    explanation: {
      fr: "Analyser et adapter la communication aux besoins des parties prenantes : détail, vocabulaire et canal selon le public, avec un fond cohérent. Un message unique ou un canal unique ne sert aucun public précisément.",
      en: 'Analyze and adapt communication to stakeholder needs: detail, vocabulary and channel per audience, with consistent substance. A single message or channel serves no audience precisely.',
    },
  },
  {
    id: 'xy46',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-04',
    question: {
      fr: "Après un changement de direction, plusieurs nouvelles parties prenantes remettent en cause des décisions du projet. Le chef de projet doit les entraîner vers les objectifs. Quelle démarche installe le mieux la confiance et l'influence nécessaires ?",
      en: 'After a leadership change, several new stakeholders challenge project decisions. The project manager must bring them toward the objectives. Which approach best builds the trust and influence needed?',
    },
    options: [
      { fr: "Rappeler leur place dans l'organigramme et l'autorité du sponsor sur les décisions du projet", en: "Remind them of their place in the org chart and the sponsor’s authority over project decisions" },
      { fr: "Les rencontrer, écouter leurs priorités et les associer aux décisions", en: "Meet them, listen to their priorities and involve them in decisions" },
      { fr: "Les informer par écrit des décisions déjà prises, sans discussion", en: 'Inform them in writing of decisions already made, with no discussion' },
      { fr: "Éviter les nouvelles parties prenantes jusqu'à ce qu'elles se calment", en: 'Avoid the new stakeholders until they calm down' },
    ],
    correct: 1,
    explanation: {
      fr: "La confiance et l'influence se construisent par l'écoute, la transparence et l'association aux décisions, pas par l'autorité, la communication à sens unique ou l'évitement.",
      en: 'Trust and influence are built through listening, transparency and involvement in decisions, not through authority, one-way communication or avoidance.',
    },
  },
  {
    id: 'xy47',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Une équipe agile distribuée perd régulièrement du temps parce que les décisions techniques ne sont connues que de ceux qui étaient présents en réunion. Quelle pratique crée un environnement propice au transfert des connaissances ?",
      en: 'A distributed agile team regularly loses time because technical decisions are known only to those present in the meeting. Which practice creates an environment conducive to knowledge transfer?',
    },
    options: [
      { fr: "Tenir les réunions à un horaire fixe, sans enregistrement ni compte rendu pour les absents", en: "Hold meetings at a fixed time, with no recording or minutes for those absent" },
      { fr: "Consigner les décisions et leur contexte dans un journal partagé", en: "Record decisions and their context in a shared log" },
      { fr: "Demander à chacun de retenir les décisions qui le concernent", en: 'Ask everyone to remember the decisions that concern them' },
      { fr: "Réduire le nombre de réunions pour limiter les décisions", en: 'Cut the number of meetings to limit decisions' },
    ],
    correct: 1,
    explanation: {
      fr: "Un journal de décisions partagé, avec contexte, rend la connaissance accessible à tous et réutilisable. S'en remettre à la mémoire de chacun ou à la présence en réunion la perd.",
      en: 'A shared decision log, with context, makes knowledge accessible to everyone and reusable. Relying on individual memory or meeting presence loses it.',
    },
  },
  {
    id: 'xy48',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-01',
    question: {
      fr: "Après deux mois, les objectifs de l'organisation ont évolué mais l'équipe continue à citer l'ancienne vision du projet. Quelle action du chef de projet maintient la vision à jour ?",
      en: 'After two months, the organization’s objectives have evolved but the team still cites the project’s old vision. Which project manager action keeps the vision up to date?',
    },
    options: [
      { fr: "Laisser la vision inchangée pour assurer la stabilité de l'équipe pendant la période de transition", en: "Leave the vision unchanged to ensure team stability during the transition period" },
      { fr: "Réviser la vision avec les parties prenantes clés, puis la republier", en: "Revise the vision with key stakeholders, then republish it" },
      { fr: "Demander à l'équipe de deviner la nouvelle direction", en: 'Ask the team to guess the new direction' },
      { fr: "Remplacer la vision par un simple calendrier de livraison", en: 'Replace the vision with a simple delivery calendar' },
    ],
    correct: 1,
    explanation: {
      fr: "Maintenir la vision à jour implique de la réviser avec les parties prenantes clés quand le contexte évolue, puis de la communiquer et de la promouvoir. L'inertie ou la devinette laissent l'équipe sans direction partagée.",
      en: 'Keeping the vision up to date means revising it with key stakeholders when context changes, then communicating and promoting it. Inertia or guesswork leaves the team without shared direction.',
    },
  },
  {
    id: 'xy49',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-04',
    question: {
      fr: "Les besoins exprimés par les utilisateurs d'une plateforme, les attentes du sponsor et les objectifs du projet divergent sur trois points. L'équipe agile avance sur la base des demandes les plus récentes. Que doit faire le chef de projet ?",
      en: 'Users’ stated needs, the sponsor’s expectations and the project objectives diverge on three points. The agile team is moving ahead on the most recent requests. What should the project manager do?',
    },
    options: [
      { fr: "Laisser l'équipe continuer : les demandes les plus récentes reflètent la réalité du terrain", en: "Let the team continue: the most recent requests reflect the reality on the ground" },
      { fr: "Confronter besoins, attentes et objectifs avec les parties prenantes avant d'engager le travail", en: "Confront needs, expectations and objectives with stakeholders before committing work" },
      { fr: "Appliquer les objectifs du projet à la lettre en écartant les besoins qui s'en éloignent trop", en: "Apply the project objectives to the letter, dismissing needs that stray too far from them" },
      { fr: "Demander au sponsor de trancher seul les trois points, sans consulter les utilisateurs concernés", en: "Ask the sponsor to decide the three points alone, without consulting the users concerned" },
    ],
    correct: 1,
    explanation: {
      fr: "Optimiser l'alignement entre besoins, attentes et objectifs suppose de les confronter avec les parties prenantes avant d'engager le travail. Suivre la dernière demande, appliquer les objectifs sans écoute ou laisser le sponsor décider seul crée un écart ailleurs.",
      en: 'Optimizing alignment between needs, expectations and objectives means confronting them with stakeholders before committing work. Following the latest request, applying objectives without listening or letting the sponsor decide alone creates a gap elsewhere.',
    },
  },
  {
    id: 'xy50',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-04',
    question: {
      fr: "Pour exécuter le plan d'implication des parties prenantes d'un projet hybride, le chef de projet constate que les actions prévues (démonstrations, ateliers, points individuels) n'ont pas été lancées depuis deux mois. Que doit-il faire ?",
      en: 'To execute the stakeholder engagement plan of a hybrid project, the project manager finds that planned actions (demos, workshops, one-to-ones) have not been launched for two months. What should they do?',
    },
    options: [
      { fr: "Réviser le plan pour y retirer les actions qui n'ont pas été réalisées jusqu'ici", en: "Revise the plan to remove the actions that have not been carried out so far" },
      { fr: "Replanifier les actions avec responsables et dates, puis suivre leur effet", en: "Replan the actions with owners and dates, then track their effect" },
      { fr: "Attendre que les parties prenantes réclament elles-mêmes ces échanges avec l'équipe", en: "Wait for stakeholders to ask for these exchanges with the team themselves" },
      { fr: "Remplacer ces actions par un courriel mensuel adressé à toutes les parties prenantes à la fois", en: "Replace these actions with a monthly email sent to all stakeholders at once" },
    ],
    correct: 1,
    explanation: {
      fr: "Exécuter le plan d'implication signifie mener les actions prévues, avec des responsables et des dates, et mesurer leur effet. Retirer les actions, attendre ou diluer l'engagement dans un courriel général ne fait pas évoluer l'engagement.",
      en: 'Executing the engagement plan means carrying out the planned actions, with owners and dates, and measuring their effect. Removing actions, waiting or diluting engagement in a general email does not move engagement.',
    },
  },
]

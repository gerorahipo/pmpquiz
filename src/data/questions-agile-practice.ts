import type { Question } from '../types'

/**
 * Agile practitioner batch (xj01–xj45), written from a topic checklist of
 * practice-exam themes: estimation & forecasting, ceremonies (daily, review,
 * retrospective), team health, protecting the sprint, quality, and
 * organisation-level agility (funding, governance, value streams, vendors).
 * All contexts and wording are original. Options are deliberately mixed in
 * length so the correct answer is not systematically the longest.
 */
export const AGILE_PRACTICE_QUESTIONS: Question[] = [
  // ═══════════════════ ÉQUIPE & PARTIES PRENANTES ═══════════════════
  {
    id: 'xj01',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Lors de l'estimation, l'expert technique annonce toujours son chiffre en premier et les autres s'y rallient sans discuter. Que peut proposer le praticien agile ?",
      en: 'During estimation, the technical expert always states a number first and the others simply follow. What can the agile practitioner suggest?',
    },
    options: [
      { fr: 'Laisser l’expert estimer seul, puisque tout le monde finit par l’approuver', en: 'Let the expert estimate alone, since everyone ends up agreeing anyway' },
      { fr: 'Le planning poker : chacun dévoile son estimation en même temps', en: 'Planning poker: everyone reveals their estimate at the same time' },
      { fr: 'Confier l’estimation au product owner pour gagner du temps en séance', en: 'Have the product owner estimate to save time in the session' },
      { fr: 'Faire la moyenne des chiffres envoyés par courriel après la réunion', en: 'Average the figures sent by email after the meeting' },
    ],
    correct: 1,
    explanation: {
      fr: "Révéler simultanément supprime l'effet d'ancrage : les écarts apparaissent et déclenchent la discussion utile. Estimer seul, déléguer au PO ou moyenner par courriel supprime l'intelligence collective.",
      en: 'Simultaneous reveal removes the anchoring effect: gaps appear and trigger the useful discussion. Estimating alone, delegating to the PO or averaging by email destroys collective intelligence.',
    },
  },
  {
    id: 'xj02',
    domain: 'people',
    difficulty: 'easy',
    ecoTask: 'people-04',
    question: {
      fr: "L'équipe propose une estimation plus basse que prévu, ce qui réjouit le product owner. Un développeur reste muet et semble sceptique. Que fait le praticien agile ?",
      en: 'The team proposes a lower estimate than expected, which delights the product owner. One developer stays silent and looks doubtful. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Majorer l’estimation au cas où ce développeur aurait vu un risque', en: 'Pad the estimate in case that developer has spotted a risk' },
      { fr: 'Valider l’estimation et reparler au développeur en privé après la séance', en: 'Accept the estimate and talk to the developer privately after the session' },
      { fr: 'Lui demander son avis devant l’équipe et ajuster si besoin', en: 'Ask them for their view in front of the team and adjust if needed' },
      { fr: 'Passer à la story suivante : le silence vaut accord', en: 'Move on to the next story: silence means agreement' },
    ],
    correct: 2,
    explanation: {
      fr: "Un désaccord non exprimé est un risque. Le faciliter en séance rend l'information utile à tous ; majorer à l'aveugle ou traiter plus tard ne la fait pas émerger.",
      en: 'An unvoiced disagreement is a risk. Facilitating it in the session makes the information useful to all; blind padding or postponing does not surface it.',
    },
  },
  {
    id: 'xj03',
    domain: 'people',
    difficulty: 'easy',
    ecoTask: 'people-01',
    question: {
      fr: "L'équipe compte deux développeurs, un expert métier et un développeur senior. Qui doit estimer les user stories ?",
      en: 'The team has two developers, a business expert and a senior developer. Who should estimate the user stories?',
    },
    options: [
      { fr: 'Toute l’équipe, collectivement', en: 'The whole team, collectively' },
      { fr: 'Le développeur senior, le plus expérimenté techniquement', en: 'The senior developer, the most technically experienced' },
      { fr: 'L’expert métier seul, qui connaît le mieux le domaine', en: 'The business expert alone, who knows the domain best' },
      { fr: 'L’expert métier et le senior, en combinant leurs avis', en: 'The business expert and the senior, combining their views' },
    ],
    correct: 0,
    explanation: {
      fr: "L'estimation est collective : ceux qui réalisent le travail estiment, et les points de vue différents révèlent les hypothèses cachées. Réserver l'exercice à une ou deux personnes en perd l'intérêt.",
      en: 'Estimation is collective: those doing the work estimate, and differing views reveal hidden assumptions. Reserving it for one or two people loses its value.',
    },
  },
  {
    id: 'xj04',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Après une livraison difficile, la rétrospective tourne à la recherche de coupables et l'équipe se met sur la défensive. Que doit suggérer le praticien agile ?",
      en: 'After a difficult delivery, the retrospective turns into a hunt for culprits and the team becomes defensive. What should the agile practitioner suggest?',
    },
    options: [
      { fr: 'Rédiger une documentation détaillée pour éviter les erreurs futures', en: 'Write detailed documentation to prevent future mistakes' },
      { fr: 'Figer les exigences afin de réduire les sources d’erreur', en: 'Freeze requirements to reduce sources of error' },
      { fr: 'Évaluer individuellement chaque membre pour corriger les faiblesses', en: 'Assess each member individually to fix weaknesses' },
      { fr: 'Renforcer la coopération, la communication et la coordination', en: 'Strengthen cooperation, communication and coordination' },
    ],
    correct: 3,
    explanation: {
      fr: "Les problèmes viennent du système et de la collaboration, pas des individus. Un cadre sans reproche rétablit la sécurité psychologique nécessaire pour apprendre.",
      en: 'Problems come from the system and collaboration, not individuals. A blame-free frame restores the psychological safety needed to learn.',
    },
  },
  {
    id: 'xj05',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Un seul membre maîtrise le module de paiement : chacune de ses absences bloque les livraisons. Que doit encourager le praticien agile ?",
      en: 'Only one member masters the payment module: each of their absences blocks deliveries. What should the agile practitioner encourage?',
    },
    options: [
      { fr: 'Interdire les congés pendant les périodes de livraison', en: 'Ban leave during delivery periods' },
      { fr: 'Le binômage ou le travail en groupe sur ce module', en: 'Pairing or group work on this module' },
      { fr: 'Recruter un expert externe dédié à ce seul module', en: 'Hire an external expert dedicated to this module only' },
      { fr: 'Une documentation exhaustive rédigée avant ses prochaines vacances', en: 'Exhaustive documentation written before their next vacation' },
    ],
    correct: 1,
    explanation: {
      fr: "Le binômage et le travail collectif transfèrent le savoir tacite en continu et réduisent le « bus factor ». La documentation seule ne le transmet pas ; recruter ou restreindre les congés traite un symptôme.",
      en: 'Pairing and group work transfer tacit knowledge continuously and reduce the bus factor. Documentation alone does not convey it; hiring or restricting leave treats a symptom.',
    },
  },
  {
    id: 'xj06',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Une équipe répartie sur plusieurs fuseaux horaires voit son travail bloqué : les décisions se prennent en réunion, sans certains membres. Le sponsor refuse de multiplier les réunions. Quelle recommandation ?",
      en: 'A team spread across time zones has work blocked: decisions are made in meetings that some members cannot attend. The sponsor refuses more meetings. What is the recommendation?',
    },
    options: [
      { fr: 'Limiter le travail aux créneaux communs et reporter le reste', en: 'Limit work to overlapping hours and postpone the rest' },
      { fr: 'Planifier une grande réunion hebdomadaire en direct pour toutes les décisions', en: 'Schedule one big live weekly meeting for all decisions' },
      { fr: 'Collaborer en asynchrone avec des artefacts partagés et un journal des décisions', en: 'Collaborate asynchronously with shared artifacts and a decision log' },
      { fr: 'Exiger des rapports quotidiens détaillés pour que les managers décident à distance', en: 'Require detailed daily reports so managers can decide remotely' },
    ],
    correct: 2,
    explanation: {
      fr: "Rendre les décisions et leur contexte visibles et traçables permet à chacun d'y contribuer à son heure, sans réunion supplémentaire. Les autres options réintroduisent soit des goulots, soit du reporting.",
      en: 'Making decisions and their context visible and traceable lets everyone contribute at their own time, with no extra meeting. The other options reintroduce bottlenecks or reporting.',
    },
  },
  {
    id: 'xj07',
    domain: 'people',
    difficulty: 'easy',
    ecoTask: 'people-08',
    question: {
      fr: "Les dirigeants ont des avis divergents sur l'état d'avancement du projet. Quelle action répond le mieux au problème de fond ?",
      en: 'Executives hold diverging views on project progress. Which action best addresses the root problem?',
    },
    options: [
      { fr: 'Publier l’état réel du projet sur un tableau de bord partagé et à jour', en: 'Publish the real project status on a shared, up-to-date dashboard' },
      { fr: 'Ajouter une tâche pour produire un résumé exécutif', en: 'Add a task to produce an executive summary' },
      { fr: 'Envoyer à chacun une copie du graphique d’avancement', en: 'Send each one a copy of the progress chart' },
      { fr: 'Créer une réunion de suivi récurrente supplémentaire', en: 'Create an additional recurring status meeting' },
    ],
    correct: 0,
    explanation: {
      fr: "Une source unique, visible de tous et toujours à jour supprime les versions concurrentes de la vérité. Résumés, envois et réunions de plus ajoutent des canaux sans les aligner.",
      en: 'A single source, visible to all and always current, removes competing versions of the truth. Summaries, mailings and extra meetings add channels without aligning them.',
    },
  },
  {
    id: 'xj08',
    domain: 'people',
    difficulty: 'easy',
    ecoTask: 'people-04',
    question: {
      fr: "Un nouveau membre, sans expérience agile, ne comprend pas l'intérêt de la réunion quotidienne. Comment le praticien agile réagit-il ?",
      en: 'A new member with no agile experience does not see the point of the daily meeting. How does the agile practitioner respond?',
    },
    options: [
      { fr: 'Expliquer qu’elle remplace les rapports d’avancement écrits', en: 'Explain that it replaces written progress reports' },
      { fr: 'Indiquer qu’elle réduit la pression exercée entre collègues', en: 'Say it reduces peer pressure' },
      { fr: 'Préciser qu’elle dispense l’équipe de s’engager sur le sprint', en: 'State that it relieves the team of committing to the sprint' },
      { fr: 'Lui montrer comment elle fait émerger les obstacles tôt', en: 'Show how it surfaces obstacles early' },
    ],
    correct: 3,
    explanation: {
      fr: "La valeur du daily est de synchroniser l'équipe et d'exposer les obstacles. Un exemple vécu convainc mieux qu'un principe, et les trois autres justifications sont fausses.",
      en: 'The daily’s value is to synchronize the team and expose obstacles. A lived example convinces better than a principle, and the other three justifications are false.',
    },
  },
  {
    id: 'xj09',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "Plusieurs managers sollicitent directement les développeurs pour de petites tâches urgentes hors sprint. L'équipe perd sa concentration. Que fait le praticien agile ?",
      en: 'Several managers directly ask developers for small urgent tasks outside the sprint. The team is losing focus. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Accepter les demandes de moins d’une heure, par souplesse', en: 'Accept requests under one hour, for flexibility' },
      { fr: 'Rediriger ces demandes vers le product owner et le backlog', en: 'Redirect these requests to the product owner and the backlog' },
      { fr: 'Ajouter chaque demande urgente au sprint en cours pour satisfaire les managers', en: 'Add every urgent request to the current sprint to satisfy the managers' },
      { fr: 'Interdire toute réponse aux messages pendant la durée du sprint', en: 'Forbid replying to any message for the duration of the sprint' },
    ],
    correct: 1,
    explanation: {
      fr: "Le backlog et le PO sont le canal unique de priorisation ; ils permettent d'arbitrer la valeur sans casser l'objectif du sprint. Absorber les demandes ou couper toute communication sont deux extrêmes néfastes.",
      en: 'The backlog and PO are the single prioritization channel; they allow value to be arbitrated without breaking the sprint goal. Absorbing requests or cutting all communication are both harmful extremes.',
    },
  },
  {
    id: 'xj10',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-05',
    question: {
      fr: "Les parties prenantes ont des exigences contradictoires et le product owner peine à décider quelles user stories rédiger. Sélectionnez les DEUX actions les plus pertinentes.",
      en: 'Stakeholders have conflicting requirements and the product owner struggles to decide which user stories to write. Select the TWO most relevant actions.',
    },
    options: [
      { fr: 'Demander aux parties prenantes de rédiger elles-mêmes toutes les stories', en: 'Ask stakeholders to write all the stories themselves' },
      { fr: 'Solliciter des experts métier pour aider à formuler les stories', en: 'Involve business experts to help formulate the stories' },
      { fr: 'Charger l’équipe de développement de toute la rédaction des stories', en: 'Make the development team responsible for all story writing' },
      { fr: 'Proposer au product owner une formation à la rédaction de stories', en: 'Offer the product owner training in story writing' },
      { fr: 'Supprimer les exigences contradictoires sans consulter personne', en: 'Drop the conflicting requirements without consulting anyone' },
    ],
    correct: 1,
    correctMultiple: [1, 3],
    explanation: {
      fr: "Le PO reste responsable du backlog : on le soutient par l'expertise métier et par le renforcement de ses compétences. Tout déléguer à l'équipe ou aux parties prenantes, ou trancher sans consulter, déplace la responsabilité.",
      en: 'The PO stays accountable for the backlog: support them with business expertise and by building their skills. Delegating everything to the team or stakeholders, or cutting without consulting, shifts accountability.',
    },
  },
  {
    id: 'xj11',
    domain: 'people',
    difficulty: 'easy',
    ecoTask: 'people-04',
    question: {
      fr: "Un membre de l'équipe rencontre des difficultés techniques dans ses tâches. Comment le praticien agile l'aide-t-il en premier lieu ?",
      en: 'A team member faces technical difficulties in their tasks. How does the agile practitioner help first?',
    },
    options: [
      { fr: 'Lui demander de consulter une équipe d’un autre projet', en: 'Ask them to consult a team on another project' },
      { fr: 'Planifier une formation individuelle avec un expert métier', en: 'Schedule individual training with a business expert' },
      { fr: 'L’inviter à exposer le problème à la réunion quotidienne', en: 'Invite them to raise the problem at the daily meeting' },
      { fr: 'Lui demander de le résoudre seul avec le Scrum Master', en: 'Ask them to solve it alone with the Scrum Master' },
    ],
    correct: 2,
    explanation: {
      fr: "Dans une équipe auto-organisée, les obstacles sont partagés tôt : le daily est le moment naturel pour demander de l'aide à ceux qui peuvent la donner.",
      en: 'In a self-organizing team, obstacles are shared early: the daily is the natural moment to ask those who can help.',
    },
  },
  {
    id: 'xj12',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Une user story n'avance pas : les membres n'arrivent pas à s'accorder sur l'approche technique. Que doit faire le praticien agile ?",
      en: 'A user story is stalled: members cannot agree on the technical approach. What should the agile practitioner do?',
    },
    options: [
      { fr: 'Encourager l’équipe à parvenir à un accord', en: 'Encourage the team to reach an agreement' },
      { fr: 'Faire trancher le manager de l’équipe', en: 'Have the team’s manager decide' },
      { fr: 'Écouter chaque approche puis choisir lui-même la meilleure', en: 'Hear each approach, then choose the best one himself' },
      { fr: 'Escalader au chef de projet pour obtenir une décision', en: 'Escalate to the project manager for a decision' },
    ],
    correct: 0,
    explanation: {
      fr: "Le rôle de leader-serviteur est de faciliter, pas de décider à la place de l'équipe : l'adhésion et l'apprentissage viennent d'un accord construit ensemble.",
      en: 'The servant-leader role is to facilitate, not to decide for the team: buy-in and learning come from an agreement built together.',
    },
  },
  {
    id: 'xj13',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-04',
    question: {
      fr: "Un responsable remarque une baisse de productivité liée à un moral en berne depuis quelques sprints. Quelle est la première action du praticien agile ?",
      en: 'A manager notes a productivity drop linked to low morale over the last few sprints. What is the agile practitioner’s first action?',
    },
    options: [
      { fr: 'Organiser un atelier de cohésion en présentiel', en: 'Organize an in-person team-building workshop' },
      { fr: 'Ajouter des user stories au prochain sprint pour relancer l’élan', en: 'Add user stories to the next sprint to restart momentum' },
      { fr: 'Réorganiser l’équipe autour des objectifs de l’entreprise', en: 'Reorganize the team around company objectives' },
      { fr: 'Rencontrer les membres pour identifier la cause réelle', en: 'Meet the members to identify the real cause' },
    ],
    correct: 3,
    explanation: {
      fr: "Avant toute solution, on diagnostique : écouter l'équipe révèle la cause (surcharge, conflit, manque de sens). Un atelier, de la charge en plus ou une réorganisation sont des solutions prématurées.",
      en: 'Before any solution, diagnose: listening to the team reveals the cause (overload, conflict, lack of purpose). A workshop, more workload or a reorganization are premature solutions.',
    },
  },

  // ═══════════════════ PROCESSUS & LIVRAISON ═══════════════════
  {
    id: 'xj14',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Un élément du backlog est techniquement complexe. Le client réclame une date de livraison, mais l'équipe n'est pas à l'aise pour s'engager. Que recommande le praticien agile ?",
      en: 'A backlog item is technically complex. The client demands a delivery date, but the team is uncomfortable committing. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Produire une estimation de taille et la transmettre au product owner comme date', en: 'Produce a size estimate and pass it to the product owner as a date' },
      { fr: 'Être transparent avec le client et approfondir l’analyse par un spike', en: 'Be transparent with the client and dig deeper through a spike' },
      { fr: 'Inscrire l’élément au registre des risques et ne rien promettre', en: 'Log the item in the risk register and promise nothing' },
      { fr: 'Inclure l’élément dans la prochaine itération pour rassurer le client', en: 'Include the item in the next iteration to reassure the client' },
    ],
    correct: 1,
    explanation: {
      fr: "Quand l'incertitude est forte, on l'assume ouvertement et on la réduit par une exploration limitée dans le temps avant de s'engager. S'engager à l'aveugle ou se contenter de consigner le risque n'aide pas le client à décider.",
      en: 'When uncertainty is high, state it openly and reduce it through time-boxed exploration before committing. Committing blindly or merely logging the risk does not help the client decide.',
    },
  },
  {
    id: 'xj15',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Après huit sprints, la vélocité varie entre 25 et 35 points. Il reste 300 points au backlog et le sponsor demande quand le produit sera prêt. Que communique le praticien agile ?",
      en: 'After eight sprints, velocity ranges from 25 to 35 points. 300 points remain in the backlog and the sponsor asks when the product will be ready. What does the agile practitioner communicate?',
    },
    options: [
      { fr: 'Une date unique calculée avec la meilleure vélocité observée', en: 'A single date computed from the best observed velocity' },
      { fr: 'Aucune prévision tant que tout le backlog n’est pas ré-estimé en détail', en: 'No forecast until the whole backlog is re-estimated in detail' },
      { fr: 'Une fourchette de 9 à 12 sprints selon les vélocités', en: 'A range of 9 to 12 sprints from observed velocities' },
      { fr: 'Une date imposée par le sponsor, que l’équipe s’engage à tenir', en: 'A date set by the sponsor that the team commits to meet' },
    ],
    correct: 2,
    explanation: {
      fr: "300/35 ≈ 8,6 et 300/25 = 12 : on communique une fourchette (9 à 12 sprints) qui reflète la variabilité réelle, et on l'affine à chaque sprint. Un point unique optimiste est trompeur.",
      en: '300/35 ≈ 8.6 and 300/25 = 12: communicate a range (9 to 12 sprints) that reflects real variability, refined each sprint. An optimistic single point is misleading.',
    },
  },
  {
    id: 'xj16',
    domain: 'process',
    difficulty: 'easy',
    ecoTask: 'process-03',
    question: {
      fr: "Une équipe a travaillé cinq itérations sans montrer le produit. À la fin, le client le découvre et exprime que ses attentes ne sont pas satisfaites. Qu'aurait dû faire le praticien agile ?",
      en: 'A team worked five iterations without showing the product. At the end the client sees it and says expectations are not met. What should the agile practitioner have done?',
    },
    options: [
      { fr: 'Présenter l’incrément à chaque itération pour recueillir des retours', en: 'Demonstrate the increment each iteration to gather feedback' },
      { fr: 'Faire valider un prototype avant tout développement', en: 'Get a prototype approved before any development' },
      { fr: 'Faire approuver les exigences par le client avant la première itération', en: 'Have the client approve the requirements before the first iteration' },
      { fr: 'Documenter les exigences initiales et les comparer au produit final', en: 'Document the initial requirements and compare them to the final product' },
    ],
    correct: 0,
    explanation: {
      fr: "La revue d'itération crée une boucle de feedback courte : l'écart d'attentes se détecte à coût faible. Les approches séquentielles (prototype, approbation initiale, comparaison finale) le découvrent trop tard.",
      en: 'The iteration review creates a short feedback loop: expectation gaps are detected at low cost. Sequential approaches (prototype, upfront approval, final comparison) discover them too late.',
    },
  },
  {
    id: 'xj17',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Au dixième jour d'un sprint de dix jours ouvrés, certains membres ont terminé leurs tâches, d'autres non. Sur quoi l'équipe doit-elle se concentrer ?",
      en: 'On day 8 of a 10-working-day sprint, some members have finished their tasks and others have not. What should the team focus on?',
    },
    options: [
      { fr: 'Terminer chacun uniquement ses tâches assignées', en: 'Each finishing only their own assigned tasks' },
      { fr: 'Planifier en détail les options d’architecture du prochain sprint', en: 'Plan the next sprint’s architecture options in detail' },
      { fr: 'Discuter d’escalade avec le Scrum Master', en: 'Discuss escalation with the Scrum Master' },
      { fr: 'Se porter volontaire pour aider à terminer les éléments restants', en: 'Volunteer to help finish the remaining items' },
    ],
    correct: 3,
    explanation: {
      fr: "L'objectif est de livrer ensemble l'objectif du sprint : on finit les éléments en cours (swarming) plutôt que de maximiser l'occupation individuelle ou d'anticiper le sprint suivant.",
      en: 'The aim is to deliver the sprint goal together: finish items in progress (swarming) rather than maximizing individual utilization or looking ahead to the next sprint.',
    },
  },
  {
    id: 'xj18',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "L'équipe craint de ne pas pouvoir livrer toutes les fonctionnalités demandées par les parties prenantes. Que doit faire le praticien agile ?",
      en: 'The team fears it cannot deliver all the features the stakeholders asked for. What should the agile practitioner do?',
    },
    options: [
      { fr: 'Conseiller de travailler sur toutes les fonctionnalités en parallèle', en: 'Advise working on all features in parallel' },
      { fr: 'Élaborer un plan de livraison pour prioriser', en: 'Build a release plan to prioritize' },
      { fr: 'Livrer les grosses fonctionnalités d’abord, les petites ensuite', en: 'Deliver large features first, small ones afterwards' },
      { fr: 'Faire signer un engagement de livraison de toutes les fonctionnalités', en: 'Have a commitment signed to deliver every feature' },
    ],
    correct: 1,
    explanation: {
      fr: "Un plan de livraison (release plan) rend explicites capacité, priorités et compromis avec les parties prenantes. Paralléliser, trier par taille ou signer un engagement ne résolvent pas le manque de capacité.",
      en: 'A release plan makes capacity, priorities and trade-offs explicit with stakeholders. Parallelizing, sorting by size or signing a commitment does not fix the capacity gap.',
    },
  },
  {
    id: 'xj19',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-09',
    question: {
      fr: "L'équipe pilote son travail avec un tableau visuel et mesure sa performance par le temps de cycle. Quelle métrique complémentaire donne la vue de bout en bout du respect des délais ?",
      en: 'The team manages work on a visual board and measures performance with cycle time. Which complementary metric gives the end-to-end view of meeting deadlines?',
    },
    options: [
      { fr: 'Des catégories de défauts et des types d’éléments de travail', en: 'Defect categories and work-item types' },
      { fr: 'Des diagrammes de dispersion et des graphiques d’avancement', en: 'Scatter plots and progress charts' },
      { fr: 'Le lead time et le respect des échéances', en: 'Lead time and on-time delivery' },
      { fr: 'Un tableau de tâches avec estimations de durée', en: 'A task table with duration estimates' },
    ],
    correct: 2,
    explanation: {
      fr: "Le temps de cycle ne couvre que le travail actif ; le lead time part de la demande et englobe l'attente. Le respect des échéances complète la lecture côté client.",
      en: 'Cycle time covers only active work; lead time starts at the request and includes waiting. On-time delivery completes the customer-side reading.',
    },
  },
  {
    id: 'xj20',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-01',
    question: {
      fr: "La politique de l'entreprise impose des estimations en heures et un sponsor comprend mal les points d'effort de l'équipe. Quelle approche l'équipe doit-elle adopter et expliquer ?",
      en: 'Company policy requires estimates in hours and a sponsor struggles to understand the team’s story points. Which approach should the team adopt and explain?',
    },
    options: [
      { fr: 'Des heures idéales, sans marge pour imprévus', en: 'Ideal hours, with no contingency padding' },
      { fr: 'Des heures idéales majorées de 25 % pour les imprévus', en: 'Ideal hours plus 25% for contingencies' },
      { fr: 'Des points d’effort pour mesurer la complexité, sans conversion', en: 'Story points to measure complexity, with no conversion' },
      { fr: 'Des tailles relatives de type T-shirt', en: 'Relative T-shirt sizes' },
    ],
    correct: 0,
    explanation: {
      fr: "Les heures idéales respectent la politique tout en restant une mesure d'effort ; les aléas se retrouvent ensuite dans la vélocité observée, pas dans une majoration arbitraire qui masquerait la réalité.",
      en: 'Ideal hours comply with the policy while remaining an effort measure; uncertainty then shows up in observed velocity, not in an arbitrary padding that would mask reality.',
    },
  },
  {
    id: 'xj21',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-07',
    question: {
      fr: "En fin de phase, tous les tests passent et le produit est livré, mais le client se plaint qu'il ne répond pas à ses attentes. Qu'aurait dû faire le praticien agile avant la mise en production ?",
      en: 'At the end of a phase all tests pass and the product ships, but the client complains it does not meet expectations. What should the agile practitioner have done before release?',
    },
    options: [
      { fr: 'Faire valider formellement par le sponsor', en: 'Obtain formal sponsor sign-off' },
      { fr: 'Relire en détail l’ensemble des exigences du projet', en: 'Re-read all the project requirements in detail' },
      { fr: 'Mener une rétrospective pour valider les livrables', en: 'Hold a retrospective to validate the deliverables' },
      { fr: 'Réaliser une démonstration de fin de phase avec le client', en: 'Run an end-of-phase demonstration with the client' },
    ],
    correct: 3,
    explanation: {
      fr: "Des tests verts prouvent que le produit est conforme à sa spécification, pas qu'il est utile. La démonstration confronte le client au produit réel ; la rétrospective améliore le processus, elle ne valide pas les livrables.",
      en: 'Green tests prove conformance to a specification, not usefulness. The demo confronts the client with the real product; the retrospective improves process, it does not validate deliverables.',
    },
  },
  {
    id: 'xj22',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-07',
    question: {
      fr: "Des régressions apparaissent en production : les tests manuels de fin de sprint ne couvrent plus toutes les fonctionnalités. Que recommande le praticien agile ?",
      en: 'Regressions keep appearing in production: end-of-sprint manual tests no longer cover all features. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Ajouter une phase de tests manuels d’un mois avant chaque mise en production', en: 'Add a one-month manual testing phase before each release' },
      { fr: 'Automatiser progressivement les tests de non-régression', en: 'Gradually automate regression tests' },
      { fr: 'Livrer moins de fonctionnalités pour limiter les tests', en: 'Deliver fewer features to limit testing' },
      { fr: 'Confier la qualité à une équipe de test externe après chaque version', en: 'Hand quality to an external test team after each release' },
    ],
    correct: 1,
    explanation: {
      fr: "La qualité se construit dans le flux : l'automatisation continue garde le coût de vérification stable quand le produit grandit. Les phases de test tardives ou externes recréent des goulots.",
      en: 'Quality is built into the flow: continuous automation keeps verification cost stable as the product grows. Late or external test phases recreate bottlenecks.',
    },
  },
  {
    id: 'xj23',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-07',
    question: {
      fr: "En rétrospective, le product owner indique que la solution livrée ne répond pas aux attentes métier. Que fait le praticien agile pour que ce ne se reproduise pas ?",
      en: 'In the retrospective, the product owner says the delivered solution does not meet business expectations. What does the agile practitioner do to prevent a recurrence?',
    },
    options: [
      { fr: 'Instaurer des revues client trimestrielles', en: 'Introduce quarterly customer reviews' },
      { fr: 'Inviter le product owner à toutes les réunions quotidiennes', en: 'Invite the product owner to every daily meeting' },
      { fr: 'Définir des critères d’acceptation clairs', en: 'Define clear acceptance criteria' },
      { fr: 'Planifier davantage de réunions avec le product owner', en: 'Schedule more meetings with the product owner' },
    ],
    correct: 2,
    explanation: {
      fr: "Le défaut est un manque de définition partagée du « terminé » côté métier : les critères d'acceptation l'explicitent avant le développement. Plus de réunions ou des revues trimestrielles ne changent pas la clarté.",
      en: 'The flaw is a missing shared definition of done on the business side: acceptance criteria make it explicit before development. More meetings or quarterly reviews do not change clarity.',
    },
  },
  {
    id: 'xj24',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Le product owner hésite entre deux versions d'une page d'inscription. Les avis internes sont partagés et aucune donnée n'existe. Comment décider ?",
      en: 'The product owner hesitates between two versions of a sign-up page. Internal opinions are split and there is no data. How should the decision be made?',
    },
    options: [
      { fr: 'Mener un test A/B auprès d’utilisateurs réels et décider selon les résultats', en: 'Run an A/B test with real users and decide on the results' },
      { fr: 'Retenir la version préférée de la direction pour clore le débat', en: 'Choose the version management prefers to end the debate' },
      { fr: 'Voter au sein de l’équipe pour garder la plus simple', en: 'Hold a team vote to keep the simplest one' },
      { fr: 'Développer les deux versions complètes et les présenter à la revue de release', en: 'Build both versions fully and present them at the release review' },
    ],
    correct: 0,
    explanation: {
      fr: "Sans donnée, l'expérience contrôlée remplace l'opinion : on mesure le comportement réel pour une dépense minimale. Voter ou trancher par hiérarchie reste de l'opinion ; tout développer coûte inutilement.",
      en: 'With no data, a controlled experiment replaces opinion: measure real behavior at minimal cost. Voting or deferring to hierarchy remains opinion; building both wastes effort.',
    },
  },
  {
    id: 'xj25',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-02',
    question: {
      fr: "L'équipe signale que les user stories manquent de détails pour comprendre les exigences. Quelle est la meilleure première réponse du praticien agile ?",
      en: 'The team reports that the user stories lack detail to understand the requirements. What is the agile practitioner’s best first response?',
    },
    options: [
      { fr: 'Demander à l’équipe de corriger les stories à la prochaine rétrospective', en: 'Ask the team to fix the stories at the next retrospective' },
      { fr: 'Animer un atelier de clarification des stories avec toute l’équipe', en: 'Facilitate a story-clarification workshop with the whole team' },
      { fr: 'Prévenir le manager du product owner que les stories sont incomplètes', en: 'Tell the product owner’s manager that stories are incomplete' },
      { fr: 'Retirer les stories floues du sprint sans en parler', en: 'Remove the vague stories from the sprint without discussing it' },
    ],
    correct: 1,
    explanation: {
      fr: "L'affinage du backlog est une activité collective (PO, équipe, experts) : un atelier crée la compréhension partagée immédiatement, sans escalade ni attente.",
      en: 'Backlog refinement is collective (PO, team, experts): a workshop builds shared understanding now, without escalation or waiting.',
    },
  },
  {
    id: 'xj26',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Un membre clé de l'équipe est remplacé par une personne moins expérimentée et une partie prenante craint un retard. Que fait le praticien agile ?",
      en: 'A key team member is replaced by a less experienced person and a stakeholder fears a delay. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Évaluer l’impact du remplacement et ajuster si besoin', en: 'Assess the replacement’s impact and adjust if needed' },
      { fr: 'Annuler le remplacement et réintégrer l’ancien membre', en: 'Cancel the replacement and bring the former member back' },
      { fr: 'Consigner la crainte au registre des risques et l’escalader au PMO', en: 'Log the concern in the risk register and escalate it to the PMO' },
      { fr: 'Demander l’avis du responsable fonctionnel pour décider à sa place', en: 'Ask the functional manager to decide in his place' },
    ],
    correct: 0,
    explanation: {
      fr: "On évalue d'abord les faits (capacité réelle, courbe d'apprentissage) puis on adapte (binôme, ajustement du périmètre ou renfort). Annuler ou escalader sans analyse n'apporte pas d'information.",
      en: 'First assess facts (real capacity, learning curve), then adapt (pairing, scope adjustment or support). Cancelling or escalating without analysis adds no information.',
    },
  },
  {
    id: 'xj27',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-04',
    question: {
      fr: "Dans l'itération en cours, un obstacle menace l'objectif et une nouvelle exigence demande une expertise que l'équipe ne possède pas. Que fait le praticien agile ?",
      en: 'In the current iteration, an obstacle threatens the goal and a new requirement needs expertise the team lacks. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Prolonger l’itération jusqu’à ce que le travail soit terminé', en: 'Extend the iteration until the work is done' },
      { fr: 'Reprendre une fonctionnalité similaire d’un autre produit et l’améliorer plus tard', en: 'Copy a similar feature from another product and improve it later' },
      { fr: 'Faire intervenir temporairement un spécialiste auprès de l’équipe', en: 'Bring a specialist in temporarily to work with the team' },
      { fr: 'Étaler la user story sur plusieurs itérations jusqu’à son achèvement', en: 'Spread the story over several iterations until it is finished' },
    ],
    correct: 2,
    explanation: {
      fr: "Le besoin est de compétence ponctuelle : un spécialiste temporaire comble l'écart sans sacrifier la durée fixe de l'itération. Étendre le time-box ou étaler une story indivisible casse la cadence.",
      en: 'The need is for occasional skill: a temporary specialist fills the gap without sacrificing the fixed iteration length. Extending the time-box or stretching an unsplit story breaks cadence.',
    },
  },
  {
    id: 'xj28',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Le client impose une nouvelle technologie d'interface et la productivité baisse. Que fait le praticien agile pour la rétablir ?",
      en: 'The client imposes a new UI technology and productivity drops. What does the agile practitioner do to restore it?',
    },
    options: [
      { fr: 'Proposer de remplacer les membres moins performants', en: 'Propose replacing the lower performers' },
      { fr: 'Mettre en place des sessions de formation à la technologie', en: 'Set up training sessions on the technology' },
      { fr: 'Recommander une technologie que l’équipe maîtrise mieux', en: 'Recommend a technology the team masters better' },
      { fr: 'Ajouter des spécialistes à l’équipe projet', en: 'Add specialists to the project team' },
    ],
    correct: 1,
    explanation: {
      fr: "La contrainte client est donnée : on investit dans la montée en compétence. Changer la technologie contredit la contrainte, et remplacer ou ajouter du monde coûte plus cher et ralentit.",
      en: 'The client constraint is given: invest in upskilling. Changing the technology contradicts the constraint, and replacing or adding people costs more and slows things down.',
    },
  },
  {
    id: 'xj29',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Un membre a expérimenté de nouvelles techniques pour résoudre un problème. Sélectionnez les DEUX moyens les plus efficaces de partager ses résultats avec l'équipe.",
      en: 'A member experimented with new techniques to solve a problem. Select the TWO most effective ways to share the results with the team.',
    },
    options: [
      { fr: 'Les présenter et en discuter lors de la réunion quotidienne', en: 'Present and discuss them at the daily meeting' },
      { fr: 'Rédiger un long rapport de recommandations à valider', en: 'Write a long recommendations report for approval' },
      { fr: 'Préparer un rapport détaillé pour le chef de projet', en: 'Prepare a detailed report for the project manager' },
      { fr: 'Utiliser des canaux collaboratifs : forum, liens, annonces projet', en: 'Use collaborative channels: forum, links, project announcements' },
      { fr: 'Les conserver dans les notes personnelles du membre', en: 'Keep them in the member’s personal notes' },
    ],
    correct: 0,
    correctMultiple: [0, 3],
    explanation: {
      fr: "Un partage léger, visible et conversationnel (daily + canaux collaboratifs) est la norme agile. Les rapports formels ou notes privées sont lents, descendants ou invisibles.",
      en: 'Light, visible, conversational sharing (daily + collaborative channels) is the agile norm. Formal reports or private notes are slow, top-down or invisible.',
    },
  },
  {
    id: 'xj30',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Pendant un sprint, un problème risque d'empêcher d'atteindre l'objectif. Que fait le praticien agile ?",
      en: 'During a sprint, a problem threatens the sprint goal. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Consigner le problème au registre des incidents et le garder dans l’équipe', en: 'Log the problem in the incident register and keep it within the team' },
      { fr: 'Annuler le sprint et en créer un nouveau sans la fonctionnalité', en: 'Cancel the sprint and start a new one without the feature' },
      { fr: 'Demander des heures supplémentaires pour tenir l’engagement', en: 'Ask for overtime to honor the commitment' },
      { fr: 'Informer les parties prenantes et discuter d’un ajustement du sprint', en: 'Inform stakeholders and discuss adjusting the sprint' },
    ],
    correct: 3,
    explanation: {
      fr: "La transparence est un pilier : on annonce vite et on renégocie le périmètre, l'objectif restant la priorité. L'annulation est exceptionnelle, les heures sup. mènent à l'épuisement, et cacher le problème brise la confiance.",
      en: 'Transparency is a pillar: announce early and renegotiate scope while keeping the goal the priority. Cancellation is exceptional, overtime leads to burnout, and hiding the problem breaks trust.',
    },
  },

  // ═══════════════════ ENVIRONNEMENT, GOUVERNANCE & CHANGEMENT ═══════════════════
  {
    id: 'xj31',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-05',
    question: {
      fr: "Au daily, un membre signale que l'environnement de développement a changé, ce qui peut affecter la vélocité et la date convenue. Que doit faire le praticien agile ?",
      en: 'At the daily, a member says the development environment has changed, which may affect velocity and the agreed date. What should the agile practitioner do?',
    },
    options: [
      { fr: 'L’inscrire au registre des risques comme activité exploratoire potentielle', en: 'Log it in the risk register as a potential exploratory activity' },
      { fr: 'L’inscrire au backlog produit comme activité exploratoire potentielle', en: 'Log it in the product backlog as a potential exploratory activity' },
      { fr: 'En discuter avec l’équipe et les parties prenantes', en: 'Discuss it with the team and stakeholders' },
      { fr: 'En parler uniquement avec le product owner', en: 'Discuss it with the product owner only' },
    ],
    correct: 2,
    explanation: {
      fr: "Un risque qui touche la date concerne tous ceux qui en subiront les conséquences : on en évalue l'impact avec l'équipe et les parties prenantes avant de choisir une réponse. Le simple enregistrement ou un échange restreint ne suffit pas.",
      en: 'A risk affecting the date concerns everyone who bears its consequences: assess impact with the team and stakeholders before picking a response. Mere logging or a narrow exchange is not enough.',
    },
  },
  {
    id: 'xj32',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-04',
    question: {
      fr: "Un nouveau membre est encore sollicité par son ancien responsable sur une autre application, ce qui dilue sa capacité. Que doit faire le praticien agile ?",
      en: 'A new member is still being tasked by their former manager on another application, diluting their capacity. What should the agile practitioner do?',
    },
    options: [
      { fr: 'Autoriser le multitâche pour couvrir les deux travaux', en: 'Allow multitasking to cover both jobs' },
      { fr: 'Le traiter en obstacle : le rendre visible et le remonter', en: 'Treat it as an impediment: make it visible and escalate it' },
      { fr: 'Ajouter des stories pour occuper le membre et l’indisponibiliser', en: 'Add stories to keep the member busy and unavailable' },
      { fr: 'Réduire le nombre de stories du sprint pour compenser', en: 'Reduce the number of sprint stories to compensate' },
    ],
    correct: 1,
    explanation: {
      fr: "La capacité volée est un obstacle organisationnel que l'équipe ne peut pas lever seule : le serviteur-leader le rend visible et le remonte. Compenser en silence masque le problème.",
      en: 'Stolen capacity is an organizational impediment the team cannot remove alone: the servant-leader makes it visible and escalates it. Silent compensation hides the issue.',
    },
  },
  {
    id: 'xj33',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "Le moral est bas car un problème qui avait retardé une version précédente réapparaît. Une action corrective avait déjà été identifiée en rétrospective. Que doivent faire le praticien agile et l'équipe ?",
      en: 'Morale is low because a problem that delayed a previous release has reappeared. A corrective action had already been identified in a retrospective. What should the agile practitioner and team do?',
    },
    options: [
      { fr: 'Transformer les actions en plan suivi, avec responsable et échéance', en: 'Turn the actions into a tracked plan, with owner and due date' },
      { fr: 'Attendre la prochaine rétrospective pour réanalyser le problème', en: 'Wait for the next retrospective to re-analyze the problem' },
      { fr: 'Faire remonter le problème à la direction pour visibilité', en: 'Escalate the problem to management for visibility' },
      { fr: 'Compiler une liste de leçons apprises pour la rétrospective suivante', en: 'Compile a lessons-learned list for the next retrospective' },
    ],
    correct: 0,
    explanation: {
      fr: "Identifier sans exécuter ne sert à rien : l'amélioration continue exige que les actions soient planifiées, assignées et vérifiées. Attendre, escalader ou lister de nouvelles leçons ne fait pas bouger le problème.",
      en: 'Identifying without executing is useless: continuous improvement requires actions to be planned, assigned and checked. Waiting, escalating or listing more lessons does not move the problem.',
    },
  },
  {
    id: 'xj34',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "Dès la première itération, une équipe nouvellement formée rencontre de lourds problèmes de processus. Un membre propose une rétrospective. Que fait le praticien agile ?",
      en: 'In the first iteration, a newly formed team hits major process problems. A member proposes a retrospective. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Expliquer que l’équipe traverse une phase de turbulence et lui demander de continuer', en: 'Explain the team is going through a turbulent phase and ask it to carry on' },
      { fr: 'Rappeler que les rétrospectives ne se tiennent qu’en fin d’itération', en: 'Remind that retrospectives are only held at the end of an iteration' },
      { fr: 'Demander une assistance externe pour résoudre les problèmes', en: 'Ask for external assistance to solve the problems' },
      { fr: 'Organiser une rétrospective sans attendre pour traiter les problèmes de processus', en: 'Hold a retrospective right away to address the process problems' },
    ],
    correct: 3,
    explanation: {
      fr: "Les cérémonies servent l'équipe, pas l'inverse : un problème majeur justifie une rétrospective ad hoc immédiate plutôt qu'une attente qui aggrave le coût.",
      en: 'Ceremonies serve the team, not the other way round: a major problem justifies an immediate ad hoc retrospective rather than waiting, which worsens cost.',
    },
  },
  {
    id: 'xj35',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-07',
    question: {
      fr: "Une organisation annonce un changement majeur de modèle opérationnel. Les équipes montrent de la fatigue, des priorités floues et la peur de se tromper ; les dirigeants réagissent en renforçant la conformité. Que recommande le praticien agile ?",
      en: 'An organization announces a major operating-model change. Teams show fatigue, unclear priorities and fear of mistakes; leaders react by tightening compliance. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Renforcer le suivi pour que les équipes appliquent plus vite le nouveau processus', en: 'Increase monitoring so teams apply the new process faster' },
      { fr: 'Clarifier le sens du changement et en ajuster le rythme avec des boucles de feedback', en: 'Clarify the purpose of the change and adjust its pace with feedback loops' },
      { fr: 'Suspendre la livraison jusqu’à ce que tout le monde soit formé', en: 'Suspend delivery until everyone has been trained' },
      { fr: 'Remplacer les dirigeants en difficulté pour accélérer l’adoption', en: 'Replace struggling leaders to accelerate adoption' },
    ],
    correct: 1,
    explanation: {
      fr: "La résistance vient du manque de sens et d'un rythme non soutenable. Plus de contrôle l'aggrave ; un changement piloté par feedback d'apprentissage maintient la livraison et l'adhésion.",
      en: 'Resistance stems from lack of purpose and an unsustainable pace. More control worsens it; change steered by learning feedback sustains delivery and buy-in.',
    },
  },
  {
    id: 'xj36',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-01',
    question: {
      fr: "Une équipe livre fréquemment, mais un comité de gouvernance approuve chaque semaine des changements mineurs en exigeant de la documentation, même à faible risque. Les parties prenantes veulent plus de vitesse sans plus de risque. Que fait le praticien agile ?",
      en: 'A team ships often, but a governance committee approves minor changes weekly and demands documentation even for low risk. Stakeholders want more speed without more risk. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Supprimer les revues de gouvernance pour accélérer', en: 'Remove governance reviews to speed up' },
      { fr: 'Regrouper tous les changements en mises en production mensuelles', en: 'Batch all changes into monthly releases' },
      { fr: 'Définir des garde-fous selon le niveau de risque pour laisser passer les changements à faible risque', en: 'Define risk-based guardrails so low-risk changes flow through' },
      { fr: 'Créer une équipe interne d’approbation pour produire plus de documentation', en: 'Create an internal approval team to produce more documentation' },
    ],
    correct: 2,
    explanation: {
      fr: "La gouvernance proportionnée au risque protège sans freiner : les petits changements sûrs passent en flux, l'effort de contrôle se concentre sur ce qui est risqué. Supprimer, grouper ou alourdir ne traite pas le déséquilibre.",
      en: 'Risk-proportionate governance protects without slowing: small safe changes flow, control effort concentrates on risky ones. Removing, batching or adding weight does not fix the imbalance.',
    },
  },
  {
    id: 'xj37',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-07',
    question: {
      fr: "Les équipes sont organisées par composants et efficaces localement, mais les fonctionnalités client exigent beaucoup de transferts entre équipes et le délai s'allonge. Un responsable propose de renforcer les interfaces et procédures de transfert. Que recommande le praticien agile ?",
      en: 'Teams are organized by component and efficient locally, but customer features need many hand-offs and lead time grows. A manager proposes tightening interfaces and hand-off procedures. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Réduire les transferts en organisant les équipes autour du flux de valeur client', en: 'Reduce hand-offs by organizing teams around the customer value stream' },
      { fr: 'Accentuer la spécialisation par composant pour améliorer le débit local', en: 'Deepen component specialization to improve local throughput' },
      { fr: 'Ajouter des contrôles et des approbations entre les équipes', en: 'Add controls and approvals between teams' },
      { fr: 'Conserver la structure et renforcer les efforts aux périodes de pointe', en: 'Keep the structure and intensify effort in peak periods' },
    ],
    correct: 0,
    explanation: {
      fr: "L'attente entre équipes domine le délai de bout en bout. Aligner les équipes sur le flux de valeur supprime les transferts à la source ; renforcer les interfaces optimise un système mal découpé.",
      en: 'Waiting between teams dominates end-to-end lead time. Aligning teams to the value stream removes hand-offs at the source; reinforcing interfaces optimizes a poorly partitioned system.',
    },
  },
  {
    id: 'xj38',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-03',
    question: {
      fr: "Un produit dépend d'un fournisseur qui livre chaque trimestre et partage tardivement son avancement ; les surprises d'intégration provoquent des reprises. Le sponsor veut des améliorations sans changer de fournisseur. Que recommande le praticien agile ?",
      en: 'A product depends on a supplier that delivers quarterly and shares progress late; integration surprises cause rework. The sponsor wants improvements without switching supplier. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Accepter le rythme du fournisseur et ajouter capacité et marge de planification', en: 'Accept the supplier’s rhythm and add capacity and planning buffer' },
      { fr: 'Exiger que le fournisseur adopte le même cadre de travail', en: 'Require the supplier to adopt the same framework' },
      { fr: 'Internaliser immédiatement le travail malgré une capacité limitée', en: 'Insource the work immediately despite limited capacity' },
      { fr: 'Créer une visibilité partagée et des points d’intégration fréquents avec le fournisseur', en: 'Create shared visibility and frequent integration points with the supplier' },
    ],
    correct: 3,
    explanation: {
      fr: "On n'impose pas sa méthode à un tiers : on réduit l'écart par la transparence et des intégrations fréquentes qui font remonter les surprises tôt. Ajouter de la marge ou internaliser sans capacité ne traite pas la cause.",
      en: 'You do not impose your method on a third party: narrow the gap with transparency and frequent integrations that surface surprises early. Adding buffer or insourcing without capacity does not address the cause.',
    },
  },
  {
    id: 'xj39',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-08',
    question: {
      fr: "Un partenaire fournit une API critique. Un pilote révèle des défaillances intermittentes et des problèmes de sécurité, mais le partenaire veut déployer en totalité et les dirigeants visent une fenêtre de marché. Que recommande le praticien agile ?",
      en: 'A partner provides a critical API. A pilot reveals intermittent failures and security issues, but the partner wants a full rollout and executives aim for a market window. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Poursuivre comme prévu : le partenaire porte la responsabilité', en: 'Proceed as planned: the partner owns the responsibility' },
      { fr: 'Mener une validation courte avec des critères de succès clairs avant le déploiement', en: 'Run a short validation with clear success criteria before rollout' },
      { fr: 'Suspendre jusqu’à la refonte complète et la certification de l’API', en: 'Pause until the API is fully redesigned and certified' },
      { fr: 'Demander aux dirigeants de trancher sans investigation supplémentaire', en: 'Ask executives to decide with no further investigation' },
    ],
    correct: 1,
    explanation: {
      fr: "Entre foncer et geler, une expérience bornée réduit l'incertitude vite et fournit aux décideurs des critères objectifs. Responsabilité du partenaire ou décision sans faits n'éliminent pas le risque pour le produit.",
      en: 'Between rushing and freezing, a bounded experiment reduces uncertainty quickly and gives decision-makers objective criteria. Partner ownership or deciding without facts does not remove product risk.',
    },
  },
  {
    id: 'xj40',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-07',
    question: {
      fr: "Un produit est financé par un budget annuel sur périmètre fixe. À mi-parcours, les retours montrent que les fonctionnalités financées n'amélioreront pas l'adoption, objectif principal. La finance exige que les dépenses correspondent au périmètre approuvé. Que recommande le praticien agile ?",
      en: 'A product is funded by an annual budget on a fixed scope. Mid-way, feedback shows the funded features will not improve adoption, the main objective. Finance requires spending to match approved scope. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Réaliser d’abord tout le périmètre, puis demander un financement pour l’adoption', en: 'Deliver the full scope first, then request funding for adoption' },
      { fr: 'Renforcer la maîtrise des changements pour limiter les écarts au plan', en: 'Tighten change control to limit deviations from plan' },
      { fr: 'Financer des résultats avec des garde-fous et un rythme de revue plutôt qu’un périmètre figé', en: 'Fund outcomes with guardrails and a review cadence rather than a fixed scope' },
      { fr: 'Supprimer les contraintes financières pour laisser l’équipe s’adapter librement', en: 'Remove financial constraints to let the team adapt freely' },
    ],
    correct: 2,
    explanation: {
      fr: "Un financement par résultats, avec des seuils et des revues régulières, conserve le contrôle de la finance tout en permettant de réorienter la valeur. Livrer un périmètre devenu inutile ou lever tout contrôle sont les deux extrêmes.",
      en: 'Outcome-based funding with thresholds and regular reviews keeps finance in control while allowing value to be redirected. Delivering now-useless scope or lifting all control are the two extremes.',
    },
  },
  {
    id: 'xj41',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-01',
    question: {
      fr: "Une équipe distribuée gère un produit numérique : les incidents exigent des décisions rapides d'activation et de retour arrière, mais la politique impose l'accord d'un architecte central souvent indisponible. Que recommande le praticien agile ?",
      en: 'A distributed team runs a digital product: incidents require fast activation and rollback decisions, but policy requires approval from a central architect who is often unavailable. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Déléguer ces décisions à l’équipe avec des garde-fous techniques et une revue après action', en: 'Delegate these decisions to the team with technical guardrails and an after-action review' },
      { fr: 'Attendre l’architecte à chaque incident pour garantir la cohérence', en: 'Wait for the architect on each incident to guarantee consistency' },
      { fr: 'Transférer les décisions d’incident aux dirigeants', en: 'Escalate incident decisions to executives' },
      { fr: 'Exiger une documentation plus rigoureuse pour accélérer les approbations', en: 'Require more rigorous documentation to speed approvals' },
    ],
    correct: 0,
    explanation: {
      fr: "La décision doit être prise au plus près de l'information et du temps réel ; des garde-fous et une revue après action maintiennent cohérence et apprentissage. Attendre ou remonter augmente l'impact client.",
      en: 'Decisions belong close to the information and real time; guardrails and an after-action review preserve consistency and learning. Waiting or escalating increases customer impact.',
    },
  },
  {
    id: 'xj42',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-03',
    question: {
      fr: "Dans une grande organisation, chaque équipe agile est jugée sur un indicateur différent (temps d'appel, contrôles antifraude, taux de conversion). Les performances locales progressent, mais le temps d'intégration client de bout en bout se dégrade. Que recommande le praticien agile ?",
      en: 'In a large organization, each agile team is judged on a different KPI (call time, fraud checks, conversion rate). Local performance improves, but end-to-end customer onboarding time worsens. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Demander à chaque équipe d’optimiser encore son indicateur avec un reporting hebdomadaire', en: 'Ask each team to optimize its KPI further with weekly reporting' },
      { fr: 'Aligner les équipes sur des objectifs communs d’intégration et ajuster les indicateurs locaux', en: 'Align teams on shared onboarding goals and adjust local KPIs' },
      { fr: 'Figer un plan détaillé de bout en bout pour limiter les négociations', en: 'Freeze a detailed end-to-end plan to limit negotiations' },
      { fr: 'Ajouter des points de validation entre équipes pour protéger chaque indicateur', en: 'Add checkpoints between teams to protect each KPI' },
    ],
    correct: 1,
    explanation: {
      fr: "Des indicateurs locaux sous-optimisent le système : on aligne sur le résultat client de bout en bout. Optimiser davantage, planifier ou valider entre équipes accentue les silos.",
      en: 'Local indicators sub-optimize the system: align on the end-to-end customer outcome. Optimizing more, planning or adding checkpoints deepens the silos.',
    },
  },
  {
    id: 'xj43',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-07',
    question: {
      fr: "Une gamme de produits repose sur des approbations lourdes et de gros lots ; les concurrents publient des améliorations chaque semaine. La direction veut plus d'agilité en gardant le modèle opérationnel actuel. Que recommande le praticien agile ?",
      en: 'A product line relies on heavy approvals and big batches; competitors ship improvements weekly. Leadership wants more agility while keeping the current operating model. What does the agile practitioner recommend?',
    },
    options: [
      { fr: 'Garder le modèle et rebaptiser les points de validation avec des termes agiles', en: 'Keep the model and rename approval gates with agile terms' },
      { fr: 'Ajouter de la documentation et des validations à chaque étape', en: 'Add documentation and approvals at every step' },
      { fr: 'Geler les changements de processus jusqu’à ce que le marché soit plus clair', en: 'Freeze process changes until the market is clearer' },
      { fr: 'Conduire de petites expérimentations pour réduire la taille des lots et les frictions d’approbation', en: 'Run small experiments to reduce batch size and approval friction' },
    ],
    correct: 3,
    explanation: {
      fr: "Dans un contexte organisationnel contraint, on change par petites expériences mesurables plutôt que par un big bang ou un simple vocabulaire. Les expériences réduisent aussi le risque du changement lui-même.",
      en: 'In a constrained organization, change through small measurable experiments rather than a big bang or mere vocabulary. Experiments also reduce the risk of the change itself.',
    },
  },
  {
    id: 'xj44',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "Lors d'une rétrospective, le praticien agile constate que certains membres sont stressés et mécontents. Quelle est la meilleure approche ?",
      en: 'During a retrospective, the agile practitioner notices that some members are stressed and unhappy. What is the best approach?',
    },
    options: [
      { fr: 'Demander au product owner de décaler la date de livraison pour détendre l’équipe', en: 'Ask the product owner to move the delivery date to relax the team' },
      { fr: 'L’inscrire au registre des obstacles et ne le traiter que si la vélocité baisse', en: 'Log it in the impediment register and act only if velocity drops' },
      { fr: 'Identifier ce qui fonctionne bien et ce qui doit changer, avec l’équipe', en: 'Identify what works well and what must change, together with the team' },
      { fr: 'Chercher avec la hiérarchie des ressources alternatives pour l’équipe', en: 'Look for alternative resources for the team with management' },
    ],
    correct: 2,
    explanation: {
      fr: "La rétrospective existe pour explorer ensemble causes et pistes d'amélioration ; attendre que la vélocité chute ou chercher des solutions avec la hiérarchie sans l'équipe est réactif et descendant.",
      en: 'The retrospective exists to explore causes and improvements together; waiting for velocity to drop or seeking solutions with management without the team is reactive and top-down.',
    },
  },
  {
    id: 'xj45',
    domain: 'business',
    difficulty: 'easy',
    ecoTask: 'business-04',
    question: {
      fr: "Un développeur a décidé d'implémenter une fonctionnalité demandée par le client sans collaborer avec l'équipe. Que fait le praticien agile ?",
      en: 'A developer decided to implement a client-requested feature without collaborating with the team. What does the agile practitioner do?',
    },
    options: [
      { fr: 'Refuser de tester la fonctionnalité et escalader', en: 'Refuse to test the feature and escalate' },
      { fr: 'Garder la fonctionnalité et simplement en informer l’équipe', en: 'Keep the feature and merely inform the team' },
      { fr: 'Rediriger la demande vers le backlog produit', en: 'Redirect the request into the product backlog' },
      { fr: 'En discuter avec le développeur et l’équipe pour comprendre et recadrer', en: 'Discuss it with the developer and the team to understand and re-frame' },
    ],
    correct: 3,
    explanation: {
      fr: "Le but est d'apprendre : pourquoi la demande a-t-elle contourné l'équipe et le PO ? Une discussion rétablit les règles de travail ; sanction, fait accompli ou simple reclassement ne traitent pas la cause.",
      en: 'The aim is to learn: why was the team and PO bypassed? A discussion restores working agreements; punishment, fait accompli or mere reclassification does not address the cause.',
    },
  },
]

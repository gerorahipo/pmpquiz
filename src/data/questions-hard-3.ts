import type { Question } from '../types'

/** Hard questions — Process part 2 (hq31–hq62) + Business (hb01–hb08). */
export const HARD_QUESTIONS_3: Question[] = [
  {
    id: 'hq31',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Vous devez raccourcir le projet de 2 semaines. Options de crashing : activité A (critique) −1 sem pour 8 k€ ; B (critique) −1 sem pour 5 k€ ; C (non critique, marge 3 sem) −2 sem pour 3 k€. Que faites-vous ?",
      en: 'You must shorten the project by 2 weeks. Crashing options: activity A (critical) −1 wk for $8K; B (critical) −1 wk for $5K; C (non-critical, 3 wks float) −2 wks for $3K. What do you do?',
    },
    options: [
      { fr: "Compresser B puis A (13 k€) : seules les activités critiques comptent", en: "Crash B then A (€13k): only critical activities count" },
      { fr: "Compresser C : c'est l'activité la moins chère à raccourcir par jour gagné", en: "Crash C: it is the cheapest activity to shorten per day saved" },
      { fr: "Compresser B et C (8 k€), qui sont les deux options les moins coûteuses", en: "Crash B and C (€8k), the two least costly options" },
      { fr: "Compresser A, B et C pour sécuriser largement le gain de deux semaines", en: "Crash A, B and C to comfortably secure the two-week gain" },
    ],
    correct: 0,
    explanation: {
      fr: "Compresser une activité non critique (C) ne raccourcit pas le projet : elle a déjà de la marge. On compresse le chemin critique au moindre coût par semaine (B à 5 k€, puis A à 8 k€), en revérifiant le chemin critique après chaque compression.",
      en: 'Crashing a non-critical activity (C) does not shorten the project: it already has float. Crash the critical path at the lowest cost per week (B at $5K, then A at $8K), rechecking the critical path after each step.',
    },
  },
  {
    id: 'hq32',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Priorisation WSJF : fonctionnalité X (valeur+urgence+réduction de risque = 24, taille 8) ; Y (score 15, taille 3) ; Z (score 30, taille 15). Quel ordre de traitement ?",
      en: 'WSJF prioritization: feature X (value+urgency+risk reduction = 24, size 8); Y (score 15, size 3); Z (score 30, size 15). What processing order?',
    },
    options: [
      { fr: 'Y (5,0) → X (3,0) → Z (2,0)', en: 'Y (5.0) → X (3.0) → Z (2.0)' },
      { fr: 'Z → X → Y : le score brut prime', en: 'Z → X → Y: raw score first' },
      { fr: 'X → Y → Z : équilibre score/taille', en: 'X → Y → Z: score/size balance' },
      { fr: 'Z → Y → X : les gros lots d’abord', en: 'Z → Y → X: big items first' },
    ],
    correct: 0,
    explanation: {
      fr: 'WSJF = coût du délai / taille : Y = 15/3 = 5 ; X = 24/8 = 3 ; Z = 30/15 = 2. Les éléments à fort ratio valeur/effort passent d’abord — pas les plus « gros » scores bruts.',
      en: 'WSJF = cost of delay / size: Y = 15/3 = 5; X = 24/8 = 3; Z = 30/15 = 2. Highest value-to-effort ratio goes first — not the biggest raw scores.',
    },
  },
  {
    id: 'hq33',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Une crise médiatique touche votre projet : un défaut produit est relayé sur les réseaux sociaux. Le plan de communication prévoit un reporting mensuel aux parties prenantes. Que faites-vous ?",
      en: 'A media crisis hits your project: a product defect is spreading on social media. The communications plan specifies monthly stakeholder reporting. What do you do?',
    },
    options: [
      {
        fr: "Passer en communication de crise, coordonnée et proactive",
        en: "Switch to crisis communication, coordinated and proactive",
      },
      { fr: 'Respecter le plan : le prochain rapport est dans 3 semaines', en: 'Follow the plan: the next report is in 3 weeks' },
      { fr: 'Ne rien communiquer tant que les faits ne sont pas certains', en: 'Communicate nothing until facts are certain' },
      { fr: 'Répondre personnellement sur les réseaux sociaux', en: 'Respond personally on social media' },
    ],
    correct: 0,
    explanation: {
      fr: "Le plan de communication est un outil, pas une contrainte : en crise, la fréquence et les canaux s'adaptent immédiatement, en coordination avec les fonctions compétentes (communication, juridique). Le silence alimente la crise.",
      en: 'The communications plan is a tool, not a straitjacket: in a crisis, frequency and channels adapt immediately, coordinated with the competent functions (comms, legal). Silence feeds the crisis.',
    },
  },
  {
    id: 'hq34',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre équipe veut ajouter au produit une optimisation « élégante » non demandée qui améliorerait les performances de 15 %. Le sprint a de la capacité disponible. Le PO n'a pas été consulté. Comment qualifier et traiter cette initiative ?",
      en: 'Your team wants to add an unrequested “elegant” optimization improving performance by 15%. The sprint has spare capacity. The PO has not been consulted. How should this initiative be classified and handled?',
    },
    options: [
      {
        fr: "Du gold plating : la proposer au PO via le backlog",
        en: "Gold plating: propose it to the PO via the backlog",
      },
      { fr: "L'implémenter : la capacité est disponible", en: 'Implement it: capacity is available' },
      { fr: "L'interdire : toute optimisation est du gaspillage", en: 'Forbid it: any optimization is waste' },
      { fr: "L'implémenter sans le dire pour faire une bonne surprise", en: 'Implement it quietly as a nice surprise' },
    ],
    correct: 0,
    explanation: {
      fr: "Ajouter de la valeur supposée sans décision du propriétaire de la valeur est du gold plating — même « gratuit », cela ajoute du risque et du code à maintenir. Le réflexe : en faire un élément de backlog arbitré.",
      en: 'Adding presumed value without the value owner’s decision is gold plating — even “free”, it adds risk and code to maintain. The reflex: turn it into an arbitrated backlog item.',
    },
  },
  {
    id: 'hq35',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le burnup de release montre : ligne « terminé » régulière, mais la ligne « périmètre total » monte plus vite qu'elle depuis 3 sprints. Qu'en concluez-vous ?",
      en: 'The release burnup shows: a steady “completed” line, but the “total scope” line has been rising faster than it for 3 sprints. What do you conclude?',
    },
    options: [
      {
        fr: "Le périmètre croît plus vite que la livraison : le maîtriser ou renégocier",
        en: "Scope grows faster than delivery: control it or renegotiate",
      },
      { fr: "L'équipe ralentit : il faut la renforcer pour rattraper la cible de la release", en: "The team is slowing down: it must be reinforced to catch up with the release target" },
      { fr: "Tout va bien : les deux lignes montent, donc le projet progresse normalement", en: "All is well: both lines rise, so the project is progressing normally" },
      { fr: "Le graphique burnup est inadapté aux releases et ne permet pas de conclure", en: "The burnup chart is unsuited to releases and does not allow a conclusion" },
    ],
    correct: 0,
    explanation: {
      fr: "C'est exactement ce que le burnup révèle (et que le burndown masque) : la divergence entre croissance du périmètre et rythme de livraison. La convergence exige de fermer le robinet ou de déplacer la cible.",
      en: 'This is precisely what a burnup reveals (and a burndown hides): divergence between scope growth and delivery rate. Convergence requires closing the tap or moving the target.',
    },
  },
  {
    id: 'hq36',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Un fournisseur en contrat à coûts remboursables (CPFF) multiplie les heures facturées sans progrès visible. Vous soupçonnez un pilotage laxiste de sa part. Quel levier contractuel et de processus actionnez-vous d'abord ?",
      en: 'A vendor on a cost-plus-fixed-fee (CPFF) contract keeps billing hours with no visible progress. You suspect loose management on their side. Which contractual and process lever do you pull first?',
    },
    options: [
      {
        fr: "Exiger les clauses de suivi : justification des heures, audits, critères de performance",
        en: "Enforce monitoring clauses: hours justification, audits, performance criteria",
      },
      { fr: "Résilier immédiatement le contrat sans passer par les mécanismes de contrôle prévus au contrat", en: "Terminate the contract immediately without using the control mechanisms provided in the contract" },
      { fr: "Convertir unilatéralement le contrat en forfait, sans l'accord du fournisseur", en: "Unilaterally convert the contract to fixed price, without the supplier’s consent" },
      { fr: "Cesser de payer les factures en attendant que le fournisseur justifie ses heures", en: "Stop paying invoices until the supplier justifies its hours" },
    ],
    correct: 0,
    explanation: {
      fr: "En CPFF, le risque de coût est chez l'acheteur : le contrôle passe par les mécanismes contractuels de surveillance et de jalonnement. Résilier ou cesser de payer sans processus expose à des réclamations.",
      en: 'Under CPFF, cost risk sits with the buyer: control operates through the contract’s monitoring and milestone mechanisms. Terminating or withholding payment without process invites claims.',
    },
  },
  {
    id: 'hq37',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "L'équipe A (interne) attend une API de l'équipe B (autre département, hors de votre autorité) dans 3 semaines. B vient de perdre deux développeurs. Votre jalon en dépend. Quelle est la MEILLEURE combinaison d'actions ?",
      en: 'Team A (internal) expects an API from team B (another department, outside your authority) in 3 weeks. B just lost two developers. Your milestone depends on it. What is the BEST combination of actions?',
    },
    options: [
      {
        fr: "Traiter la dépendance comme un risque actif, avec plan B technique",
        en: "Treat the dependency as an active risk, with a technical plan B",
      },
      { fr: "Attendre : l'équipe B a promis la date et il n'y a pas lieu de s'inquiéter", en: "Wait: team B promised the date and there is no cause for worry" },
      { fr: "Développer l'API vous-même sans prévenir B, pour ne plus dépendre d'elle", en: "Build the API yourself without telling B, to stop depending on them" },
      { fr: "Reporter immédiatement votre jalon sans chercher d'autre solution", en: "Immediately postpone your milestone without looking for another solution" },
    ],
    correct: 0,
    explanation: {
      fr: "Les dépendances externes se gèrent activement : visibilité (suivi), influence (escalade au bon niveau) et découplage technique (stub) pour ne pas subir. Une promesse fragilisée par les faits n'est plus un plan.",
      en: 'External dependencies are actively managed: visibility (tracking), influence (right-level escalation) and technical decoupling (stub) to avoid being hostage. A promise undermined by facts is no longer a plan.',
    },
  },
  {
    id: 'hq38',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "On vous demande de reprendre les « leçons apprises » d'un projet similaire. Vous découvrez qu'elles se réduisent à un fichier rempli le dernier jour, générique et sans contexte. Pour VOTRE projet, que mettez-vous en place ?",
      en: 'You are asked to reuse a similar project’s “lessons learned”. You discover they amount to a generic, context-free file filled in on the last day. For YOUR project, what do you set up?',
    },
    options: [
      {
        fr: "Une capture continue : rétrospectives et registre vivant",
        en: "Continuous capture: retrospectives and a living register",
      },
      { fr: "Un atelier de leçons apprises plus long, organisé une seule fois en fin de projet", en: "A longer lessons-learned workshop held once at the end of the project" },
      { fr: 'Un modèle de fichier plus détaillé', en: 'A more detailed file template' },
      { fr: "Rien : les leçons apprises ne servent jamais", en: 'Nothing: lessons learned are never useful' },
    ],
    correct: 0,
    explanation: {
      fr: "La valeur des leçons vient de leur capture À CHAUD et de leur application immédiate. Le registre des leçons apprises se tient tout au long du projet — la synthèse finale n'en est que la consolidation.",
      en: 'Lessons derive value from being captured FRESH and applied immediately. The lessons-learned register is maintained throughout the project — the final summary is merely its consolidation.',
    },
  },
  {
    id: 'hq39',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre organisation impose une « definition of ready » stricte avant qu'une story entre en sprint. L'équipe s'en plaint : « Le backlog est bloqué, le PO n'a pas le temps de tout préparer. » Le flux entrant s'assèche. Quelle analyse est correcte ?",
      en: 'Your organization mandates a strict Definition of Ready before stories enter a sprint. The team complains: “The backlog is stuck, the PO has no time to prepare everything.” Inflow is drying up. Which analysis is correct?',
    },
    options: [
      {
        fr: "La DoR freine le flux : l'alléger et affiner collaborativement",
        en: "The DoR slows flow: lighten it and refine collaboratively",
      },
      { fr: 'Il faut renforcer la DoR pour forcer la préparation', en: 'The DoR must be tightened to force preparation' },
      { fr: 'Il faut un deuxième PO', en: 'A second PO is needed' },
      { fr: "L'équipe doit attendre sans rien changer", en: 'The team must wait without changing anything' },
    ],
    correct: 0,
    explanation: {
      fr: "Une DoR trop stricte reproduit le « tout spécifier avant » en miniature et affame l'équipe. Le raffinement est une activité continue et collaborative — l'incertitude résiduelle se lève pendant le sprint.",
      en: 'An overly strict DoR recreates “specify everything upfront” in miniature and starves the team. Refinement is a continuous, collaborative activity — residual uncertainty is resolved during the sprint.',
    },
  },
  {
    id: 'hq40',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Deux options de correction d'un défaut : option R (rapide, 2 j, mais fragilise l'architecture) ; option P (propre, 8 j, durable). La release est dans 10 jours et le défaut bloque la recette client. Comment structurez-vous la décision ?",
      en: 'Two options to fix a defect: option Q (quick, 2d, but weakens the architecture); option C (clean, 8d, durable). Release is in 10 days and the defect blocks customer acceptance. How do you structure the decision?',
    },
    options: [
      {
        fr: "Option R seulement si la dette est tracée et planifiée, sinon option P",
        en: "Option R only if the debt is tracked and planned, otherwise option P",
      },
      { fr: "Option R systématiquement : la date de livraison prime sur la qualité interne", en: "Option R systematically: the delivery date outweighs internal quality" },
      { fr: "Option P systématiquement : la qualité prime quel que soit l'impact sur la date", en: "Option P systematically: quality prevails whatever the impact on the date" },
      { fr: "Laisser le développeur choisir seul, puisque c'est lui qui connaît le code", en: "Let the developer choose alone, since they know the code best" },
    ],
    correct: 0,
    explanation: {
      fr: "Le compromis vitesse/dette est un arbitrage de valeur, pas un dogme : il se décide explicitement avec les responsables de la valeur, et la dette consciemment créée entre au backlog avec une échéance — sinon elle devient invisible et permanente.",
      en: 'The speed/debt trade-off is a value decision, not a dogma: it is made explicitly with the value owners, and consciously created debt enters the backlog with a due date — otherwise it becomes invisible and permanent.',
    },
  },
  {
    id: 'hq41',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre projet a consommé 80 % de la réserve pour aléas alors qu'il n'est qu'à 45 % d'avancement. Les risques restants sont stables. Que faites-vous EN PREMIER ?",
      en: 'Your project has consumed 80% of its contingency reserve at only 45% completion. Remaining risks are stable. What do you do FIRST?',
    },
    options: [
      {
        fr: "Analyser quels risques ont consommé la réserve et si le solde suffit",
        en: "Analyze which risks consumed the reserve and whether the balance suffices",
      },
      { fr: "Demander immédiatement une rallonge de réserve pour sécuriser la suite du projet", en: "Immediately request an additional reserve to secure the rest of the project" },
      { fr: "Basculer les dépenses sur la réserve de management pour préserver celle des aléas", en: "Shift the spending to the management reserve to preserve the contingency" },
      { fr: "Geler toute utilisation de la réserve restante jusqu'à la fin du projet", en: "Freeze any use of the remaining reserve until the end of the project" },
    ],
    correct: 0,
    explanation: {
      fr: "Avant de demander ou geler quoi que ce soit : comprendre. Si la consommation vient de risques non anticipés récurrents, le profil de risque réel dépasse l'analyse initiale — c'est CE constat documenté qui justifiera une demande à la gouvernance.",
      en: 'Before requesting or freezing anything: understand. If the drawdown stems from recurring unanticipated risks, the real risk profile exceeds the initial analysis — THAT documented finding justifies a governance request.',
    },
  },
  {
    id: 'hq42',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le client exige d'assister aux daily meetings de l'équipe « pour la transparence ». Depuis sa venue, l'équipe ne mentionne plus aucun problème. Que proposez-vous ?",
      en: 'The customer insists on attending the team’s daily stand-ups “for transparency”. Since they joined, the team no longer mentions any problems. What do you propose?',
    },
    options: [
      {
        fr: "Offrir d'autres canaux de transparence et rendre le daily à l'équipe",
        en: "Offer other transparency channels and give the daily back to the team",
      },
      { fr: "Maintenir sa présence quotidienne : la transparence totale est une valeur fondamentale de l'agilité", en: "Maintain his daily presence: full transparency is a core agile value" },
      { fr: "Briefer l'équipe pour qu'elle parle librement devant lui", en: 'Brief the team to speak freely in front of them' },
      { fr: 'Créer un second daily « privé »', en: 'Create a second “private” daily' },
    ],
    correct: 0,
    explanation: {
      fr: "Le daily est un outil de coordination d'équipe, pas une instance de reporting : la présence du client a tué la franchise. La transparence client se sert par les bons canaux (revue de sprint, indicateurs) — un daily fantôme doublerait l'hypocrisie.",
      en: 'The daily is a team coordination tool, not a reporting forum: the customer’s presence killed candor. Customer transparency is served through proper channels (sprint review, metrics) — a shadow daily would double the hypocrisy.',
    },
  },
  {
    id: 'hq43',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Estimation à trois points d'une activité : optimiste 4 j, plus probable 6 j, pessimiste 14 j. Quelle est l'estimation PERT (bêta) et que révèle l'écart avec la moyenne simple ?",
      en: 'Three-point estimate for an activity: optimistic 4d, most likely 6d, pessimistic 14d. What is the PERT (beta) estimate and what does the gap with the simple average reveal?',
    },
    options: [
      {
        fr: "PERT = 7 j : la moyenne simple (8 j) surpondère le pessimiste",
        en: "PERT = 7 d: the simple average (8 d) overweights the pessimistic value",
      },
      { fr: "PERT = 8 j : la moyenne simple des trois valeurs de l'estimation", en: "PERT = 8 d: the simple average of the three estimate values" },
      { fr: "PERT = 6 j : la valeur la plus probable, qui sert de référence", en: "PERT = 6 d: the most likely value, which serves as the reference" },
      { fr: "PERT = 9 j : la moyenne entre l'optimiste et le pessimiste, (4 + 14)/2", en: "PERT = 9 d: the midpoint of optimistic and pessimistic, (4 + 14)/2" },
    ],
    correct: 0,
    explanation: {
      fr: "PERT bêta = (O + 4M + P)/6 = 42/6 = 7 j. La queue pessimiste longue (14 vs 4) signale un risque asymétrique : à investiguer (cause du scénario noir) plutôt qu'à moyenner aveuglément.",
      en: 'Beta PERT = (O + 4M + P)/6 = 42/6 = 7d. The long pessimistic tail (14 vs 4) signals asymmetric risk: investigate the dark scenario’s cause rather than blindly averaging.',
    },
  },
  {
    id: 'hq44',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre tableau kanban gère des demandes standard et des urgences de production. Les urgences désorganisent le flux à chaque arrivée. Quelle pratique kanban structure ce problème ?",
      en: 'Your kanban board handles standard requests and production emergencies. Emergencies disrupt the flow every time they arrive. Which kanban practice structures this problem?',
    },
    options: [
      {
        fr: "Des classes de service : une voie expedite à capacité limitée",
        en: "Classes of service: an expedite lane with limited capacity",
      },
      { fr: "Traiter les urgences en dehors du tableau, par un canal parallèle", en: "Handle emergencies outside the board, through a parallel channel" },
      { fr: "Doubler les limites de WIP pour absorber les urgences de production", en: "Double the WIP limits to absorb production emergencies" },
      { fr: "Refuser toutes les urgences qui arrivent en cours de semaine", en: "Refuse every emergency that arrives during the week" },
    ],
    correct: 0,
    explanation: {
      fr: "Les classes de service rendent la politique de priorité EXPLICITE : une voie expedite bornée (souvent 1 slot) absorbe les vraies urgences avec un coût de flux connu et visible — hors tableau, elles deviennent du travail invisible.",
      en: 'Classes of service make priority policy EXPLICIT: a bounded expedite lane (often 1 slot) absorbs true emergencies at a known, visible flow cost — off the board they become invisible work.',
    },
  },
  {
    id: 'hq45',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le sponsor veut annuler la phase pilote pour « gagner 2 mois » : « Le produit a été testé, déployons partout. » Le pilote devait valider l'adoption terrain dans 3 contextes métier différents. Que défendez-vous ?",
      en: 'The sponsor wants to cancel the pilot phase to “save 2 months”: “The product has been tested, deploy everywhere.” The pilot was to validate field adoption across 3 different business contexts. What do you defend?',
    },
    options: [
      {
        fr: "La valeur d'apprentissage du pilote : il valide l'ADOPTION, pas seulement le produit",
        en: "The pilot’s learning value: it validates ADOPTION, not just the product",
      },
      { fr: "Accepter : les tests ont validé le produit, le pilote n'apporte donc rien de plus", en: "Accept: tests validated the product, so the pilot adds nothing more" },
      { fr: "Refuser tout compromis sur la durée du pilote, quel qu'en soit le coût pour le sponsor", en: "Refuse any compromise on the pilot’s duration, whatever the cost to the sponsor" },
      { fr: "Déployer partout immédiatement avec une hotline renforcée pour absorber les difficultés", en: "Deploy everywhere immediately with a reinforced hotline to absorb difficulties" },
    ],
    correct: 0,
    explanation: {
      fr: "Tests et pilote réduisent des risques DIFFÉRENTS (produit vs adoption/contexte). La réponse experte n'est ni la capitulation ni la rigidité : réduire le pilote à son cœur d'apprentissage à plus forte valeur.",
      en: 'Testing and piloting reduce DIFFERENT risks (product vs adoption/context). The expert answer is neither capitulation nor rigidity: shrink the pilot to its highest-value learning core.',
    },
  },
  {
    id: 'hq46',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Vous découvrez qu'un jalon contractuel de votre fournisseur a été validé par un membre de votre équipe alors que les critères n'étaient pas remplis, « pour ne pas bloquer sa facturation ». Que faites-vous ?",
      en: 'You discover a vendor’s contractual milestone was signed off by one of your team members although the criteria were not met, “to avoid blocking their invoicing”. What do you do?',
    },
    options: [
      {
        fr: "Notifier formellement l'écart au fournisseur et recadrer la délégation interne",
        en: "Formally notify the vendor of the gap and reframe internal delegation",
      },
      { fr: "Annuler rétroactivement le paiement du fournisseur sans notification formelle préalable", en: "Retroactively cancel the supplier’s payment without prior formal notification" },
      { fr: "Laisser passer : le jalon suivant compensera l'écart constaté sur celui-ci", en: "Let it pass: the next milestone will make up the gap seen on this one" },
      { fr: "Sanctionner publiquement le membre qui a validé le jalon par erreur", en: "Publicly sanction the member who wrongly validated the milestone" },
    ],
    correct: 0,
    explanation: {
      fr: "Une validation de complaisance crée un fait contractuel qu'il faut corriger vite et formellement (avant qu'il ne se consolide), ET un problème de gouvernance interne (qui peut valider quoi) à recadrer sans lynchage public.",
      en: 'A courtesy sign-off creates a contractual fact that must be corrected quickly and formally (before it solidifies), AND an internal governance issue (who may sign what) to reset without public shaming.',
    },
  },
  {
    id: 'hq47',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Projet de 18 mois : la direction exige un reporting d'avancement en % physique, mais 60 % du travail est du développement logiciel dont « 90 % fait » stagne depuis 6 semaines. Quelle mesure d'avancement corrige ce biais ?",
      en: 'An 18-month project: leadership requires physical % complete reporting, but 60% of the work is software where “90% done” has stalled for 6 weeks. Which progress measure corrects this bias?',
    },
    options: [
      {
        fr: "Des jalons binaires fins, fondés sur des livrables vérifiables",
        en: "Fine-grained binary milestones based on verifiable deliverables",
      },
      { fr: "Demander des pourcentages plus précis, à la décimale, à chaque chef de lot", en: "Ask each work-package lead for more precise percentages, to the decimal" },
      { fr: "Faire estimer le pourcentage d'avancement par le management de l'organisation", en: "Have the percent complete estimated by the organization’s management" },
      { fr: "Mesurer uniquement les heures passées sur chaque lot de travaux", en: "Measure only the hours spent on each work package" },
    ],
    correct: 0,
    explanation: {
      fr: "Le syndrome des « 90 % finis » vient de la subjectivité du % déclaratif. Les règles de crédit d'avancement objectives (0/100, 50/50, jalons vérifiables) et un découpage fin rendent l'avancement mesurable. Les heures passées mesurent l'effort, pas le résultat.",
      en: 'The “90% done” syndrome stems from subjective declared %. Objective earning rules (0/100, 50/50, verifiable milestones) and fine decomposition make progress measurable. Hours spent measure effort, not outcome.',
    },
  },
  {
    id: 'hq48',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "En clôture d'un projet arrêté prématurément (décision stratégique), que devez-vous faire des livrables partiels et des enseignements ?",
      en: 'Closing a prematurely terminated project (strategic decision), what must you do with partial deliverables and learnings?',
    },
    options: [
      {
        fr: "Une clôture formelle complète : transférer les livrables, archiver, capturer les leçons",
        en: "A full formal closure: transfer deliverables, archive, capture lessons",
      },
      { fr: "Rien : le projet annulé n'a plus de valeur, il est inutile de formaliser quoi que ce soit ensuite", en: "Nothing: the cancelled project has no value left, so there is no point formalizing anything afterwards" },
      { fr: "Garder l'équipe en place jusqu'à épuisement du budget alloué au projet", en: "Keep the team in place until the project budget is used up" },
      { fr: "Détruire les livrables partiels non validés pour éviter toute réutilisation", en: "Destroy the unvalidated partial deliverables to prevent any reuse" },
    ],
    correct: 0,
    explanation: {
      fr: "Un arrêt prématuré suit le MÊME processus de clôture qu'une fin normale : les actifs partiels et les enseignements ont souvent une valeur résiduelle importante pour l'organisation — la bâcler la détruit.",
      en: 'Premature termination follows the SAME closure process as a normal end: partial assets and learnings often hold significant residual value for the organization — a sloppy closure destroys it.',
    },
  },
  {
    id: 'hq49',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre organisation applique un cadre agile à grande échelle. Deux trains de release doivent synchroniser une livraison commune au T3. Le train A glisse d'un incrément. Quel mécanisme du cadre traitez-vous en priorité ?",
      en: 'Your organization runs a scaled agile framework. Two release trains must synchronize a joint delivery in Q3. Train A slips one increment. Which framework mechanism do you engage first?',
    },
    options: [
      {
        fr: "La coordination inter-trains pour ré-arbitrer au niveau solution",
        en: "Cross-train coordination to re-arbitrate at solution level",
      },
      { fr: "Ajouter des équipes au train A pour qu'il absorbe les dépendances du train B", en: "Add teams to train A so that it absorbs train B’s dependencies" },
      { fr: "Laisser chaque train gérer indépendamment ses engagements et ses dates", en: "Let each train manage its own commitments and dates independently" },
      { fr: "Avancer la date du train B pour compenser le retard du train A", en: "Bring forward train B’s date to compensate for train A’s delay" },
    ],
    correct: 0,
    explanation: {
      fr: "À l'échelle, les glissements se traitent au niveau où vivent les dépendances : les instances de coordination inter-trains ré-arbitrent périmètre/date de la solution. Ajouter des équipes tard aggrave souvent le retard (loi de Brooks).",
      en: 'At scale, slips are handled at the level where dependencies live: cross-train coordination re-arbitrates solution scope/date. Adding teams late often worsens delay (Brooks’s law).',
    },
  },
  {
    id: 'hq50',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Audit de mi-projet : votre plan de management de la qualité prévoit des inspections que personne ne réalise, « remplacées » informellement par de la revue de code automatisée plus efficace. Que faites-vous ?",
      en: 'Mid-project audit: your quality management plan mandates inspections nobody performs, informally “replaced” by more effective automated code review. What do you do?',
    },
    options: [
      {
        fr: "Mettre le plan à jour formellement avec preuves d'efficacité",
        en: "Formally update the plan with evidence of effectiveness",
      },
      { fr: "Réimposer strictement les inspections initialement prévues au plan de qualité", en: "Strictly reimpose the inspections originally set in the quality plan" },
      { fr: "Laisser l'écart en l'état : la pratique observée fonctionne bien", en: "Leave the gap as is: the observed practice works well" },
      { fr: "Cacher l'écart à l'auditeur pour éviter une non-conformité au rapport", en: "Hide the gap from the auditor to avoid a non-conformity in the report" },
    ],
    correct: 0,
    explanation: {
      fr: "Deux erreurs possibles : la rigidité (réimposer une pratique inférieure) et le laisser-aller (plan et réalité divergents = perte de maîtrise). La réponse : aligner formellement le plan sur la meilleure pratique démontrée.",
      en: 'Two possible errors: rigidity (re-imposing an inferior practice) and drift (plan and reality diverging = loss of control). The answer: formally align the plan with the demonstrated better practice.',
    },
  },
  {
    id: 'hq51',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Fin d'itération : 8 stories « presque finies » (codées, non testées), 0 story livrable. Le PO est frustré. Quelle recommandation faites-vous à l'équipe pour l'itération suivante ?",
      en: 'End of iteration: 8 stories “almost done” (coded, untested), 0 shippable stories. The PO is frustrated. What do you recommend to the team for the next iteration?',
    },
    options: [
      {
        fr: "Limiter le WIP et « swarmer » pour finir les stories une à une",
        en: "Limit WIP and swarm to finish stories one by one",
      },
      { fr: "Allonger la durée des itérations pour laisser le temps de tout terminer", en: "Lengthen the iterations to leave time to finish everything" },
      { fr: "Compter les stories codées mais non testées dans la vélocité de l'équipe", en: "Count coded but untested stories in the team’s velocity" },
      { fr: "Ajouter un testeur dédié intervenant uniquement en fin d'itération", en: "Add a dedicated tester who intervenes only at the end of the iteration" },
    ],
    correct: 0,
    explanation: {
      fr: "« Presque fini » = zéro valeur livrable. Le problème est le parallélisme excessif : limiter le WIP et finir ensemble maximise le nombre de stories réellement TERMINÉES. Compter le travail non fini fausserait la vélocité.",
      en: '“Almost done” = zero shippable value. The problem is excessive parallelism: limiting WIP and finishing together maximizes truly DONE stories. Counting unfinished work would corrupt velocity.',
    },
  },
  {
    id: 'hq52',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre projet dépend d'une subvention versée par tranches conditionnées à des jalons. Un retard fournisseur menace le jalon de la tranche 2 (400 k€). La trésorerie ne couvre que 6 semaines au-delà. Quel enchaînement pilotage adoptez-vous ?",
      en: 'Your project depends on a grant paid in milestone-gated tranches. A vendor delay threatens the tranche-2 milestone ($400K). Cash covers only 6 weeks beyond it. Which management sequence do you adopt?',
    },
    options: [
      {
        fr: "Un risque de financement critique : compresser le chemin du jalon, dialoguer avec le financeur, prévoir la trésorerie",
        en: "A critical funding risk: compress the milestone path, talk to the funder, plan cash",
      },
      { fr: "Attendre le jalon puis négocier avec le financeur si la condition n'est pas remplie", en: "Wait for the milestone, then negotiate with the funder if the condition is not met" },
      { fr: "Déclarer le jalon atteint sur la base du travail prévu pour déclencher la tranche", en: "Declare the milestone achieved based on planned work to trigger the tranche" },
      { fr: "Suspendre les paiements aux fournisseurs pour préserver la trésorerie en attendant", en: "Suspend supplier payments to preserve cash in the meantime" },
    ],
    correct: 0,
    explanation: {
      fr: "Le financement conditionnel lie échéancier et trésorerie : la réponse combine action sur le délai (compression du chemin concerné), transparence anticipée avec le financeur (renégociation possible AVANT l'échec) et résilience financière. Falsifier le jalon est une fraude.",
      en: 'Conditional funding couples schedule and cash: the response combines schedule action (compressing the relevant path), early funder transparency (renegotiation is possible BEFORE failure) and financial resilience. Faking the milestone is fraud.',
    },
  },
  {
    id: 'hq53',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "L'analyse de la valeur acquise donne CPI = 1,15 et SPI = 1,10 depuis 4 mois. L'équipe demande à « rendre » la réserve non utilisée. Pourquoi est-ce prématuré ?",
      en: 'Earned value analysis shows CPI = 1.15 and SPI = 1.10 for 4 months. The team proposes “returning” the unused reserve. Why is this premature?',
    },
    options: [
      {
        fr: "La réserve couvre les risques RESTANTS, pas la performance passée",
        en: "The reserve covers REMAINING risks, not past performance",
      },
      { fr: "Ce n'est pas prématuré : la bonne performance justifie la libération immédiate de la réserve", en: "It is not premature: the good performance justifies releasing the reserve immediately" },
      { fr: 'La réserve ne se libère jamais avant la clôture', en: 'Reserves are never released before closure' },
      { fr: 'Le SPI doit dépasser 1,2 pour libérer la réserve', en: 'SPI must exceed 1.2 to release reserves' },
    ],
    correct: 0,
    explanation: {
      fr: "Bonne performance ≠ risques disparus : un CPI de 1,15 ne protège pas d'un risque majeur en fin de projet. La libération de réserve suit l'analyse du profil de risque résiduel, éventuellement par paliers aux jalons.",
      en: 'Good performance ≠ vanished risks: a 1.15 CPI does not protect against a major late-project risk. Reserve release follows residual risk profile analysis, possibly stepwise at milestones.',
    },
  },
  {
    id: 'hq54',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre plan de bascule prévoit un gel des changements (freeze) de 2 semaines avant la mise en production. Le marketing exige une « micro-modification » du texte d'accueil pendant le gel. Que faites-vous ?",
      en: 'Your cutover plan includes a 2-week change freeze before go-live. Marketing demands a “micro-change” to the welcome text during the freeze. What do you do?',
    },
    options: [
      {
        fr: "Suivre le processus d'exception du gel, avec évaluation d'impact expresse",
        en: "Follow the freeze exception process, with an express impact assessment",
      },
      { fr: "Accepter sans examen : une modification de texte ne peut pas casser la production", en: "Accept without review: a text change cannot break production" },
      { fr: "Refuser sans examen : le gel est absolu et aucune exception n'est possible", en: "Refuse without review: the freeze is absolute and no exception is possible" },
      { fr: "Reporter la mise en production pour pouvoir intégrer la modification demandée", en: "Postpone go-live in order to include the requested change" },
    ],
    correct: 0,
    explanation: {
      fr: "Un gel efficace prévoit sa propre procédure d'exception (rapide, tracée, avec autorité claire). Le danger n'est pas ce changement-ci mais le précédent : chaque contournement informel érode le gel pour les suivants.",
      en: 'An effective freeze includes its own exception procedure (fast, traced, clear authority). The danger is not this change but the precedent: each informal bypass erodes the freeze for the next ones.',
    },
  },
  {
    id: 'hq55',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Sur 200 anomalies ouvertes, l'équipe corrige en priorité les plus simples pour « faire baisser le compteur ». Les 12 anomalies critiques stagnent. Quel dispositif corrige ce biais ?",
      en: 'Out of 200 open defects, the team fixes the easiest ones first to “bring the counter down”. The 12 critical defects stagnate. Which mechanism corrects this bias?',
    },
    options: [
      {
        fr: "Prioriser par sévérité × impact, avec SLA, et suivre les critiques",
        en: "Prioritize by severity × impact, with SLAs, and track the critical ones",
      },
      { fr: "Un objectif de réduction du nombre total d'anomalies ouvertes pour chaque équipe", en: "A target to reduce the total number of open defects for each team" },
      { fr: "Une prime au nombre d'anomalies corrigées par développeur et par semaine", en: "A bonus on the number of defects fixed per developer per week" },
      { fr: "Un gel des nouvelles fonctionnalités jusqu'à la fermeture de toutes les anomalies", en: "A freeze on new features until all defects are closed" },
    ],
    correct: 0,
    explanation: {
      fr: "Le compteur brut incite au cherry-picking (loi de Goodhart). Prioriser par criticité avec des SLA et mesurer CE qui compte (résolution des critiques, âge des anomalies) aligne le comportement sur la valeur.",
      en: 'The raw counter incentivizes cherry-picking (Goodhart’s law). Criticality-based priorities with SLAs and measuring WHAT matters (critical resolution, defect age) aligns behavior with value.',
    },
  },
  {
    id: 'hq56',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre analyse des parties prenantes du processus d'approvisionnement révèle que le service juridique met 6 semaines à valider chaque contrat, ce qui est devenu LE goulot du projet. Que faites-vous ?",
      en: 'Your procurement process analysis reveals the legal department takes 6 weeks to approve each contract, now THE project bottleneck. What do you do?',
    },
    options: [
      {
        fr: "Collaborer avec le juridique : modèles pré-approuvés, seuils, lots de revue",
        en: "Collaborate with legal: pre-approved templates, thresholds, review batches",
      },
      { fr: "Contourner le juridique pour les petits contrats afin de gagner du temps", en: "Bypass legal for small contracts to save time" },
      { fr: "Escalader le service juridique comme un risque au sponsor sans autre démarche", en: "Escalate the legal department as a risk to the sponsor without further steps" },
      { fr: "Accepter le délai et décaler tous les jalons du projet en conséquence", en: "Accept the delay and shift all project milestones accordingly" },
    ],
    correct: 0,
    explanation: {
      fr: "Le juridique est une partie prenante avec ses contraintes, pas un obstacle : les solutions de flux (standardisation, délégation, anticipation) traitent le goulot durablement. Contourner crée un risque juridique ; escalader sans avoir collaboré est prématuré.",
      en: 'Legal is a stakeholder with constraints, not an obstacle: flow solutions (standardization, delegation, anticipation) fix the bottleneck durably. Bypassing creates legal risk; escalating before collaborating is premature.',
    },
  },
  {
    id: 'hq57',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "L'équipe estime une epic complexe à « 3 à 8 sprints » et le sponsor exige un engagement ferme avant tout développement. Quel compromis professionnel proposez-vous ?",
      en: 'The team estimates a complex epic at “3 to 8 sprints” and the sponsor demands a firm commitment before any development. What professional compromise do you propose?',
    },
    options: [
      {
        fr: "Un jalon de ré-estimation financé : explorer 1-2 sprints puis s'engager",
        en: "A funded re-estimation milestone: explore 1-2 sprints, then commit",
      },
      { fr: "S'engager sur 8 sprints (le pire cas) pour être certain de tenir la date", en: "Commit to 8 sprints (the worst case) to be certain of meeting the date" },
      { fr: "S'engager sur 3 sprints (le meilleur cas) pour répondre à l'exigence du sponsor", en: "Commit to 3 sprints (the best case) to meet the sponsor’s demand" },
      { fr: "S'engager sur 5,5 sprints (la moyenne) comme compromis entre les deux bornes", en: "Commit to 5.5 sprints (the average) as a compromise between the bounds" },
    ],
    correct: 0,
    explanation: {
      fr: "L'incertitude 3-8 signale un manque d'information, pas un manque de courage : acheter de l'information (exploration courte) avant de s'engager est la réponse experte. Pire cas, meilleur cas et moyenne sont trois façons de deviner.",
      en: 'A 3-8 spread signals missing information, not missing courage: buying information (short exploration) before committing is the expert answer. Worst case, best case and average are three ways of guessing.',
    },
  },
  {
    id: 'hq58',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Un test de charge tardif révèle que l'architecture ne tiendra pas le volume cible. Le correctif estimé : 2 mois. La date de lancement, annoncée publiquement, est dans 6 semaines. Quelles options présentez-vous à la gouvernance ?",
      en: 'A late load test reveals the architecture will not sustain the target volume. Estimated fix: 2 months. The publicly announced launch is in 6 weeks. Which options do you present to governance?',
    },
    options: [
      {
        fr: "Des options chiffrées et risquées (lancement limité, report, risque assumé) avec recommandation",
        en: "Costed, risk-rated options (limited launch, delay, accepted risk) with a recommendation",
      },
      { fr: "Le maintien du lancement tel que prévu : la date a été annoncée publiquement", en: "Keeping the launch as planned: the date has been announced publicly" },
      { fr: "Le report du lancement : seule option responsable face à un risque de charge", en: "Postponing the launch: the only responsible option given the load risk" },
      { fr: "Un correctif « allégé » livré en 6 semaines, sans nouveau test de charge", en: "A “light” fix delivered in 6 weeks, without a new load test" },
    ],
    correct: 0,
    explanation: {
      fr: "Le rôle du chef de projet : élargir l'espace de décision (le lancement progressif à volume limité est souvent la voie médiane) et le documenter avec risques et recommandation. Imposer une seule option — même « prudente » — appauvrit la décision.",
      en: 'The project manager’s role: widen the decision space (progressive, volume-capped launch is often the middle path) and document it with risks and a recommendation. Forcing a single option — even a “prudent” one — impoverishes the decision.',
    },
  },
  {
    id: 'hq59',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le projet précédent a échoué avec la même équipe et le même périmètre. Votre analyse montre : estimations imposées d'en haut, risques identifiés mais jamais traités, reporting embelli. Par quoi commencez-vous VOTRE gouvernance ?",
      en: 'The previous project failed with the same team and scope. Your analysis shows: top-down imposed estimates, risks identified but never acted on, embellished reporting. Where do you start YOUR governance?',
    },
    options: [
      {
        fr: "Rétablir la boucle information → décision, avec reporting factuel protégé",
        en: "Restore the information → decision loop, with protected factual reporting",
      },
      { fr: "Changer l'équipe en place pour repartir à neuf avec de nouvelles personnes", en: "Replace the team in place to start afresh with new people" },
      { fr: "Ajouter des niveaux de validation supplémentaires pour mieux contrôler l'équipe", en: "Add extra approval levels to control the team more closely" },
      { fr: "Réduire le périmètre de moitié par prudence pour limiter les risques d'échec", en: "Cut scope by half out of caution to limit the risk of failure" },
    ],
    correct: 0,
    explanation: {
      fr: "Les trois symptômes partagent une cause : un système où l'information vraie ne pilote pas les décisions. La correction est systémique (qui estime, qui traite les risques, protection de la vérité) — pas cosmétique (équipe, périmètre, bureaucratie).",
      en: 'The three symptoms share one cause: a system where true information does not drive decisions. The fix is systemic (who estimates, who owns risks, protecting truth) — not cosmetic (team, scope, bureaucracy).',
    },
  },
  {
    id: 'hq60',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre projet doit intégrer les livrables de trois sous-traitants aux plannings indépendants. Chaque intégration tardive des uns bloque les tests des autres. Quel dispositif de pilotage inter-fournisseurs instaurez-vous ?",
      en: 'Your project must integrate deliverables from three subcontractors with independent schedules. Each late integration blocks the others’ testing. Which cross-vendor management mechanism do you establish?',
    },
    options: [
      {
        fr: "Un planning d'intégration maître avec jalons d'interface contractualisés",
        en: "A master integration schedule with contractualized interface milestones",
      },
      { fr: "Des pénalités de retard plus sévères imposées à chacun des sous-traitants", en: "Harsher late penalties imposed on each subcontractor" },
      { fr: "Un intégrateur unique choisi parmi les trois sous-traitants pour tout coordonner", en: "A single integrator chosen among the three subcontractors to coordinate everything" },
      { fr: "Des tests d'intégration repoussés en toute fin de projet, après les livraisons", en: "Integration tests pushed to the very end of the project, after deliveries" },
    ],
    correct: 0,
    explanation: {
      fr: "Les dépendances inter-fournisseurs exigent une ORCHESTRATION : jalons d'interface opposables, intégration précoce et continue (pas en big bang final) et coordination régulière. Les pénalités motivent mais n'orchestrent rien.",
      en: 'Cross-vendor dependencies demand ORCHESTRATION: enforceable interface milestones, early continuous integration (not a final big bang) and regular coordination. Penalties motivate but orchestrate nothing.',
    },
  },
  {
    id: 'hq61',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "À 3 semaines de la fin, il reste 45 anomalies mineures ouvertes et le contrat prévoit « zéro anomalie » à la livraison. Les corriger toutes coûterait 5 semaines. Quelle démarche adoptez-vous ?",
      en: 'Three weeks from the end, 45 minor defects remain open and the contract stipulates “zero defects” at delivery. Fixing them all would take 5 weeks. What approach do you take?',
    },
    options: [
      {
        fr: "Négocier une acceptation avec réserves : liste classée, correction datée, avenant",
        en: "Negotiate acceptance with reservations: ranked list, dated fix, amendment",
      },
      { fr: "Livrer en masquant les anomalies connues pour respecter le contrat « zéro défaut »", en: "Deliver while hiding the known defects to comply with the “zero defect” contract" },
      { fr: "Repousser unilatéralement la livraison de 5 semaines pour tout corriger", en: "Unilaterally postpone delivery by 5 weeks to fix everything" },
      { fr: "Requalifier les anomalies en « améliorations » pour qu'elles sortent du périmètre", en: "Reclassify the defects as “enhancements” so they fall out of scope" },
    ],
    correct: 0,
    explanation: {
      fr: "Le « zéro anomalie » absolu est rarement atteignable ni utile pour des anomalies mineures : la transparence + un accord contractuel formel (réserves, plan daté) protège les deux parties. Masquer ou requalifier est de la dissimulation.",
      en: 'Absolute “zero defects” is rarely achievable or useful for minor issues: transparency + a formal contractual agreement (reservations, dated plan) protects both parties. Concealing or relabeling is deception.',
    },
  },
  {
    id: 'hq62',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre successeur reprend le projet à mi-parcours. Vous avez une semaine de tuilage. Que priorisez-vous dans le transfert ?",
      en: 'Your successor takes over the project midway. You have one week of overlap. What do you prioritize in the handover?',
    },
    options: [
      {
        fr: "Ce qui n'est PAS écrit : dynamiques, risques sensibles, engagements informels",
        en: "What is NOT written: dynamics, sensitive risks, informal commitments",
      },
      { fr: "La relecture ensemble de tout le plan de management du projet, document par document", en: "A joint reread of the whole project management plan, document by document" },
      { fr: "La liste exhaustive des tâches en cours dans l'outil de suivi du projet", en: "The exhaustive list of ongoing tasks in the project tracking tool" },
      { fr: "Un rapport de transfert écrit exhaustif remis le dernier jour du tuilage", en: "An exhaustive written handover report delivered on the last day of the handover" },
    ],
    correct: 0,
    explanation: {
      fr: "Les documents survivent au départ ; le savoir tacite, non. Le tuilage sert à transférer le contexte politique et historique invisible et à transférer la CONFIANCE des parties prenantes par des introductions directes.",
      en: 'Documents survive the departure; tacit knowledge does not. Overlap time exists to transfer the invisible political and historical context and to transfer stakeholder TRUST through direct introductions.',
    },
  },

  // ─────────────── BUSINESS hb01–hb08 ───────────────
  {
    id: 'hb01',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Deux projets en compétition pour le budget : P1 (VAN 800 k€, payback 4 ans) ; P2 (VAN 500 k€, payback 18 mois). L'entreprise traverse une crise de trésorerie. Que recommandez-vous et pourquoi ?",
      en: 'Two projects compete for budget: P1 (NPV $800K, payback 4 years); P2 (NPV $500K, payback 18 months). The company faces a cash crisis. What do you recommend and why?',
    },
    options: [
      {
        fr: "P2 : en crise de trésorerie, le payback peut primer sur la VAN, à expliciter",
        en: "P2: in a cash crunch, payback can outweigh NPV, to be made explicit",
      },
      { fr: "P1 dans tous les cas : la VAN est toujours le critère supérieur de décision", en: "P1 in all cases: NPV is always the superior decision criterion" },
      { fr: "P2 dans tous les cas : le payback prime en toute situation, quel que soit le contexte", en: "P2 in all cases: payback prevails in every situation, whatever the context" },
      { fr: "Les deux projets : couper chaque budget de moitié pour financer les deux", en: "Both projects: cut each budget in half to fund both" },
    ],
    correct: 0,
    explanation: {
      fr: "La VAN maximise la valeur théorique, mais le contexte (contrainte de liquidité) change la pondération des critères : une entreprise qui ne passe pas l'année ne touchera jamais la VAN de P1. Les critères de sélection servent la stratégie, pas l'inverse.",
      en: 'NPV maximizes theoretical value, but context (liquidity constraint) changes the criteria weighting: a company that does not survive the year never collects P1’s NPV. Selection criteria serve strategy, not the other way round.',
    },
  },
  {
    id: 'hb02',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre projet a déjà consommé 2 M€ sur 3. Une analyse récente montre que les bénéfices attendus ont fondu de 70 % (marché retourné). Le sponsor veut continuer « pour ne pas perdre les 2 M€ investis ». Que lui opposez-vous ?",
      en: 'Your project has spent $2M of $3M. A recent analysis shows expected benefits have shrunk 70% (market shift). The sponsor wants to continue “so the $2M invested is not wasted”. What do you counter with?',
    },
    options: [
      {
        fr: "Le biais des coûts irrécupérables : comparer seulement le coût restant aux bénéfices",
        en: "The sunk-cost bias: compare only the remaining cost to benefits",
      },
      { fr: "Rien : terminer ce que l'on a commencé est une règle saine de gestion", en: "Nothing: finishing what you started is a sound management rule" },
      { fr: "Un compromis : ne dépenser que 500 k€ de plus pour obtenir un résultat partiel utilisable", en: "A compromise: spend only €500k more to obtain a usable partial result" },
      { fr: "L'arrêt immédiat sans analyse supplémentaire, vu les 2 M€ déjà dépensés", en: "Immediate stop without further analysis, given the €2M already spent" },
    ],
    correct: 0,
    explanation: {
      fr: "Les coûts passés sont irrécupérables et ne doivent pas influencer la décision d'avenir : si 1 M€ restant > bénéfices résiduels, continuer détruit de la valeur supplémentaire. La décision formelle revient à la gouvernance, éclairée par cette analyse.",
      en: 'Past costs are unrecoverable and must not influence the forward decision: if the remaining $1M exceeds residual benefits, continuing destroys additional value. The formal decision rests with governance, informed by this analysis.',
    },
  },
  {
    id: 'hb03',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre produit conforme au règlement actuel sera visé par une nouvelle norme dans 14 mois (texte adopté, décrets en attente). L'adapter maintenant coûte +15 % ; attendre les décrets risque un retrofit à +40 %. Que proposez-vous ?",
      en: 'Your product complies with current regulation but will fall under a new standard in 14 months (law passed, implementing rules pending). Adapting now costs +15%; waiting for the rules risks a +40% retrofit. What do you propose?',
    },
    options: [
      {
        fr: "Une anticipation modulée : implémenter le certain, isoler l'incertain, suivre les décrets",
        en: "Modulated anticipation: implement the certain, isolate the uncertain, track decrees",
      },
      { fr: "Tout adapter immédiatement aux exigences supposées de la future norme", en: "Adapt everything immediately to the assumed requirements of the future standard" },
      { fr: "Attendre la publication des décrets : rien n'est encore obligatoire aujourd'hui", en: "Wait for the decrees to be published: nothing is mandatory yet" },
      { fr: "Livrer tel quel : la conformité actuelle suffit pour le lancement du produit", en: "Deliver as is: current compliance is enough for the product launch" },
    ],
    correct: 0,
    explanation: {
      fr: "Entre le tout-maintenant (risque de sur-adaptation à des exigences devinées) et l'attentisme (retrofit coûteux), la réponse experte découple : agir sur le certain, rendre le reste adaptable, réduire l'incertitude par la veille.",
      en: 'Between all-now (over-adapting to guessed requirements) and waiting (costly retrofit), the expert answer decouples: act on the certain, keep the rest adaptable, reduce uncertainty through monitoring.',
    },
  },
  {
    id: 'hb04',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Six mois après la livraison de votre projet, le sponsor rapporte que les bénéfices mesurés atteignent 30 % de la cible : les utilisateurs ont massivement conservé l'ancien processus « en parallèle ». Quelle leçon systémique en tirez-vous pour les projets futurs ?",
      en: 'Six months after your project’s delivery, the sponsor reports measured benefits at 30% of target: users massively kept the old process “in parallel”. What systemic lesson do you draw for future projects?',
    },
    options: [
      {
        fr: "Un plan de transition, des mesures d'adoption et un propriétaire des bénéfices après la livraison",
        en: "A transition plan, adoption measures and a benefits owner after delivery",
      },
      { fr: "Les utilisateurs étaient simplement réfractaires au changement et à la nouvelle solution proposée", en: "Users were simply resistant to change and to the new solution offered" },
      { fr: "Les bénéfices cibles étaient trop ambitieux dès le départ pour être atteints", en: "The target benefits were too ambitious from the start to be achieved" },
      { fr: "Le projet a échoué techniquement, ce qui explique l'absence de bénéfices", en: "The project failed technically, which explains the lack of benefits" },
    ],
    correct: 0,
    explanation: {
      fr: "Un ancien processus laissé vivant est la première cause de bénéfices fantômes : sans extinction organisée, mesure d'adoption et responsabilité post-projet, la valeur reste théorique. C'est une leçon de conception de projet, pas un défaut des utilisateurs.",
      en: 'A legacy process left alive is the top cause of phantom benefits: without organized retirement, adoption measurement and post-project ownership, value stays theoretical. It is a project design lesson, not a user defect.',
    },
  },
  {
    id: 'hb05',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Le comité stratégique réoriente l'entreprise vers un nouveau marché. Votre projet, à 60 % d'avancement, servait l'ancien axe. Le sponsor tarde à statuer et l'équipe continue de produire. Quel est le RISQUE principal de cette situation ?",
      en: 'The strategy committee pivots the company to a new market. Your project, 60% complete, served the old direction. The sponsor delays a ruling while the team keeps producing. What is the MAIN risk of this situation?',
    },
    options: [
      {
        fr: "Investir dans un objectif peut-être caduc : forcer une décision avec options chiffrées",
        en: "Investing in a possibly obsolete goal: force a decision with costed options",
      },
      { fr: "Démotiver l'équipe en prolongeant l'incertitude sur l'avenir du projet", en: "Demotivating the team by prolonging uncertainty about the project’s future" },
      { fr: "Perdre la face devant le comité stratégique en remettant le projet en cause", en: "Losing face before the strategy committee by questioning the project" },
      { fr: "Rater le jalon du trimestre et dégrader les indicateurs de performance", en: "Missing the quarter’s milestone and degrading performance indicators" },
    ],
    correct: 0,
    explanation: {
      fr: "Chaque semaine de production non alignée est un investissement potentiellement perdu : le coût de l'indécision croît linéairement. Le chef de projet provoque la décision en la rendant facile : options documentées, chiffrées, avec échéance.",
      en: 'Every week of misaligned production is potentially lost investment: the cost of indecision grows linearly. The project manager forces the decision by making it easy: documented, costed options with a deadline.',
    },
  },
  {
    id: 'hb06',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre projet d'usine peut choisir : procédé standard (12 M€) ou procédé bas-carbone (13,5 M€) réduisant les émissions de 40 %. Aucune obligation légale actuelle, mais une taxe carbone est débattue au parlement et vos clients B2B fixent des objectifs d'achats responsables. Comment cadrez-vous la décision ?",
      en: 'Your plant project can choose: standard process ($12M) or low-carbon process ($13.5M) cutting emissions 40%. No current legal obligation, but a carbon tax is being debated in parliament and your B2B customers set responsible sourcing targets. How do you frame the decision?',
    },
    options: [
      {
        fr: "Une analyse de valeur élargie : taxe carbone, exigences clients, actif échoué",
        en: "A broader value analysis: carbon tax, customer requirements, stranded asset",
      },
      { fr: "Le procédé standard : 1,5 M€ d'économie certaine prime sur tout le reste", en: "The standard process: €1.5M of certain savings outweighs everything else" },
      { fr: "Le procédé bas-carbone : l'enjeu écologique prime toujours sur le coût", en: "The low-carbon process: the ecological stake always outweighs cost" },
      { fr: "Attendre l'issue du débat parlementaire avant de décider quoi que ce soit sur le procédé", en: "Wait for the outcome of the parliamentary debate before deciding anything on the process" },
    ],
    correct: 0,
    explanation: {
      fr: "Ni dogme ni myopie : la durabilité s'intègre au business case par des scénarios quantifiés (taxe, marché, risque d'obsolescence réglementaire). Un actif industriel vit 20-30 ans : l'analyse doit couvrir cet horizon, pas le seul CAPEX initial.",
      en: 'Neither dogma nor myopia: sustainability enters the business case through quantified scenarios (tax, market, regulatory obsolescence risk). An industrial asset lives 20-30 years: the analysis must cover that horizon, not just initial CAPEX.',
    },
  },
  {
    id: 'hb07',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Une élue locale critique publiquement votre projet d'infrastructure, relayant des inquiétudes de riverains sur le bruit du chantier. Le permis est valide et le planning serré. Votre directeur suggère de « laisser passer l'orage ». Quel est le risque de cette approche et que proposez-vous ?",
      en: 'A local councillor publicly criticizes your infrastructure project, echoing residents’ concerns about construction noise. The permit is valid and the schedule tight. Your director suggests “letting the storm pass”. What is the risk of that approach, and what do you propose?',
    },
    options: [
      {
        fr: "L'inaction laisse l'opposition se structurer : engager riverains et élue maintenant",
        en: "Inaction lets opposition build: engage residents and the official now",
      },
      { fr: "Aucun risque : le permis délivré protège juridiquement le projet de toute opposition", en: "No risk: the issued permit legally protects the project from any opposition" },
      { fr: "Répondre à l'élue par voie de presse pour rétablir la vérité publiquement", en: "Reply to the official through the press to set the record straight publicly" },
      { fr: "Accélérer les travaux bruyants avant que la contestation ne s'organise", en: "Speed up the noisy works before the opposition organizes itself" },
    ],
    correct: 0,
    explanation: {
      fr: "La licence légale n'est pas la licence sociale : une opposition locale ignorée se transforme en recours et blocages bien plus coûteux que des mesures d'engagement précoces. Les parties prenantes externes se gèrent AVANT la crise.",
      en: 'A legal license is not a social license: ignored local opposition turns into appeals and blockades far costlier than early engagement measures. External stakeholders are managed BEFORE the crisis.',
    },
  },
  {
    id: 'hb08',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre PMO calcule que votre projet affiche un ROI de 22 %, mais vous découvrez que le calcul omet les coûts de formation et de maintenance des 3 premières années (qui ramèneraient le ROI à 9 %, sous le seuil de 12 % du portefeuille). Le projet est déjà approuvé. Que faites-vous ?",
      en: 'Your PMO calculates a 22% ROI for your project, but you discover the calculation omits training and first-3-years maintenance costs (which would drop ROI to 9%, below the portfolio’s 12% threshold). The project is already approved. What do you do?',
    },
    options: [
      {
        fr: "Corriger et remonter le calcul complet à la gouvernance, même défavorable",
        en: "Correct it and escalate the full calculation to governance, even if unfavorable",
      },
      { fr: "Ne rien dire : l'approbation du projet est acquise et le ROI importe peu", en: "Say nothing: the project’s approval is secured and ROI matters little" },
      { fr: "Réduire les coûts de formation pour faire remonter le ROI à un niveau acceptable", en: "Cut training costs to bring the ROI back up to an acceptable level" },
      { fr: "Signaler l'erreur au PMO de façon anonyme pour éviter toute conséquence", en: "Report the error to the PMO anonymously to avoid any consequence" },
    ],
    correct: 0,
    explanation: {
      fr: "Intégrité et intendance : maintenir sciemment une décision fondée sur des chiffres faux est une tromperie de la gouvernance. Couper la formation pour « sauver le ROI » détruirait l'adoption — donc les bénéfices réels eux-mêmes.",
      en: 'Integrity and stewardship: knowingly upholding a decision based on wrong numbers deceives governance. Cutting training to “save the ROI” would destroy adoption — and thus the very benefits.',
    },
  },
]

import type { Domain, Localized, Question } from '../types'

/**
 * Multi-question case studies — the exam's "case / scenario" item type: one
 * detailed scenario followed by several questions that all refer to it (the
 * July 2026 ECO lists it as a new format). Each sub-question exercises a
 * different task or moment of the story, so the scenario must be re-read for
 * every question. Sub-question tasks all belong to the case's domain.
 *
 * Questions are stored flat in the API: each row carries its case id,
 * position and the shared scenario (see flattenCases / Question.case).
 */
export interface CaseStudy {
  id: string
  domain: Domain
  scenario: Localized
  questions: Omit<Question, 'domain' | 'case'>[]
}

export function flattenCases(cases: CaseStudy[]): Question[] {
  return cases.flatMap((c) =>
    c.questions.map((q, i) => ({
      ...q,
      domain: c.domain,
      case: { id: c.id, scenario: c.scenario, index: i + 1, total: c.questions.length },
    })),
  )
}

export const CASE_STUDIES: CaseStudy[] = [
  // ═════════════════════════════ HUMAIN ═════════════════════════════
  {
    id: 'cs01',
    domain: 'people',
    scenario: {
      fr: "Une compagnie d'assurance modernise son portail clients. Le programme est hybride : l'équipe d'infrastructure suit un plan par phases, l'équipe produit travaille en sprints de deux semaines avec un product owner (PO) issu du marketing.\n\nÀ mi-parcours, le directeur des opérations, qui n'a jamais assisté aux revues, découvre que le portail changera le travail de ses 120 conseillers et menace de bloquer le déploiement. Le PO affirme que « le métier a validé le backlog ». Les conseillers, eux, disent n'avoir jamais été consultés, et deux développeurs en veulent au PO de « changer les priorités sans prévenir ».",
      en: 'An insurance company is modernizing its customer portal. The program is hybrid: the infrastructure team follows a phased plan, the product team works in two-week sprints with a product owner (PO) from marketing.\n\nMidway, the operations director, who never attended a review, discovers the portal will change the work of his 120 advisors and threatens to block deployment. The PO claims “the business validated the backlog”. The advisors say they were never consulted, and two developers resent the PO for “changing priorities without warning”.',
    },
    questions: [
      {
        id: 'cs01a',
        difficulty: 'medium',
        ecoTask: 'people-04',
        question: {
          fr: "Quelle erreur de départ explique le mieux la menace du directeur des opérations ?",
          en: 'Which initial mistake best explains the operations director’s threat?',
        },
        options: [
          { fr: "Le portail a été conçu sans tenir compte de l'infrastructure existante et des contraintes de l'équipe d'infrastructure", en: "The portal was designed without considering the existing infrastructure and the infrastructure team’s constraints" },
          { fr: "Le directeur et les conseillers n'ont pas été identifiés ni engagés comme parties prenantes clés", en: "The director and advisors were not identified or engaged as key stakeholders" },
          { fr: "Les sprints de deux semaines sont trop courts pour recueillir des retours métier", en: 'Two-week sprints are too short to collect business feedback' },
          { fr: "Le PO n'a pas assez détaillé chaque story avant le début du sprint", en: 'The PO did not detail each story enough before the sprint started' },
        ],
        correct: 1,
        explanation: {
          fr: "Une partie prenante très influente et un groupe fortement impacté n'ont pas été identifiés ni engagés : l'opposition tardive en est la conséquence. Les trois autres causes ne rendent pas compte de ce défaut d'implication.",
          en: 'A very influential stakeholder and a heavily impacted group were neither identified nor engaged: the late opposition follows. The other three causes do not explain this lack of involvement.',
        },
      },
      {
        id: 'cs01b',
        difficulty: 'hard',
        ecoTask: 'people-05',
        question: {
          fr: "Le chef de projet doit désamorcer la situation. Sélectionnez les DEUX actions les plus appropriées.",
          en: 'The project manager must defuse the situation. Select the TWO most appropriate actions.',
        },
        options: [
          { fr: "Rencontrer le directeur des opérations pour comprendre ses craintes et le faire participer aux prochaines revues", en: 'Meet the operations director to understand their concerns and bring them into the next reviews' },
          { fr: "Demander au sponsor d'imposer le déploiement malgré l'opposition", en: 'Ask the sponsor to force the deployment despite the opposition' },
          { fr: "Organiser avec des conseillers représentatifs des ateliers pour aligner leurs besoins sur les objectifs du portail", en: 'Run workshops with representative advisors to align their needs with the portal’s objectives' },
          { fr: "Retirer du backlog toutes les fonctions qui touchent le travail des conseillers", en: 'Remove from the backlog every feature that touches the advisors’ work' },
          { fr: "Attendre la fin du prochain jalon avant d'aborder le sujet", en: 'Wait until the end of the next milestone before addressing the topic' },
        ],
        correct: 0,
        correctMultiple: [0, 2],
        explanation: {
          fr: "Comprendre les craintes du décideur influent et aligner les attentes des utilisateurs concernés par des échanges facilités répond à la cause. Imposer, tout retirer ou attendre aggrave ou retarde le conflit.",
          en: 'Understanding the influential decision-maker’s concerns and aligning impacted users’ expectations through facilitated exchanges addresses the cause. Forcing, removing everything or waiting aggravates or delays the conflict.',
        },
      },
      {
        id: 'cs01c',
        difficulty: 'medium',
        ecoTask: 'people-02',
        question: {
          fr: "Les deux développeurs reprochent au PO de « changer les priorités sans prévenir ». Que doit faire le chef de projet ?",
          en: 'The two developers blame the PO for “changing priorities without warning”. What should the project manager do?',
        },
        options: [
          { fr: "Donner raison aux développeurs et retirer au PO le droit de modifier le backlog sans l'accord de l'équipe entière", en: "Side with the developers and remove the PO’s right to change the backlog without the whole team’s agreement" },
          { fr: "Ignorer le sujet : le PO est libre de ses priorités", en: 'Ignore the topic: the PO is free to set priorities' },
          { fr: "Analyser la source du désaccord avec eux, puis convenir de règles de base sur l'annonce des changements", en: "Analyze the source of the disagreement with them, then agree ground rules on announcing changes" },
          { fr: "Faire arbitrer le désaccord par le directeur des opérations, qui est le plus haut placé dans l'organisation", en: "Have the operations director arbitrate the disagreement, as the most senior person in the organization" },
        ],
        correct: 2,
        explanation: {
          fr: "Un conflit se traite en identifiant ses sources puis en convenant de règles de base partagées. Désigner un camp, ignorer ou faire arbitrer par un tiers sans rapport ne le résout pas.",
          en: 'A conflict is handled by identifying its sources then agreeing shared ground rules. Taking sides, ignoring or having an unrelated third party arbitrate does not resolve it.',
        },
      },
    ],
  },
  {
    id: 'cs02',
    domain: 'people',
    scenario: {
      fr: "Une équipe agile de neuf personnes développe une application de livraison de repas, répartie entre Lyon, Montréal et Manille. Les réunions ont lieu à 15 h (Lyon), si bien que Manille y participe à 22 h. La participation de Manille baisse, deux de ses membres ne répondent plus aux messages le soir, et un développeur senior de Montréal conteste régulièrement en réunion les décisions de la Scrum Master.\n\nLa vélocité reste stable, mais deux membres confient à la Scrum Master qu'ils pensent à partir. La direction demande pour la semaine prochaine un rapport montrant que « tout va bien » et attend que l'équipe s'engage sur trois fonctionnalités supplémentaires ce trimestre.",
      en: 'A nine-person agile team builds a meal-delivery app, spread across Lyon, Montreal and Manila. Meetings are held at 3 p.m. (Lyon), so Manila attends at 10 p.m. Manila’s participation is dropping, two of its members no longer answer messages in the evening, and a senior developer in Montreal regularly challenges the Scrum Master’s decisions in meetings.\n\nVelocity is stable, but two members confide to the Scrum Master that they are thinking of leaving. Management asks for a report next week showing that “all is well” and expects the team to commit to three additional features this quarter.',
    },
    questions: [
      {
        id: 'cs02a',
        difficulty: 'medium',
        ecoTask: 'people-03',
        question: {
          fr: "Quelle action de leadership traite le mieux le risque de départ lié aux horaires de Manille ?",
          en: 'Which leadership action best addresses the attrition risk linked to Manila’s hours?',
        },
        options: [
          { fr: "Rappeler que les horaires font partie du contrat des équipes réparties", en: 'Point out that hours are part of distributed teams’ terms' },
          { fr: "Faire tourner les horaires, privilégier l'asynchrone et en convenir avec l'équipe", en: "Rotate meeting times, favor asynchronous work and agree on it with the team" },
          { fr: "Offrir une prime aux membres de Manille sans changer les horaires de réunion qui les pénalisent", en: "Offer Manila members a bonus without changing the meeting times that penalize them" },
          { fr: "Remplacer les deux membres démotivés par des profils de Lyon", en: 'Replace the two demotivated members with Lyon-based profiles' },
        ],
        correct: 1,
        explanation: {
          fr: "Soutenir l'équipe passe par un partage équitable des contraintes d'horaires, décidé avec elle. Une prime ne change pas l'iniquité ; remplacer les membres ou renvoyer au contrat ignore la cause.",
          en: 'Supporting the team means fairly sharing schedule constraints, decided with it. A bonus does not change the inequity; replacing members or citing the contract ignores the cause.',
        },
      },
      {
        id: 'cs02b',
        difficulty: 'hard',
        ecoTask: 'people-03',
        question: {
          fr: "La direction veut que l'équipe s'engage sur trois fonctionnalités de plus alors que sa capacité est pleinement utilisée. Quelle est la bonne réponse de la chef de projet, et que doit-elle faire ?",
          en: 'Management wants the team to commit to three more features while its capacity is fully used. What is the project manager’s right response?',
        },
        options: [
          { fr: "Accepter l'engagement demandé pour préserver la confiance de la direction à l'égard de l'équipe", en: "Accept the requested commitment to preserve management’s trust in the team" },
          { fr: "Relayer la position de l'équipe avec des données et proposer des options", en: "Relay the team’s position with data and propose options" },
          { fr: "Demander à l'équipe de s'engager et de faire des heures en plus", en: 'Ask the team to commit and work extra hours' },
          { fr: "Répondre qu'une équipe agile ne prend jamais d'engagement trimestriel", en: 'Answer that an agile team never makes quarterly commitments' },
        ],
        correct: 1,
        explanation: {
          fr: "Représenter la voix de l'équipe, c'est porter sa position et ses données vers la direction avec des options. Accepter, faire des heures en plus ou refuser par principe ne protège ni la capacité ni la relation.",
          en: 'Representing the team’s voice means carrying its position and data to management with options. Accepting, extra hours or refusing on principle protects neither capacity nor the relationship.',
        },
      },
      {
        id: 'cs02c',
        difficulty: 'medium',
        ecoTask: 'people-08',
        question: {
          fr: "La direction demande un rapport montrant que « tout va bien ». Que doit faire la chef de projet ?",
          en: 'Management asks for a report showing that “all is well”. What should the project manager do?',
        },
        options: [
          { fr: "Produire le rapport demandé, en ne mentionnant que les points positifs et les bons indicateurs de vélocité", en: "Produce the requested report, mentioning only positives and the good velocity indicators" },
          { fr: "Comprendre les besoins de décision, puis rendre compte factuellement, risques inclus", en: "Understand decision needs, then report factually, risks included" },
          { fr: "Refuser de remettre un rapport tant que les horaires ne sont pas réglés", en: 'Refuse to submit a report until the schedule issue is settled' },
          { fr: "Remettre le tableau de bord brut de l'équipe, sans commentaire", en: 'Hand over the team’s raw dashboard, with no comment' },
        ],
        correct: 1,
        explanation: {
          fr: "Un rapport utile est factuel et répond aux besoins de décision, y compris les risques et les actions. Ne retenir que le positif, refuser ou transmettre brut ne rend pas service à la gouvernance.",
          en: 'A useful report is factual and answers decision needs, including risks and actions. Keeping only positives, refusing or passing it raw does not serve governance.',
        },
      },
    ],
  },
  {
    id: 'cs03',
    domain: 'people',
    scenario: {
      fr: "Après une réorganisation, la direction décide de fusionner deux équipes produit (14 personnes) en une seule équipe agile. Les annonces ont été faites par courriel, sans explication sur la raison de la fusion. Deux experts historiques du système de facturation, qui détiennent l'essentiel de la connaissance non documentée, ne cachent pas leur frustration, et l'un d'eux parle de prendre sa retraite anticipée. Les nouveaux membres ne savent pas qui décide de quoi, et chacun résume « l'objectif de l'équipe » différemment.\n\nLe chef de projet doit faire fonctionner la nouvelle équipe en deux mois pour une échéance réglementaire.",
      en: 'After a reorganization, management decides to merge two product teams (14 people) into a single agile team. The announcements were made by email, with no explanation of why. Two long-standing experts of the billing system, who hold most of the undocumented knowledge, make no secret of their frustration, and one of them talks of taking early retirement. New members do not know who decides what, and everyone summarizes “the team’s goal” differently.\n\nThe project manager must get the new team working within two months for a regulatory deadline.',
    },
    questions: [
      {
        id: 'cs03a',
        difficulty: 'medium',
        ecoTask: 'people-01',
        question: {
          fr: "Quelle première démarche aide le plus à établir une vision commune pour la nouvelle équipe ?",
          en: 'Which first step helps most to establish a shared vision for the new team?',
        },
        options: [
          { fr: "Rédiger seul un énoncé de vision soigné et le diffuser par courriel à toute la nouvelle équipe fusionnée", en: "Write a polished vision statement alone and email it to the whole merged team" },
          { fr: "Reprendre la vision de l'une des deux anciennes équipes", en: 'Reuse the vision of one of the two former teams' },
          { fr: "Animer un atelier où l'équipe reformule le but commun et ce que la fusion doit accomplir", en: "Run a workshop where the team restates the shared purpose and what the merger must achieve" },
          { fr: "Attendre que les tensions retombent avant d'aborder la vision, quitte à retarder l'échéance réglementaire", en: "Wait for tensions to ease before addressing the vision, even if it delays the regulatory deadline" },
        ],
        correct: 2,
        explanation: {
          fr: "La vision se construit avec l'équipe et les parties prenantes clés, et se promeut ensuite. L'imposer, l'hériter ou attendre ne crée pas de compréhension commune.",
          en: 'A vision is built with the team and key stakeholders, then promoted. Imposing it, inheriting it or waiting does not create shared understanding.',
        },
      },
      {
        id: 'cs03b',
        difficulty: 'hard',
        ecoTask: 'people-07',
        question: {
          fr: "Un des experts historiques envisage de partir. Sélectionnez les DEUX actions les plus appropriées pour protéger la connaissance critique.",
          en: 'One of the long-standing experts is considering leaving. Select the TWO most appropriate actions to protect critical knowledge.',
        },
        options: [
          { fr: "Identifier les connaissances essentielles du système de facturation et organiser un transfert progressif : binômage, ateliers, documentation", en: 'Identify the billing system’s essential knowledge and organize a gradual transfer: pairing, workshops, documentation' },
          { fr: "Exiger que les experts documentent tout en une semaine", en: 'Require the experts to document everything in one week' },
          { fr: "Faire des deux experts les mentors des nouveaux membres et valoriser ce rôle", en: 'Make the two experts mentors for the new members and value that role' },
          { fr: "Limiter l'accès au code du système aux seuls experts pour éviter les erreurs", en: 'Restrict access to the system code to the experts alone to avoid errors' },
          { fr: "Attendre l'annonce officielle du départ avant d'organiser quoi que ce soit", en: 'Wait for the official departure announcement before organizing anything' },
        ],
        correct: 0,
        correctMultiple: [0, 2],
        explanation: {
          fr: "Cibler la connaissance critique et organiser un transfert par la pratique, tout en valorisant les experts comme mentors, protège la connaissance et leur engagement. Exiger tout en une semaine, verrouiller l'accès ou attendre l'aggrave.",
          en: 'Targeting critical knowledge and transferring it through practice, while valuing experts as mentors, protects both knowledge and their engagement. Demanding everything in a week, locking access or waiting worsens it.',
        },
      },
      {
        id: 'cs03c',
        difficulty: 'medium',
        ecoTask: 'people-03',
        question: {
          fr: "Les nouveaux membres ne savent pas qui décide de quoi. Quelle action traite le mieux ce problème ?",
          en: 'New members do not know who decides what. Which action best addresses this?',
        },
        options: [
          { fr: "Définir avec l'équipe, dans une charte, les rôles, responsabilités et limites de décision", en: "Define with the team, in a charter, roles, responsibilities and decision boundaries" },
          { fr: "Décider seul de chaque sujet pendant les deux mois pour éviter toute ambiguïté dans l'équipe", en: "Decide every topic alone for the two months to avoid any ambiguity in the team" },
          { fr: "Laisser les rôles se clarifier d'eux-mêmes au fil des sprints, sans formaliser les responsabilités de chacun", en: "Let roles clarify themselves over the sprints, without formalizing anyone’s responsibilities" },
          { fr: "Envoyer l'organigramme de l'ancienne structure", en: 'Send the old structure’s org chart' },
        ],
        correct: 0,
        explanation: {
          fr: "Des rôles et des responsabilités clairs s'établissent avec l'équipe, par exemple dans une charte. Tout décider seul, attendre ou renvoyer à l'ancien organigramme ne le fait pas.",
          en: 'Clear roles and responsibilities are established with the team, for instance in a charter. Deciding everything alone, waiting or pointing to the old org chart does not.',
        },
      },
    ],
  },
  {
    id: 'cs04',
    domain: 'people',
    scenario: {
      fr: "Une chaîne de magasins lance une application de fidélité en mode agile. Le sponsor (directeur marketing) a signé la vision il y a quatre mois. Depuis, le service juridique a demandé de nouvelles règles sur les données personnelles, le service informatique veut un autre fournisseur d'authentification, et un directeur régional, inquiet pour ses ventes, réclame des fonctionnalités de promotions locales.\n\nLors de la dernière revue, la satisfaction exprimée par les parties prenantes est « correcte », mais seuls deux d'entre elles sur huit sont venues. Les rapports hebdomadaires sont longs et peu lus ; le sponsor dit « ne pas savoir où en est vraiment le projet ».",
      en: 'A retail chain is launching a loyalty app in agile mode. The sponsor (marketing director) signed the vision four months ago. Since then, the legal department has asked for new personal-data rules, IT wants a different authentication vendor, and a regional director, worried about sales, demands local-promotion features.\n\nAt the last review, stakeholder satisfaction is described as “fine”, but only two of eight stakeholders attended. Weekly reports are long and little read; the sponsor says he “does not really know where the project stands”.',
    },
    questions: [
      {
        id: 'cs04a',
        difficulty: 'hard',
        ecoTask: 'people-05',
        question: {
          fr: "Les demandes des directions divergent des objectifs initiaux. Quelle action est la plus appropriée pour aligner les attentes ?",
          en: 'The directorates’ requests diverge from the initial objectives. Which action is most appropriate to align expectations?',
        },
        options: [
          { fr: "Accepter toutes les demandes pour préserver l'adhésion de chacun", en: 'Accept all requests to preserve everyone’s support' },
          { fr: "Rejeter toute demande qui n'est pas dans la vision initiale", en: 'Reject any request not in the initial vision' },
          { fr: "Classer les parties prenantes et faciliter une discussion commune pour aligner les priorités sur la valeur", en: "Classify stakeholders and facilitate a joint discussion to align priorities on value" },
          { fr: "Faire trancher chaque demande par le sponsor, sans en parler aux autres parties prenantes concernées", en: "Have the sponsor decide each request, without telling the other stakeholders concerned" },
        ],
        correct: 2,
        explanation: {
          fr: "Classer les parties prenantes, identifier leurs attentes et faciliter leur alignement sur la valeur et les objectifs est la démarche attendue. Tout accepter, tout rejeter ou décider sans dialogue ne crée pas l'alignement.",
          en: 'Classifying stakeholders, identifying their expectations and facilitating alignment on value and objectives is the expected approach. Accepting all, rejecting all or deciding without dialogue does not create alignment.',
        },
      },
      {
        id: 'cs04b',
        difficulty: 'medium',
        ecoTask: 'people-06',
        question: {
          fr: "Seuls deux des huit parties prenantes sont venus à la revue et la satisfaction annoncée est « correcte ». Comment le chef de projet doit-il juger la satisfaction réelle ?",
          en: 'Only two of the eight stakeholders came to the review and reported satisfaction is “fine”. How should the project manager judge real satisfaction?',
        },
        options: [
          { fr: "La considérer comme acquise : aucun mécontentement n'a été exprimé lors de la dernière revue de sprint", en: "Treat it as secured: no dissatisfaction was voiced at the last sprint review" },
          { fr: "Recueillir directement les attentes et la satisfaction des absents, puis ajuster", en: "Gather the absent stakeholders’ expectations and satisfaction directly, then adjust" },
          { fr: "Envoyer à toutes les parties prenantes un questionnaire sur la qualité et le format de la dernière revue", en: "Send all stakeholders a questionnaire on the quality and format of the last review" },
          { fr: "Reporter la prochaine revue de deux mois", en: 'Postpone the next review by two months' },
        ],
        correct: 1,
        explanation: {
          fr: "L'absence n'est pas l'accord : superviser la satisfaction suppose d'aller chercher l'information auprès des absents et de répondre en conséquence.",
          en: 'Absence is not agreement: monitoring satisfaction means going to get the information from the absent and responding accordingly.',
        },
      },
      {
        id: 'cs04c',
        difficulty: 'medium',
        ecoTask: 'people-08',
        question: {
          fr: "Le sponsor trouve les rapports hebdomadaires longs et dit ne pas savoir où en est le projet. Que doit faire le chef de projet ?",
          en: 'The sponsor finds the weekly reports long and says he does not know where the project stands. What should the project manager do?',
        },
        options: [
          { fr: "Ajouter des annexes pour détailler chaque activité de l'équipe et de chaque sprint en profondeur", en: "Add appendices detailing each team activity and each sprint in depth" },
          { fr: "Comprendre ses besoins de décision et fournir un compte rendu court : écarts, risques, décisions", en: "Understand his decision needs and provide a short report: variances, risks, decisions" },
          { fr: "Supprimer les rapports et ne communiquer qu'à la demande", en: 'Drop the reports and communicate only on request' },
          { fr: "Lui envoyer le rapport plus tôt pour qu'il ait le temps de le lire", en: 'Send him the report earlier so he has time to read it' },
        ],
        correct: 1,
        explanation: {
          fr: "Créer des rapports conformes aux attentes du commanditaire, c'est partir de ses besoins de décision. Plus de détail, la suppression ou un envoi anticipé ne les satisfont pas.",
          en: 'Creating reports that match the sponsor’s expectations starts from their decision needs. More detail, removal or earlier sending does not satisfy them.',
        },
      },
    ],
  },

  // ═════════════════════════════ PROCESSUS ═════════════════════════════
  {
    id: 'cs05',
    domain: 'process',
    scenario: {
      fr: "Une équipe Scrum de sept personnes développe une plateforme de réservation pour un client qui impose une mise en service le 15 novembre (accord commercial avec un partenaire). Le backlog compte 520 points ; la vélocité des six derniers sprints (sprints de deux semaines) est de 41, 38, 44, 40, 35 et 39 points. Il reste 11 sprints avant la date, dont un sprint réduit par les congés d'été.\n\nLe client demande « une date ferme pour chaque fonction » et un rapport mensuel de coûts. Le PO vient d'ajouter 80 points au backlog et l'équipe signale que deux fonctions dépendent d'une API du partenaire, livrée « courant octobre ».",
      en: 'A seven-person Scrum team builds a booking platform for a client that requires go-live on November 15 (commercial agreement with a partner). The backlog is 520 points; velocity over the last six two-week sprints is 41, 38, 44, 40, 35 and 39. Eleven sprints remain before the date, one of which is shortened by summer leave.\n\nThe client asks for “a firm date for each feature” and a monthly cost report. The PO has just added 80 points to the backlog and the team reports that two features depend on a partner API, delivered “sometime in October”.',
    },
    questions: [
      {
        id: 'cs05a',
        difficulty: 'hard',
        ecoTask: 'process-08',
        question: {
          fr: "Quelle conclusion le chef de projet peut-il tirer sur la date du 15 novembre, au vu de la vélocité et du backlog ?",
          en: 'What conclusion can the project manager draw about the November 15 date, given velocity and backlog?',
        },
        options: [
          { fr: "La date est tenable : 520 points / 40 points par sprint = 13 sprints, ce qui reste acceptable avec un petit effort", en: "The date is feasible: 520 points / 40 points per sprint = 13 sprints, which remains acceptable with a little effort" },
          { fr: "La date est à risque : 600 points à ~40 par sprint demandent ~15 sprints, plus que les 11 restants", en: "The date is at risk: 600 points at ~40 per sprint need ~15 sprints, more than the 11 remaining" },
          { fr: "La date est sûre : la vélocité moyenne dépasse les 38 points demandés", en: 'The date is safe: average velocity exceeds the 38 points required' },
          { fr: "On ne peut rien conclure : l'agilité ne permet aucune prévision", en: 'Nothing can be concluded: agility allows no forecasting' },
        ],
        correct: 1,
        explanation: {
          fr: "Avec 600 points (520 + 80) et une vélocité moyenne d'environ 39-40 points, il faut environ 15 sprints, soit plus que les 11 disponibles. La prévision doit déclencher un arbitrage entre périmètre, capacité et date.",
          en: 'With 600 points (520 + 80) and an average velocity of about 39-40, about 15 sprints are needed, more than the 11 available. The forecast must trigger a trade-off between scope, capacity and date.',
        },
      },
      {
        id: 'cs05b',
        difficulty: 'hard',
        ecoTask: 'process-09',
        question: {
          fr: "Le client veut une date ferme par fonction. Quelle réponse de gestion de l'état et de communication est la plus adaptée ?",
          en: 'The client wants a firm date per feature. Which status-and-communication response is most suitable?',
        },
        options: [
          { fr: "Fournir des dates fermes pour toutes les fonctions afin d'éviter un conflit avec le client et ses partenaires", en: "Provide firm dates for all features to avoid a conflict with the client and its partners" },
          { fr: "Refuser de donner la moindre date", en: 'Refuse to give any date' },
          { fr: "Une feuille de route avec fourchettes de dates par lot, vélocité et burnup, mise à jour chaque sprint", en: "A roadmap with date ranges per batch, velocity and burnup, updated each sprint" },
          { fr: "Donner uniquement le pourcentage d'avancement global du backlog, sans prévision ni détail par fonction", en: "Give only the overall backlog progress percentage, with no forecast or per-feature detail" },
        ],
        correct: 2,
        explanation: {
          fr: "Communiquer l'état avec des fourchettes fondées sur les données (vélocité, burnup) et mises à jour à chaque sprint répond au besoin de visibilité sans fausse précision. Dates fermes, refus ou simple pourcentage n'y répondent pas.",
          en: 'Communicating status with data-based ranges (velocity, burnup) updated each sprint meets the visibility need without false precision. Firm dates, refusal or a bare percentage does not.',
        },
      },
      {
        id: 'cs05c',
        difficulty: 'medium',
        ecoTask: 'process-08',
        question: {
          fr: "Deux fonctions dépendent d'une API du partenaire, livrée « courant octobre ». Quelle pratique d'échéancier est la plus appropriée ?",
          en: 'Two features depend on a partner API delivered “sometime in October”. Which scheduling practice is most appropriate?',
        },
        options: [
          { fr: "Planifier ces fonctions en octobre comme si l'API était livrée le 1er", en: 'Schedule these features in October as if the API were delivered on the 1st' },
          { fr: "Les retirer de l'échéancier jusqu'à confirmation de la date", en: 'Remove them from the schedule until the date is confirmed' },
          { fr: "Rendre la dépendance visible, convenir d'une date avec le partenaire, prévoir une simulation d'API", en: "Make the dependency visible, agree a date with the partner, plan an API stub" },
          { fr: "Demander au client de gérer lui-même la relation avec le partenaire et de garantir la date de livraison", en: "Ask the client to manage the relationship with the partner itself and guarantee the delivery date" },
        ],
        correct: 2,
        explanation: {
          fr: "Une dépendance externe se coordonne : date d'engagement, contournement (simulation d'API) et séquencement. Faire comme si elle était livrée tôt, la retirer ou la déléguer ne la maîtrise pas.",
          en: 'An external dependency is coordinated: commitment date, workaround (API stub) and sequencing. Pretending it arrives early, removing it or delegating it does not control it.',
        },
      },
    ],
  },
  {
    id: 'cs06',
    domain: 'process',
    scenario: {
      fr: "Un fabricant de dispositifs médicaux développe un appareil connecté : une partie matérielle (capteurs, boîtier, certification) avec des délais de fournisseurs de 14 semaines, et une application mobile dont les besoins évoluent avec les retours de cliniciens. L'organisation est habituée au prédictif ; le PMO exige un plan de management du projet intégré et des revues de phase, tandis que l'équipe logicielle veut travailler en sprints.\n\nLe sponsor souhaite aussi que le projet limite son empreinte environnementale (matériaux, emballages) et que l'équipe suive les exigences de qualité réglementaires. Aucun choix d'approche n'a encore été fait.",
      en: 'A medical-device maker is developing a connected device: a hardware part (sensors, casing, certification) with supplier lead times of 14 weeks, and a mobile app whose needs evolve with clinician feedback. The organization is used to predictive; the PMO requires an integrated project management plan and phase reviews, while the software team wants to work in sprints.\n\nThe sponsor also wants the project to limit its environmental footprint (materials, packaging) and the team to follow regulatory quality requirements. No approach has been chosen yet.',
    },
    questions: [
      {
        id: 'cs06a',
        difficulty: 'medium',
        ecoTask: 'process-01',
        question: {
          fr: "Quelle approche de développement le chef de projet doit-il recommander ?",
          en: 'Which development approach should the project manager recommend?',
        },
        options: [
          { fr: "Une approche hybride : prédictive pour le matériel et la certification, itérative pour l'application", en: "A hybrid approach: predictive for hardware and certification, iterative for the app" },
          { fr: "Une approche entièrement prédictive pour répondre au PMO", en: 'A fully predictive approach to satisfy the PMO' },
          { fr: "Une approche entièrement agile, y compris pour les commandes de composants à longs délais et la certification", en: "A fully agile approach, including long-lead component orders and certification" },
          { fr: "Laisser chaque équipe travailler indépendamment, sans plan commun", en: 'Let each team work independently, with no common plan' },
        ],
        correct: 0,
        explanation: {
          fr: "Des éléments à longs délais et fortement réglementés se planifient en prédictif ; une application dont les besoins évoluent se livre par itérations. L'hybride, synchronisé par un plan intégré, épouse la nature du projet.",
          en: 'Long-lead, heavily regulated elements are planned predictively; an app whose needs evolve is delivered iteratively. Hybrid, synchronized by an integrated plan, fits the nature of the project.',
        },
      },
      {
        id: 'cs06b',
        difficulty: 'medium',
        ecoTask: 'process-01',
        question: {
          fr: "Le sponsor veut limiter l'empreinte environnementale. Où le chef de projet doit-il d'abord intégrer cette exigence ?",
          en: 'The sponsor wants to limit environmental footprint. Where should the project manager first build this requirement in?',
        },
        options: [
          { fr: "Dans le plan de management : exigences de durabilité, métriques, activités et responsables", en: "In the management plan: sustainability requirements, metrics, activities and owners" },
          { fr: "Dans le rapport de fin de projet", en: 'In the end-of-project report' },
          { fr: "Dans la communication externe de l'entreprise, sans modifier le plan de management du projet lui-même", en: "In the company’s external communication, without changing the project management plan itself" },
          { fr: "Dans le registre des problèmes", en: 'In the issue log' },
        ],
        correct: 0,
        explanation: {
          fr: "Les exigences de durabilité sont des informations indispensables à intégrer au plan : exigences, métriques, activités, responsables. Les traiter après coup ou hors plan les rend invérifiables.",
          en: 'Sustainability requirements are essential information to build into the plan: requirements, metrics, activities, owners. Handling them afterwards or outside the plan makes them unverifiable.',
        },
      },
      {
        id: 'cs06c',
        difficulty: 'hard',
        ecoTask: 'process-07',
        question: {
          fr: "Sélectionnez les DEUX actions les plus appropriées pour gérer la qualité de ce projet réglementé et hybride.",
          en: 'Select the TWO most appropriate actions to manage the quality of this regulated hybrid project.',
        },
        options: [
          { fr: "Recueillir dès le départ les exigences de qualité et réglementaires et les traduire en critères d'acceptation et en définition de « terminé »", en: 'Collect quality and regulatory requirements from the start and translate them into acceptance criteria and a definition of done' },
          { fr: "Réserver tous les contrôles à une phase de test finale", en: 'Reserve all checks for a final test phase' },
          { fr: "Prévoir des revues de qualité continues, des preuves conservées à chaque étape et une amélioration continue des processus", en: 'Plan continuous quality reviews, evidence kept at each step and continuous process improvement' },
          { fr: "Limiter la documentation pour ne pas ralentir l'équipe logicielle", en: 'Limit documentation so as not to slow the software team' },
          { fr: "Laisser le fournisseur de composants définir seul les critères de qualité", en: 'Let the component supplier set the quality criteria alone' },
        ],
        correct: 0,
        correctMultiple: [0, 2],
        explanation: {
          fr: "Dans un contexte réglementé, la qualité se planifie dès le départ (exigences, critères, définition de terminé) et se vérifie en continu avec preuves et amélioration. Tout concentrer en fin de projet, réduire la documentation ou déléguer au fournisseur est risqué.",
          en: 'In a regulated context, quality is planned from the start (requirements, criteria, definition of done) and verified continuously with evidence and improvement. Concentrating everything at the end, cutting documentation or delegating to the supplier is risky.',
        },
      },
    ],
  },
  {
    id: 'cs07',
    domain: 'process',
    scenario: {
      fr: "Une banque confie à un prestataire le développement de son application mobile pendant 12 mois, avec des exigences qui évolueront. Le contrat envisagé est un forfait ferme sur un cahier des charges de 200 pages ; le prestataire demande, lui, un tarif plus élevé pour accepter des changements de périmètre fréquents. L'équipe du prestataire compte 8 personnes, dont trois seniors partagés avec d'autres clients.\n\nLa banque dispose d'une enveloppe annuelle, validée par tranches trimestrielles. Au troisième mois, le prestataire annonce un dépassement de 12 % sur ses heures et demande de prélever sur la tranche suivante.",
      en: 'A bank entrusts a contractor with developing its mobile app over 12 months, with evolving requirements. The envisaged contract is a firm fixed price on a 200-page specification; the contractor, for its part, asks for a higher rate to accept frequent scope changes. The contractor’s team has 8 people, including three seniors shared with other clients.\n\nThe bank has an annual envelope, validated in quarterly tranches. In month three, the contractor announces a 12% overrun on its hours and asks to draw on the next tranche.',
    },
    questions: [
      {
        id: 'cs07a',
        difficulty: 'hard',
        ecoTask: 'process-05',
        question: {
          fr: "Quel type de contrat est le plus approprié pour ce projet ?",
          en: 'Which contract type is most appropriate for this project?',
        },
        options: [
          { fr: "Le forfait ferme proposé, pour garantir le prix total à la banque quelles que soient les évolutions", en: "The proposed firm fixed price, to guarantee the total price to the bank whatever the changes" },
          { fr: "Un contrat à coûts remboursables sans plafond, pour que le prestataire accepte tous les changements", en: "A cost-reimbursable contract with no ceiling, so that the contractor accepts all changes" },
          { fr: "Un contrat en régie plafonnée par itérations, avec revues de valeur et sorties anticipées", en: "A capped time-and-materials contract by iteration, with value reviews and early exits" },
          { fr: "Un accord verbal pour rester flexible", en: 'A verbal agreement to stay flexible' },
        ],
        correct: 2,
        explanation: {
          fr: "Quand le périmètre évolue, un contrat par itérations, plafonné, avec revues de valeur et sorties partage le risque. Un forfait figé ou des coûts sans plafond ne conviennent pas.",
          en: 'When scope evolves, a capped, iteration-based contract with value reviews and exits shares risk. A frozen fixed price or uncapped costs does not suit.',
        },
      },
      {
        id: 'cs07b',
        difficulty: 'hard',
        ecoTask: 'process-06',
        question: {
          fr: "Le prestataire annonce un dépassement de 12 % et demande de prélever sur la tranche suivante. Que doit faire le chef de projet ?",
          en: 'The contractor announces a 12% overrun and asks to draw on the next tranche. What should the project manager do?',
        },
        options: [
          { fr: "Accepter le prélèvement demandé : la tranche suivante sera compensée plus tard par une révision du plan", en: "Accept the requested draw: the next tranche will be compensated later by a plan revision" },
          { fr: "Refuser toute discussion sur le dépassement", en: 'Refuse any discussion of the overrun' },
          { fr: "Analyser les causes de l'écart, prévoir la dépense finale et traiter l'écart avec la gouvernance", en: "Analyze the causes of the variance, forecast final spend and handle it with governance" },
          { fr: "Réduire immédiatement l'équipe du prestataire de 12 %", en: 'Immediately cut the contractor’s team by 12%' },
        ],
        correct: 2,
        explanation: {
          fr: "Suivre les déviations financières et collaborer avec la gouvernance : analyser les causes, prévoir la dépense finale, proposer des options. Prélever d'office, refuser ou couper sans analyse n'est pas une réponse.",
          en: 'Tracking financial variances and collaborating with governance: analyze causes, forecast final spend, offer options. Drawing outright, refusing or cutting without analysis is not an answer.',
        },
      },
      {
        id: 'cs07c',
        difficulty: 'medium',
        ecoTask: 'process-04',
        question: {
          fr: "Trois des seniors du prestataire sont partagés avec d'autres clients et peu disponibles. Quelle démarche est la plus appropriée pour la gestion des ressources ?",
          en: 'Three of the contractor’s seniors are shared with other clients and rarely available. Which approach is most appropriate for resource management?',
        },
        options: [
          { fr: "Accepter leur faible disponibilité sans rien dire", en: 'Accept their low availability without saying anything' },
          { fr: "Exiger un temps plein de ces seniors sans discussion avec le prestataire ni ajustement du contrat", en: "Demand these seniors full-time with no discussion with the contractor or contract adjustment" },
          { fr: "Convenir contractuellement d'une allocation minimale, suivre la disponibilité et prévoir des relais", en: "Agree a minimum allocation contractually, track availability and plan backups" },
          { fr: "Remplacer le prestataire dès le troisième mois", en: 'Replace the contractor in the third month' },
        ],
        correct: 2,
        explanation: {
          fr: "Gérer les ressources partagées, c'est convenir d'un niveau d'allocation, suivre la disponibilité et prévoir des relais. Subir, exiger sans discuter ou remplacer d'emblée ne la sécurisent pas.",
          en: 'Managing shared resources means agreeing an allocation level, tracking availability and planning backups. Accepting, demanding without discussion or replacing at once does not secure it.',
        },
      },
    ],
  },
  {
    id: 'cs08',
    domain: 'process',
    scenario: {
      fr: "Une collectivité développe un service en ligne de demande d'aides sociales. La première version (MVP), livrée au sprint 6, permet de déposer un dossier. Les données d'usage montrent que 70 % des utilisateurs abandonnent à l'étape des justificatifs, et que deux fonctions livrées (suivi détaillé, export) sont presque inutilisées. Le sponsor veut malgré cela finir le périmètre prévu, « puisqu'il a été approuvé », et clore le projet au sprint 12.\n\nLe service des opérations doit reprendre le produit et n'a reçu ni formation ni documentation. Les indicateurs de projet (vélocité, budget) sont bons.",
      en: 'A local authority is building an online service to apply for social benefits. The first version (MVP), delivered in sprint 6, lets users submit a file. Usage data show 70% of users drop out at the supporting-documents step, and two delivered features (detailed tracking, export) are barely used. The sponsor nevertheless wants to finish the planned scope, “since it was approved”, and close the project at sprint 12.\n\nThe operations department must take over the product and has received neither training nor documentation. Project indicators (velocity, budget) are good.',
    },
    questions: [
      {
        id: 'cs08a',
        difficulty: 'hard',
        ecoTask: 'process-03',
        question: {
          fr: "Que doit faire le chef de projet au vu des données d'usage ?",
          en: 'What should the project manager do in light of the usage data?',
        },
        options: [
          { fr: "Terminer le périmètre approuvé : les indicateurs de projet sont bons", en: 'Finish the approved scope: project indicators are good' },
          { fr: "Réexaminer la valeur avec le sponsor et les utilisateurs, réorienter le backlog vers les abandons", en: "Revisit value with the sponsor and users, steer the backlog toward drop-outs" },
          { fr: "Supprimer immédiatement les deux fonctions peu utilisées", en: 'Immediately delete the two little-used features' },
          { fr: "Augmenter la vélocité de l'équipe pour terminer le périmètre prévu plus rapidement avant la date de clôture", en: "Increase the team’s velocity to finish the planned scope faster before the closing date" },
        ],
        correct: 1,
        explanation: {
          fr: "Examiner la valeur tout au long du projet et réorienter le travail selon les données d'usage est le cœur d'une livraison axée sur la valeur. Terminer aveuglément, supprimer sans analyse ou accélérer ne traite pas l'abandon.",
          en: 'Reviewing value throughout the project and redirecting work on usage data is the core of value-driven delivery. Finishing blindly, deleting without analysis or speeding up does not address drop-out.',
        },
      },
      {
        id: 'cs08b',
        difficulty: 'medium',
        ecoTask: 'process-10',
        question: {
          fr: "Le service des opérations n'a reçu ni formation ni documentation. Que doit faire le chef de projet avant de clore ?",
          en: 'The operations department has received neither training nor documentation. What should the project manager do before closing?',
        },
        options: [
          { fr: "Clore au sprint 12 comme prévu : la remise officielle du produit aux opérations est déjà formalisée", en: "Close at sprint 12 as planned: the official handover of the product to operations is already formalized" },
          { fr: "Valider la préparation de l'exploitation et obtenir l'approbation avant de clore", en: "Validate operations’ readiness and obtain approval before closing" },
          { fr: "Laisser les opérations demander de l'aide si besoin", en: 'Let operations ask for help if needed' },
          { fr: "Garder l'équipe indéfiniment en place pour assurer le support après la clôture du projet", en: "Keep the team in place indefinitely to provide support after project closure" },
        ],
        correct: 1,
        explanation: {
          fr: "La clôture implique de valider la préparation à la transition vers les opérations et d'obtenir l'approbation des parties prenantes. Clore formellement sans passation réelle ou garder l'équipe sans limite ne la réalise pas.",
          en: 'Closure means validating transition readiness for operations and obtaining stakeholder approval. Closing formally without real handover or keeping the team indefinitely does not achieve it.',
        },
      },
      {
        id: 'cs08c',
        difficulty: 'medium',
        ecoTask: 'process-09',
        question: {
          fr: "Les indicateurs de projet sont bons alors que 70 % des utilisateurs abandonnent. Que montre cette situation sur l'évaluation de l'état du projet ?",
          en: 'Project indicators are good while 70% of users drop out. What does this show about evaluating project status?',
        },
        options: [
          { fr: "Que les indicateurs de projet suffisent à juger l'état du projet", en: 'That project indicators are enough to judge project status' },
          { fr: "Compléter les métriques de projet par des métriques de valeur et d'usage", en: "Complement project metrics with value and usage metrics" },
          { fr: "Que les données d'usage ne sont pas fiables et qu'il faut d'abord les vérifier auprès des utilisateurs", en: "That usage data are not reliable and must first be checked with users" },
          { fr: "Que le tableau de bord doit être simplifié", en: 'That the dashboard should be simplified' },
        ],
        correct: 1,
        explanation: {
          fr: "Des indicateurs de production peuvent être bons alors que la valeur n'est pas au rendez-vous : l'état réel s'évalue avec des métriques de valeur et d'usage en plus. Les mettre en doute ou simplifier n'éclaire pas.",
          en: 'Output indicators can be good while value is missing: real status is assessed with value and usage metrics in addition. Doubting them or simplifying does not inform.',
        },
      },
    ],
  },
  {
    id: 'cs09',
    domain: 'process',
    scenario: {
      fr: "Un programme agile à grande échelle regroupe quatre équipes qui construisent une plateforme de paiement. Les équipes utilisent chacune leur propre outil et leurs propres métriques ; le PMO réclame une vue consolidée mensuelle pour le comité de pilotage.\n\nDonnées du trimestre :\n• Équipe A : vélocité 40 puis 38 puis 33 ; délai de cycle 6 j puis 7 j puis 9 j.\n• Équipe B : vélocité stable à 52 ; défauts en production : 3, 4, 9.\n• Équipe C : vélocité 30, 31, 30 ; un jalon d'intégration avec l'équipe D a glissé de 2 puis 4 puis 6 jours.\n• Équipe D : vélocité 44, 45, 44 ; en attente d'une API de l'équipe C.\n\nLe comité a vu des tableaux « tout vert » les deux derniers mois.",
      en: 'A large-scale agile program brings together four teams building a payments platform. Each team uses its own tool and metrics; the PMO asks for a monthly consolidated view for the steering committee.\n\nQuarter data:\n• Team A: velocity 40 then 38 then 33; cycle time 6 d then 7 d then 9 d.\n• Team B: velocity stable at 52; production defects: 3, 4, 9.\n• Team C: velocity 30, 31, 30; an integration milestone with team D slipped by 2 then 4 then 6 days.\n• Team D: velocity 44, 45, 44; waiting for an API from team C.\n\nThe committee saw “all green” dashboards for the last two months.',
    },
    questions: [
      {
        id: 'cs09a',
        difficulty: 'hard',
        ecoTask: 'process-09',
        question: {
          fr: "Quelle conclusion tirer des données du trimestre ?",
          en: 'What conclusion can be drawn from the quarter data?',
        },
        options: [
          { fr: "Le programme est globalement sain : deux équipes sur quatre conservent une vélocité stable depuis le début", en: "The program is broadly healthy: two of four teams keep a stable velocity since the start" },
          { fr: "Plusieurs signaux de dérive existent que des tableaux « tout vert » ne montrent pas", en: "Several drift signals exist that “all green” dashboards do not show" },
          { fr: "Seule l'équipe A pose problème", en: 'Only team A is a problem' },
          { fr: "Les vélocités ne sont pas comparables, donc aucune conclusion n'est possible", en: 'Velocities are not comparable, so no conclusion is possible' },
        ],
        correct: 1,
        explanation: {
          fr: "Les tendances (délai de cycle qui s'allonge, défauts qui triplent, jalon qui glisse de 2 à 6 jours) révèlent des dérives que la vélocité seule masque. Il faut analyser les causes et projeter l'effet.",
          en: 'Trends (lengthening cycle time, tripling defects, milestone slipping from 2 to 6 days) reveal drift that velocity alone hides. Causes must be analyzed and the effect projected.',
        },
      },
      {
        id: 'cs09b',
        difficulty: 'hard',
        ecoTask: 'process-09',
        question: {
          fr: "Le PMO veut une vue consolidée alors que chaque équipe a ses propres métriques. Que doit faire le chef de projet ?",
          en: 'The PMO wants a consolidated view while each team has its own metrics. What should the project manager do?',
        },
        options: [
          { fr: "Additionner les vélocités des quatre équipes", en: 'Add up the four teams’ velocities' },
          { fr: "Définir quelques métriques communes et réconcilier les sources dans un tableau partagé", en: "Define a few common metrics and reconcile sources in a shared dashboard" },
          { fr: "Imposer un outil unique et des estimations identiques à toutes les équipes dès demain matin sans consultation", en: "Impose a single tool and identical estimates on all teams starting tomorrow morning without consultation" },
          { fr: "Répondre qu'aucune consolidation n'est possible en agile", en: 'Answer that no consolidation is possible in agile' },
        ],
        correct: 1,
        explanation: {
          fr: "Développer les métriques et la réconciliation, c'est définir des indicateurs communs et rapprocher les sources. Additionner des vélocités n'a pas de sens ; imposer ou refuser ne répond pas au besoin.",
          en: 'Developing metrics and reconciliation means defining common indicators and bringing sources together. Adding velocities is meaningless; imposing or refusing does not meet the need.',
        },
      },
      {
        id: 'cs09c',
        difficulty: 'hard',
        ecoTask: 'process-08',
        question: {
          fr: "Le jalon d'intégration entre C et D glisse de 2 puis 4 puis 6 jours, et D attend une API de C. Quelle est la meilleure action d'analyse des déviations de l'échéancier ?",
          en: 'The C–D integration milestone slips by 2, 4, then 6 days, and D is waiting for an API from C. What is the best schedule-variance analysis action?',
        },
        options: [
          { fr: "Demander à D de patienter : C finira par livrer", en: 'Ask D to be patient: C will eventually deliver' },
          { fr: "Analyser la cause avec C et D, projeter l'effet sur la date et convenir d'un plan", en: "Analyze the cause with C and D, project the effect on the date and agree a plan" },
          { fr: "Replanifier simplement le jalon de 6 jours sans rechercher la cause du glissement ni son effet sur le programme", en: "Simply reschedule the milestone by 6 days without seeking the cause of the slip or its effect on the program" },
          { fr: "Remplacer l'équipe C par une autre", en: 'Replace team C with another' },
        ],
        correct: 1,
        explanation: {
          fr: "Une dérive qui s'accentue appelle une analyse des causes, une projection de son effet sur la date et un plan convenu avec les équipes concernées. Patienter, replanifier mécaniquement ou remplacer une équipe ne traite pas la cause.",
          en: 'A growing slip calls for cause analysis, projecting its effect on the date and a plan agreed with the teams concerned. Waiting, mechanically rescheduling or replacing a team does not address the cause.',
        },
      },
    ],
  },

  // ═════════════════════════════ ENVIRONNEMENT COMMERCIAL ═════════════════════════════
  {
    id: 'cs10',
    domain: 'business',
    scenario: {
      fr: "Une équipe agile développe un service de téléconsultation destiné à plusieurs pays européens. En cours de projet :\n• un nouveau règlement sur la protection des données de santé entre en vigueur dans deux des pays cibles dans six mois ;\n• un concurrent annonce une offre gratuite proche de la fonctionnalité principale ;\n• le service juridique demande que chaque incrément conserve des preuves de conformité.\n\nLe PO propose de « continuer le backlog tel quel pour tenir le calendrier ». Un client pilote demande, de plus, une modification importante du parcours de consentement, dont l'impact sur le périmètre est incertain. La gouvernance prévoit un comité de changement mensuel.",
      en: 'An agile team is developing a telehealth service aimed at several European countries. During the project:\n• a new health-data protection regulation comes into force in two of the target countries in six months;\n• a competitor announces a free offer close to the main feature;\n• the legal department asks that each increment keep compliance evidence.\n\nThe PO proposes to “carry on with the backlog as is to keep the schedule”. A pilot customer also requests a significant change to the consent journey, whose impact on scope is uncertain. Governance provides for a monthly change committee.',
    },
    questions: [
      {
        id: 'cs10a',
        difficulty: 'hard',
        ecoTask: 'business-08',
        question: {
          fr: "Le PO propose de continuer le backlog tel quel. Que doit répondre le chef de projet ?",
          en: 'The PO proposes carrying on with the backlog as is. What should the project manager answer?',
        },
        options: [
          { fr: "D'accord : le backlog a été validé et le calendrier prime", en: 'Agreed: the backlog was validated and the schedule prevails' },
          { fr: "Passer en revue les changements externes, évaluer leur impact sur le backlog avec le PO, surveiller", en: "Review the external changes, assess their impact on the backlog with the PO, keep monitoring" },
          { fr: "Arrêter le projet jusqu'à ce que le marché soit clarifié", en: 'Stop the project until the market is clarified' },
          { fr: "Copier l'offre gratuite du concurrent pour ne pas perdre de clients sur le marché européen", en: "Copy the competitor’s free offer so as not to lose customers on the European market" },
        ],
        correct: 1,
        explanation: {
          fr: "Passer en revue les changements de l'environnement externe, évaluer et prioriser leur impact sur le périmètre et le backlog, puis analyser en continu : c'est la démarche attendue. Ignorer, arrêter ou copier ne l'est pas.",
          en: 'Reviewing external environment changes, assessing and prioritizing their impact on scope and backlog, then analyzing continuously: that is the expected approach. Ignoring, stopping or copying is not.',
        },
      },
      {
        id: 'cs10b',
        difficulty: 'medium',
        ecoTask: 'business-02',
        question: {
          fr: "Le service juridique veut des preuves de conformité à chaque incrément. Quelle pratique y répond le mieux ?",
          en: 'The legal department wants compliance evidence at each increment. Which practice best meets this?',
        },
        options: [
          { fr: "Un audit de conformité unique avant la mise en production, mené par une équipe externe spécialisée", en: "A single compliance audit before release, run by a specialized external team" },
          { fr: "Intégrer les critères de conformité à la définition de terminé et conserver les preuves", en: "Build compliance criteria into the definition of done and keep the evidence" },
          { fr: "Rédiger la documentation de conformité à la fin du projet, à partir des souvenirs de l'équipe", en: "Write the compliance documentation at project end, from the team’s memories" },
          { fr: "Confier la conformité à un service externe qui ne rencontre jamais l'équipe", en: 'Leave compliance to an external department that never meets the team' },
        ],
        correct: 1,
        explanation: {
          fr: "Utiliser des techniques qui soutiennent la conformité — critères dans la définition de terminé, vérification itérative, preuves conservées — évite de découvrir les écarts à la fin.",
          en: 'Using techniques that support compliance — criteria in the definition of done, iterative verification, retained evidence — avoids discovering gaps at the end.',
        },
      },
      {
        id: 'cs10c',
        difficulty: 'hard',
        ecoTask: 'business-03',
        question: {
          fr: "Le client pilote demande une modification importante du parcours de consentement. Quel enchaînement correspond à la maîtrise des changements ?",
          en: 'The pilot customer requests a significant change to the consent journey. Which sequence corresponds to change control?',
        },
        options: [
          { fr: "Intégrer le changement dès le prochain sprint, puis en informer le comité de changement mensuel après coup", en: "Integrate the change from the next sprint, then inform the monthly change committee afterwards" },
          { fr: "Refuser toute modification venant d'un client pilote", en: 'Refuse any change from a pilot customer' },
          { fr: "Évaluer l'impact, faire décider l'instance, communiquer l'état, mettre en œuvre si approuvé, mettre à jour", en: "Assess impact, have the body decide, communicate status, implement if approved, update" },
          { fr: "Laisser le développeur décider de l'intégration", en: 'Let the developer decide on integration' },
        ],
        correct: 2,
        explanation: {
          fr: "Exécuter la maîtrise des changements : évaluation d'impact, décision par l'instance, communication de l'état, mise en œuvre si approuvé, mise à jour de la documentation. Intégrer d'abord, refuser par principe ou laisser un développeur décider la contourne.",
          en: 'Executing change control: impact assessment, decision by the body, status communication, implementation if approved, documentation update. Integrating first, refusing on principle or letting a developer decide bypasses it.',
        },
      },
    ],
  },
  {
    id: 'cs11',
    domain: 'business',
    scenario: {
      fr: "Une équipe hybride prépare le lancement d'une borne de recharge connectée. Le registre des risques contient 22 risques, rarement revus. Cette semaine :\n• le risque « retard du fournisseur de modules de paiement » (probabilité moyenne) se réalise : la livraison est repoussée de cinq semaines ;\n• l'environnement de test est indisponible depuis trois jours, bloquant l'équipe logicielle ;\n• le comité de pilotage découvre ces éléments dans un rapport et reproche de ne pas avoir été prévenu plus tôt.\n\nLe plan de management ne définit aucun seuil d'escalade ; l'équipe ne sait pas quand alerter.",
      en: 'A hybrid team is preparing the launch of a connected charging station. The risk register holds 22 risks, rarely reviewed. This week:\n• the risk “delay from the payment-module supplier” (medium probability) occurs: delivery is pushed back five weeks;\n• the test environment has been unavailable for three days, blocking the software team;\n• the steering committee discovers these items in a report and complains of not having been warned earlier.\n\nThe management plan defines no escalation threshold; the team does not know when to alert.',
    },
    questions: [
      {
        id: 'cs11a',
        difficulty: 'hard',
        ecoTask: 'business-04',
        question: {
          fr: "Le risque de retard du fournisseur de modules s'est réalisé. Que doit faire le chef de projet ?",
          en: 'The supplier-delay risk has occurred. What should the project manager do?',
        },
        options: [
          { fr: "Laisser le risque ouvert au registre et suivre sa probabilité", en: 'Leave the risk open in the register and track its probability' },
          { fr: "Le requalifier en point à traiter, évaluer l'impact et appliquer la réponse prévue", en: "Requalify it as an issue, assess impact and apply the planned response" },
          { fr: "Le supprimer du registre pour ne pas le compter deux fois", en: 'Delete it from the register so it is not counted twice' },
          { fr: "Attendre la prochaine revue des risques du comité pour en parler avec l'ensemble des parties prenantes", en: "Wait for the committee’s next risk review to discuss it with all stakeholders" },
        ],
        correct: 1,
        explanation: {
          fr: "Quand un risque se réalise, il devient un point à traiter : on le requalifie, on évalue l'impact, on applique la réponse prévue et on collabore pour le résoudre. Le laisser ouvert, le supprimer ou attendre fausse le suivi.",
          en: 'When a risk occurs it becomes an issue: requalify it, assess impact, apply the planned response and work together to resolve it. Leaving it open, deleting it or waiting distorts tracking.',
        },
      },
      {
        id: 'cs11b',
        difficulty: 'medium',
        ecoTask: 'business-04',
        question: {
          fr: "L'environnement de test est indisponible depuis trois jours et bloque l'équipe logicielle. Quelle est la meilleure action ?",
          en: 'The test environment has been unavailable for three days, blocking the software team. What is the best action?',
        },
        options: [
          { fr: "Attendre que l'équipe d'infrastructure règle le problème", en: 'Wait for the infrastructure team to fix it' },
          { fr: "Évaluer l'impact, rendre le blocage visible, collaborer et escalader si besoin", en: "Assess the impact, make the blocker visible, collaborate and escalate if needed" },
          { fr: "Contourner la procédure de l'organisation et tester directement en production pour avancer", en: "Bypass the organization’s procedure and test directly in production to move forward" },
          { fr: "Suspendre le projet jusqu'au retour de l'environnement", en: 'Suspend the project until the environment returns' },
        ],
        correct: 1,
        explanation: {
          fr: "Un obstacle se traite : évaluer l'impact, le rendre visible, collaborer et escalader si besoin. Attendre, contourner les règles ou suspendre le projet ne le lève pas.",
          en: 'An impediment is dealt with: assess impact, make it visible, collaborate and escalate if needed. Waiting, bypassing rules or suspending the project does not remove it.',
        },
      },
      {
        id: 'cs11c',
        difficulty: 'hard',
        ecoTask: 'business-01',
        question: {
          fr: "Le comité reproche de ne pas avoir été prévenu plus tôt et le plan ne définit aucun seuil d'escalade. Que doit faire le chef de projet ?",
          en: 'The committee complains of not being warned earlier and the plan defines no escalation threshold. What should the project manager do?',
        },
        options: [
          { fr: "Alerter le comité à chaque écart, même minime, pour ne jamais lui cacher la moindre information", en: "Alert the committee on every variance, however small, so as never to hide any information from it" },
          { fr: "Ne remonter les problèmes à la gouvernance qu'une fois qu'ils ont été entièrement résolus par l'équipe", en: "Escalate problems to governance only once they have been fully resolved by the team" },
          { fr: "Convenir avec la gouvernance de voies d'escalade et de seuils, puis les communiquer", en: "Agree escalation paths and thresholds with governance, then communicate them" },
          { fr: "Laisser chaque membre de l'équipe décider de ce qui mérite une alerte", en: 'Let each team member decide what deserves an alert' },
        ],
        correct: 2,
        explanation: {
          fr: "Déterminer les voies d'escalade et les seuils de gouvernance évite d'alerter trop ou trop tard. Tout remonter, attendre la résolution ou laisser chacun juger est inefficace.",
          en: 'Determining escalation paths and governance thresholds avoids alerting too much or too late. Escalating everything, waiting for resolution or letting each judge is ineffective.',
        },
      },
    ],
  },
  {
    id: 'cs12',
    domain: 'business',
    scenario: {
      fr: "Deux entreprises logistiques fusionnent. Le projet de plateforme commune, mené en mode agile, doit intégrer deux cultures : l'une très hiérarchique et prédictive, l'autre autonome et itérative. Les managers intermédiaires de la première craignent de perdre leur rôle ; plusieurs freinent. Le nouvel outil de suivi imposé par la direction ralentit l'équipe, et la nouvelle équipe de gouvernance exige des approbations qui n'existaient pas.\n\nLes rétrospectives font ressortir les mêmes problèmes chaque fois (réunions longues, décisions tardives), sans action concrète. Une leçon apprise d'un projet précédent suggère pourtant des pistes, mais elle est restée dans un dossier d'équipe.",
      en: 'Two logistics companies merge. The joint platform project, run in agile mode, must integrate two cultures: one very hierarchical and predictive, the other autonomous and iterative. The first’s middle managers fear losing their role; several hold back. The new tracking tool imposed by management slows the team, and the new governance team demands approvals that did not exist before.\n\nRetrospectives bring out the same problems every time (long meetings, late decisions), with no concrete action. A lesson learned from a previous project nevertheless suggests ways forward, but it stayed in a team folder.',
    },
    questions: [
      {
        id: 'cs12a',
        difficulty: 'hard',
        ecoTask: 'business-07',
        question: {
          fr: "Les managers intermédiaires freinent. Quelle première démarche le chef de projet doit-il mener ?",
          en: 'Middle managers are holding back. What first step should the project manager take?',
        },
        options: [
          { fr: "Imposer l'agilité par une note de la direction envoyée à tous les managers intermédiaires des deux entreprises", en: "Impose agility through a management memo sent to all middle managers of both companies" },
          { fr: "Évaluer la culture et l'impact sur les rôles, puis agir avec les managers", en: "Assess culture and impact on roles, then act with the managers" },
          { fr: "Ignorer les managers et ne travailler qu'avec les équipes", en: 'Ignore the managers and work only with the teams' },
          { fr: "Reporter la transformation de deux ans pour laisser le temps à la nouvelle organisation de s'installer", en: "Postpone the transformation by two years to give the new organization time to settle" },
        ],
        correct: 1,
        explanation: {
          fr: "Soutenir le changement organisationnel commence par évaluer la culture et l'impact sur les rôles, puis déterminer les actions avec ceux qui sont concernés. Imposer, ignorer ou reporter ne règle pas la résistance.",
          en: 'Supporting organizational change starts by assessing culture and impact on roles, then determining actions with those concerned. Imposing, ignoring or postponing does not resolve resistance.',
        },
      },
      {
        id: 'cs12b',
        difficulty: 'medium',
        ecoTask: 'business-06',
        question: {
          fr: "Les rétrospectives reproduisent les mêmes constats sans action. Quelle pratique d'amélioration continue manque ?",
          en: 'Retrospectives repeat the same findings with no action. Which continuous-improvement practice is missing?',
        },
        options: [
          { fr: "Organiser davantage de rétrospectives", en: 'Hold more retrospectives' },
          { fr: "Transformer chaque constat en action suivie : responsable, échéance, vérification", en: "Turn each finding into a tracked action: owner, deadline, verification" },
          { fr: "Changer le facilitateur à chaque sprint", en: 'Change the facilitator every sprint' },
          { fr: "Consigner les constats dans un compte rendu archivé dans le dossier partagé de l'équipe projet", en: "Record the findings in a report archived in the project team’s shared folder" },
        ],
        correct: 1,
        explanation: {
          fr: "L'amélioration continue exige de transformer les constats en actions suivies, avec responsable, échéance et vérification de l'effet. Plus de réunions, changer d'animateur ou archiver ne change rien.",
          en: 'Continuous improvement requires turning findings into tracked actions, with owner, deadline and effect verification. More meetings, changing facilitators or archiving changes nothing.',
        },
      },
      {
        id: 'cs12c',
        difficulty: 'medium',
        ecoTask: 'business-06',
        question: {
          fr: "Une leçon apprise utile est restée dans un dossier d'équipe. Quelle action permet de la réutiliser ?",
          en: 'A useful lesson learned stayed in a team folder. Which action makes it reusable?',
        },
        options: [
          { fr: "L'envoyer par courriel une seule fois aux nouveaux managers avec les liens vers les documents", en: "Email it once to the new managers with links to the documents" },
          { fr: "Mettre à jour les actifs de processus de l'organisation, accessibles et classés", en: "Update the organization’s process assets, accessible and categorized" },
          { fr: "La garder dans l'équipe : elle est propre à son contexte", en: 'Keep it in the team: it is specific to its context' },
          { fr: "La remplacer par un rapport final de gestion", en: 'Replace it with a final management report' },
        ],
        correct: 1,
        explanation: {
          fr: "Utiliser les retours d'expérience et mettre à jour les actifs de processus de l'organisation les rend réutilisables. Un envoi unique, la rétention ou un rapport final ne le font pas.",
          en: 'Using lessons learned and updating organizational process assets makes them reusable. A one-off email, retention or a final report does not.',
        },
      },
    ],
  },
]

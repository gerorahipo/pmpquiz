import type { Question } from '../types'

/**
 * Agile and hybrid scenario batch. The July 2026 ECO states that about 60 %
 * of the exam items use adaptive/agile or hybrid approaches (the other ~40 %
 * predictive), across all three domains. An audit showed the bank had as many
 * explicitly predictive items as explicitly agile ones, so this batch adds 60
 * scenarios — spread over the 26 tasks roughly in the 33/41/26 domain
 * proportions — set in Scrum, Kanban, scaled and hybrid environments, with a
 * few "select TWO" items (multi-response, a format the exam uses).
 * Contexts and wording are original; answer lengths are balanced on purpose.
 */
export const AGILE_HYBRID_QUESTIONS: Question[] = [
  // ───────────────────────────── HUMAIN ─────────────────────────────
  {
    id: 'xa01',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-01',
    question: {
      fr: "Au lancement d'un produit, le product owner décrit l'objectif ainsi : « construire la meilleure plateforme du marché ». Chaque développeur l'interprète différemment et les premières stories divergent. Que doit faire le Scrum Master ?",
      en: 'At product kickoff, the product owner describes the goal as “building the best platform on the market”. Each developer interprets it differently and the first stories diverge. What should the Scrum Master do?',
    },
    options: [
      { fr: "Laisser les premiers sprints révéler la bonne interprétation", en: 'Let the first sprints reveal the right interpretation' },
      { fr: "Réunir l'équipe et le PO pour formuler un objectif produit mesurable", en: "Bring the team and PO together to formulate a measurable product goal" },
      { fr: "Demander au PO de rédiger une description de vingt pages qui lèverait toute ambiguïté sur l'objectif", en: "Ask the PO to write a twenty-page description that would remove all ambiguity about the goal" },
      { fr: "Choisir lui-même l'interprétation qui lui paraît la plus raisonnable et la communiquer à toute l'équipe produit", en: "Pick the interpretation that seems most reasonable to him and communicate it to the whole product team" },
    ],
    correct: 1,
    explanation: {
      fr: "Une vision partagée se construit ensemble : objectif produit formulé en termes concrets et compris par tous. Attendre, tout documenter ou trancher seul ne crée pas la compréhension commune.",
      en: 'A shared vision is built together: a product goal worded concretely and understood by all. Waiting, documenting everything or deciding alone does not create common understanding.',
    },
  },
  {
    id: 'xa02',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-01',
    question: {
      fr: "Dans un programme hybride, l'équipe matérielle suit un plan par phases et l'équipe logicielle des itérations. Les deux décrivent « la mise en service » de façon incompatible. Quelle est la meilleure action pour restaurer une compréhension commune de la vision ?",
      en: 'In a hybrid program, the hardware team follows a phased plan and the software team iterations. Both describe “go-live” in incompatible ways. What is the best action to restore a common understanding of the vision?',
    },
    options: [
      { fr: "Aligner les deux équipes sur une même définition de la réussite et de la mise en service, en atelier commun", en: "Align both teams on one definition of success and go-live, in a joint workshop" },
      { fr: "Demander à l'équipe logicielle d'adopter le plan par phases pour simplifier", en: 'Ask the software team to adopt the phased plan to simplify' },
      { fr: "Laisser chaque équipe garder son vocabulaire tant que les livrables sont livrés", en: 'Let each team keep its vocabulary as long as deliverables are delivered' },
      { fr: "Publier un glossaire rédigé par le PMO et exiger son usage dans tous les documents du programme", en: "Publish a PMO-written glossary and require its use in all program documents" },
    ],
    correct: 0,
    explanation: {
      fr: "La cause racine est une vision comprise différemment : on la reconstruit ensemble. Imposer une méthode ou un glossaire sans dialogue ne crée pas d'adhésion.",
      en: 'The root cause is a vision understood differently: rebuild it together. Imposing a method or glossary without dialogue does not create buy-in.',
    },
  },
  {
    id: 'xa03',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "En rétrospective, deux développeurs s'accusent mutuellement de casser le build. Le ton monte et le reste de l'équipe se tait. Que doit faire le Scrum Master ?",
      en: 'In the retrospective, two developers blame each other for breaking the build. The tone rises and the rest of the team goes quiet. What should the Scrum Master do?',
    },
    options: [
      { fr: "Rappeler les règles de base, recentrer sur les faits et traiter le différend à part", en: "Restate the ground rules, refocus on facts and handle the dispute separately" },
      { fr: "Laisser le conflit s'exprimer librement : un conflit ouvert vaut mieux que le silence de l'équipe", en: "Let the conflict play out freely: open conflict beats the team’s silence" },
      { fr: "Désigner un fautif pour clore rapidement le sujet et permettre à l'équipe de passer aux points suivants de l'ordre du jour", en: "Name a culprit to close the topic quickly and let the team move on to the next agenda items" },
      { fr: "Annuler la rétrospective et la reporter au sprint suivant", en: 'Cancel the retrospective and postpone it to the next sprint' },
    ],
    correct: 0,
    explanation: {
      fr: "Le facilitateur protège l'espace de la rétrospective : règles de base, focus sur les faits et le processus, traitement du différend interpersonnel à part. Laisser dégénérer, désigner un fautif ou annuler ne règle rien.",
      en: 'The facilitator protects the retrospective space: ground rules, focus on facts and process, interpersonal dispute handled separately. Letting it escalate, naming a culprit or cancelling solves nothing.',
    },
  },
  {
    id: 'xa04',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Sélectionnez les DEUX actions les plus appropriées pour prévenir les conflits récurrents sur les priorités entre deux équipes Scrum qui partagent un composant.",
      en: 'Select the TWO most appropriate actions to prevent recurring priority conflicts between two Scrum teams sharing a component.',
    },
    options: [
      { fr: "Tenir une synchronisation régulière des backlogs et des dépendances entre les deux PO", en: 'Hold a regular synchronization of backlogs and dependencies between the two POs' },
      { fr: "Interdire à chaque équipe de modifier le composant partagé", en: 'Forbid each team from modifying the shared component' },
      { fr: "Convenir ensemble de règles de base explicites sur l'ordre d'intervention et la propriété du composant", en: 'Agree together on explicit ground rules on order of intervention and ownership of the component' },
      { fr: "Laisser l'équipe la plus ancienne décider seule des priorités", en: 'Let the longer-standing team decide priorities alone' },
      { fr: "Attendre qu'un blocage survienne pour agir", en: 'Wait for a blockage to occur before acting' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "La prévention passe par une synchronisation régulière des priorités et par des règles de base partagées sur la propriété et l'ordre d'intervention. Interdire, imposer l'ancienneté ou attendre ne traitent pas la source.",
      en: 'Prevention comes from regular priority synchronization and shared ground rules on ownership and order of intervention. Forbidding, imposing seniority or waiting does not address the source.',
    },
  },
  {
    id: 'xa05',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-03',
    question: {
      fr: "Une équipe Scrum attend que le chef de projet attribue chaque tâche et valide chaque détail technique. Le sprint avance lentement. Quel est le meilleur comportement de leadership ?",
      en: 'A Scrum team waits for the project manager to assign every task and approve every technical detail. The sprint moves slowly. What is the best leadership behavior?',
    },
    options: [
      { fr: "Continuer à attribuer les tâches pour garantir la qualité", en: 'Keep assigning tasks to guarantee quality' },
      { fr: "Retirer brutalement tout soutien pour forcer l'équipe à s'organiser seule", en: 'Abruptly withdraw all support to force the team to organize itself' },
      { fr: "Clarifier les limites de décision, coacher l'équipe et lui donner l'objectif plutôt que les tâches", en: "Clarify decision boundaries, coach the team and give it the goal rather than the tasks" },
      { fr: "Nommer un chef d'équipe technique qui attribuera les tâches et validera chaque détail à sa place", en: "Appoint a technical lead who will assign tasks and approve every detail in their place" },
    ],
    correct: 2,
    explanation: {
      fr: "Donner de l'autonomie, c'est cadrer les décisions, coacher et confier l'objectif plutôt que les tâches. Garder le contrôle, retirer tout soutien ou déplacer le contrôle vers un autre chef ne développe pas l'auto-organisation.",
      en: 'Empowering means framing decisions, coaching and entrusting the goal rather than tasks. Keeping control, withdrawing all support or shifting control to another lead does not build self-organization.',
    },
  },
  {
    id: 'xa06',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-03',
    question: {
      fr: "L'équipe est composée de profils très variés : deux seniors très à l'aise à l'oral, trois juniors discrets, une personne neurodivergente qui préfère écrire. En raffinement, seuls les seniors s'expriment. Que doit faire le chef de projet ?",
      en: 'The team has very varied profiles: two very vocal seniors, three quiet juniors, and a neurodivergent member who prefers writing. In refinement, only the seniors speak. What should the project manager do?',
    },
    options: [
      { fr: "Demander aux seniors de parler moins sans changer le format des séances de raffinement habituelles", en: "Ask the seniors to speak less without changing the format of the usual refinement sessions" },
      { fr: "Varier les formats : écrit en amont, tours de parole, votes simultanés", en: "Vary the formats: written input beforehand, round-robin, simultaneous votes" },
      { fr: "Réserver le raffinement aux seniors, plus efficaces", en: 'Reserve refinement to the seniors, who are more efficient' },
      { fr: "Garder le format actuel : chacun doit s'adapter au groupe et prendre sa place dans la discussion", en: "Keep the current format: everyone must adapt to the group and take their place in the discussion" },
    ],
    correct: 1,
    explanation: {
      fr: "Soutenir la diversité des expériences et des perspectives passe par des formats d'échange variés qui donnent à chacun un canal. Réduire les seniors au silence, les privilégier ou exiger l'adaptation du groupe n'y parvient pas.",
      en: 'Supporting diverse experiences and perspectives means varied exchange formats that give everyone a channel. Silencing seniors, favoring them or demanding that everyone adapt does not achieve it.',
    },
  },
  {
    id: 'xa07',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-03',
    question: {
      fr: "Les membres d'une équipe agile hésitent à signaler un retard à la direction, de peur d'être blâmés. Quelle responsabilité du chef de projet répond le mieux à ce problème ?",
      en: 'Members of an agile team hesitate to report a delay to management, fearing blame. Which project manager responsibility best addresses this problem?',
    },
    options: [
      { fr: "Porter la voix de l'équipe, avec le contexte, et protéger un espace sans crainte de blâme", en: "Carry the team’s voice, with context, and protect a space free of fear of blame" },
      { fr: "Transmettre tous les retards à la direction sans les contextualiser ni les analyser d'abord", en: "Pass every delay on to management without contextualizing or analyzing it first" },
      { fr: "Demander à l'équipe de ne pas signaler les retards mineurs", en: 'Ask the team not to report minor delays' },
      { fr: "Rédiger un rapport positif qui minimise les écarts", en: 'Write a positive report that downplays variances' },
    ],
    correct: 0,
    explanation: {
      fr: "Représenter la voix de l'équipe, c'est la protéger et porter ses messages avec leur contexte, dans un climat de sécurité psychologique. Tout transmettre sans filtre, cacher ou minimiser dégrade la confiance.",
      en: 'Representing the team’s voice means protecting it and carrying its messages with context, in a psychologically safe climate. Passing everything unfiltered, hiding or downplaying erodes trust.',
    },
  },
  {
    id: 'xa08',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-04',
    question: {
      fr: "Dans un projet hybride, un responsable de la conformité, très influent, n'est jamais venu aux revues d'itération. Le chef de projet apprend qu'il compte bloquer le lancement en raison d'exigences qu'il n'a jamais vues. Quelle erreur a été commise ?",
      en: 'In a hybrid project, a highly influential compliance manager has never attended iteration reviews. The project manager learns they intend to block launch over requirements they have never seen. Which mistake was made?',
    },
    options: [
      { fr: "Ne pas l'avoir identifié, analysé puis engagé comme partie prenante clé", en: "Not having identified, analyzed and then engaged them as a key stakeholder" },
      { fr: "Ne pas avoir limité le nombre de personnes invitées aux revues", en: 'Not having limited the number of people invited to reviews' },
      { fr: "Avoir présenté trop de détails techniques en revue d'itération", en: 'Having shown too many technical details in the iteration review' },
      { fr: "Ne pas avoir augmenté la fréquence des rapports d'avancement envoyés à la direction générale", en: "Not having increased the frequency of progress reports sent to general management" },
    ],
    correct: 0,
    explanation: {
      fr: "Une partie prenante influente non identifiée puis non engagée fait surgir des exigences tardives. L'identification, l'analyse et un plan d'engagement adapté auraient évité la surprise.",
      en: 'An influential stakeholder neither identified nor engaged brings late requirements. Identification, analysis and a tailored engagement plan would have avoided the surprise.',
    },
  },
  {
    id: 'xa09',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-04',
    question: {
      fr: "Les utilisateurs finaux assistent aux revues de sprint mais restent passifs ; leurs retours arrivent après la mise en production. Quelle action renforce le mieux leur implication ?",
      en: 'End users attend sprint reviews but stay passive; their feedback arrives after release. Which action best strengthens their engagement?',
    },
    options: [
      { fr: "Raccourcir les revues pour limiter leur perte de temps", en: 'Shorten the reviews to limit their lost time' },
      { fr: "Remplacer les revues par un rapport écrit envoyé à la fin de la release à tous les utilisateurs", en: "Replace reviews with a written report sent to all users at the end of the release" },
      { fr: "Les associer plus tôt (essais, démonstrations) et montrer comment leurs retours influencent le backlog", en: "Involve them earlier (trials, demos) and show how their feedback shapes the backlog" },
      { fr: "Faire valider les incréments par le sponsor à leur place", en: 'Have the sponsor approve increments in their place' },
    ],
    correct: 2,
    explanation: {
      fr: "L'implication se construit en rendant la participation active et visiblement utile. Raccourcir, remplacer par un rapport ou valider à leur place la réduit encore.",
      en: 'Engagement is built by making participation active and visibly useful. Shortening, replacing with a report or approving on their behalf reduces it further.',
    },
  },
  {
    id: 'xa10',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-05',
    question: {
      fr: "Le directeur commercial exige la livraison d'une fonctionnalité pour un salon dans six semaines. Le responsable sécurité exige la fin d'un chantier de durcissement qui mobilise les mêmes développeurs. Les deux sont influents et le product owner ne parvient pas à arbitrer. Que doit faire le chef de projet ?",
      en: 'The sales director demands a feature for a trade show in six weeks. The security manager demands completion of a hardening effort that uses the same developers. Both are influential and the product owner cannot arbitrate. What should the project manager do?',
    },
    options: [
      { fr: "Donner la priorité au commercial : le salon est une échéance externe qui engage l'image de l'entreprise", en: "Prioritize sales: the trade show is an external deadline that commits the company’s image" },
      { fr: "Donner la priorité à la sécurité : le risque l'emporte toujours sur les opportunités commerciales", en: "Prioritize security: risk always outweighs commercial opportunities" },
      { fr: "Faciliter une discussion commune avec options chiffrées pour aligner la décision", en: "Facilitate a joint discussion with costed options to align the decision" },
      { fr: "Demander à l'équipe de tout livrer en dépassant sa capacité", en: 'Ask the team to deliver everything beyond its capacity' },
    ],
    correct: 2,
    explanation: {
      fr: "Aligner des attentes divergentes passe par une discussion facilitée avec des options chiffrées et la valeur comme référence. Donner raison d'office à l'un ou surcharger l'équipe ne crée pas l'alignement.",
      en: 'Aligning diverging expectations goes through a facilitated discussion with costed options and value as the reference. Siding automatically with one or overloading the team does not create alignment.',
    },
  },
  {
    id: 'xa11',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-05',
    question: {
      fr: "Un product owner nouvellement nommé, issu du métier, a du mal à prioriser un backlog technique et à dialoguer avec l'équipe. Quelle action exploite le mieux le mentorat ?",
      en: 'A newly appointed product owner from the business side struggles to prioritize a technical backlog and talk with the team. Which action best uses mentoring?',
    },
    options: [
      { fr: "Lui confier un mentor, un PO expérimenté, qui l'accompagne sur la priorisation et le dialogue avec l'équipe", en: "Pair them with a mentor, an experienced PO, who coaches them on prioritization and on dialogue with the team" },
      { fr: "Remplacer immédiatement le PO par un profil technique", en: 'Immediately replace the PO with a technical profile' },
      { fr: "Lui faire lire la documentation de la méthode puis le laisser se débrouiller avec l'équipe", en: "Have them read the method documentation then leave them to fend for themselves with the team" },
      { fr: "Faire prioriser le backlog par l'équipe de développement seule", en: 'Have the development team prioritize the backlog alone' },
    ],
    correct: 0,
    explanation: {
      fr: "Organiser des opportunités de mentorat accélère la montée en compétence. Remplacer, abandonner à la documentation ou déléguer la priorisation à l'équipe déplacent le problème.",
      en: 'Organizing mentoring opportunities accelerates skill growth. Replacing, leaving them with documentation or delegating prioritization to the team moves the problem.',
    },
  },
  {
    id: 'xa12',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-06',
    question: {
      fr: "Les indicateurs d'un projet agile sont bons : vélocité stable, backlog livré. Pourtant, le client interne affirme que « ce n'est pas ce dont nous avons besoin ». Un échange révèle que son processus métier a changé il y a deux mois. Que doit faire le chef de projet ?",
      en: 'An agile project’s indicators are good: stable velocity, backlog delivered. Yet the internal customer says “this is not what we need”. An exchange reveals their business process changed two months ago. What should the project manager do?',
    },
    options: [
      { fr: "Rappeler que le backlog a été validé et que les indicateurs de vélocité et de livraison sont bons", en: "Point out that the backlog was validated and that velocity and delivery indicators are good" },
      { fr: "Réaligner les résultats sur ses nouvelles attentes et suivre sa satisfaction", en: "Realign results with their new expectations and track their satisfaction" },
      { fr: "Lui proposer de revenir à l'ancien processus métier", en: 'Suggest they go back to the old business process' },
      { fr: "Attendre la prochaine rétrospective pour en discuter avec l'ensemble de l'équipe de développement", en: "Wait for the next retrospective to discuss it with the whole development team" },
    ],
    correct: 1,
    explanation: {
      fr: "Gérer les attentes, c'est aligner et maintenir les résultats sur elles quand elles évoluent, et surveiller la satisfaction. Se réfugier derrière des indicateurs ou attendre laisse l'écart grandir.",
      en: 'Managing expectations means aligning and keeping results on them as they evolve, and monitoring satisfaction. Hiding behind indicators or waiting lets the gap grow.',
    },
  },
  {
    id: 'xa13',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-06',
    question: {
      fr: "À chaque revue de sprint, le client déclare être satisfait, mais ses équipes continuent d'utiliser l'ancien outil. Quel élément le chef de projet doit-il surveiller pour juger la satisfaction réelle ?",
      en: 'At each sprint review the customer says they are satisfied, but their teams keep using the old tool. What should the project manager monitor to judge real satisfaction?',
    },
    options: [
      { fr: "Le nombre de réunions tenues avec le client", en: 'The number of meetings held with the customer' },
      { fr: "L'adoption réelle et les retours des utilisateurs, au-delà des déclarations faites en revue de sprint", en: "Real adoption and user feedback, beyond the statements made in the sprint review" },
      { fr: "La vélocité de l'équipe d'une itération à l'autre, comme indicateur principal de satisfaction", en: "The team’s velocity from one iteration to the next, as the main satisfaction indicator" },
      { fr: "Le respect du budget de la release", en: 'Adherence to the release budget' },
    ],
    correct: 1,
    explanation: {
      fr: "Surveiller la satisfaction suppose de regarder l'usage réel et les retours, pas seulement les déclarations. Réunions, vélocité ou budget ne mesurent pas l'adoption.",
      en: 'Monitoring satisfaction means looking at real usage and feedback, not just statements. Meetings, velocity or budget do not measure adoption.',
    },
  },
  {
    id: 'xa14',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-07',
    question: {
      fr: "Une équipe Scrum perd son seul expert d'un système hérité dans six semaines. Quelle pratique réduit le mieux le risque de perte de connaissance ?",
      en: 'A Scrum team will lose its only legacy-system expert in six weeks. Which practice best reduces the risk of knowledge loss?',
    },
    options: [
      { fr: "Demander à l'expert un document exhaustif pendant sa dernière semaine de présence dans l'équipe", en: "Ask the expert for an exhaustive document during their last week in the team" },
      { fr: "Intégrer binômage et sessions de partage aux sprints, avec un relais désigné", en: "Build pairing and sharing sessions into sprints, with a designated relay" },
      { fr: "Isoler le système hérité hors du périmètre de l'équipe pour ne plus dépendre d'une seule personne", en: "Isolate the legacy system outside the team’s scope to stop depending on a single person" },
      { fr: "Recruter un nouvel expert externe en urgence sans passation", en: 'Urgently hire a new external expert with no handover' },
    ],
    correct: 1,
    explanation: {
      fr: "Le binômage et le partage récurrent, intégrés au rythme des sprints, transmettent la connaissance tacite avant le départ. Un document tardif, l'isolement ou le recrutement sans passation ne la transmettent pas.",
      en: 'Pairing and recurring sharing built into the sprint rhythm pass on tacit knowledge before departure. A late document, isolation or hiring without handover does not.',
    },
  },
  {
    id: 'xa15',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-07',
    question: {
      fr: "Sélectionnez les DEUX pratiques les mieux adaptées pour créer un environnement favorable au transfert de connaissances dans plusieurs équipes agiles réparties sur trois sites.",
      en: 'Select the TWO practices best suited to creating an environment conducive to knowledge transfer across several agile teams spread over three sites.',
    },
    options: [
      { fr: "Des communautés de pratique inter-équipes avec des démonstrations régulières", en: 'Cross-team communities of practice with regular demos' },
      { fr: "Un contrôle d'accès strict aux référentiels pour éviter les erreurs", en: 'Strict access control on repositories to avoid errors' },
      { fr: "Des rotations temporaires de membres entre équipes et des revues de code ouvertes", en: 'Temporary rotations of members between teams and open code reviews' },
      { fr: "Une récompense réservée aux meilleures performances individuelles", en: 'A reward reserved for the best individual performances' },
      { fr: "Un rapport mensuel écrit par le chef de projet pour toute l'organisation", en: 'A monthly report written by the project manager for the whole organization' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "Communautés de pratique, démonstrations, rotations et revues ouvertes favorisent le partage entre équipes. Verrouiller l'accès, récompenser l'individuel ou centraliser dans un rapport freine la circulation.",
      en: 'Communities of practice, demos, rotations and open reviews foster sharing across teams. Locking access, rewarding the individual or centralizing in a report slows circulation.',
    },
  },
  {
    id: 'xa16',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Le directeur financier ne comprend pas les rapports d'un projet agile qui parlent de points d'effort et de burndown. Il réclame des indicateurs de coût et de délai. Que doit faire le chef de projet ?",
      en: 'The finance director does not understand an agile project’s reports about story points and burndown. They demand cost and schedule indicators. What should the project manager do?',
    },
    options: [
      { fr: "Lui expliquer que l'agilité ne se mesure pas en coût et en délai", en: 'Explain that agility is not measured in cost and schedule' },
      { fr: "Comprendre ses exigences de rapport et les traduire en indicateurs de coût, de délai et de valeur livrée", en: "Understand its reporting requirements and translate them into cost, schedule and delivered-value indicators" },
      { fr: "Produire en parallèle un rapport prédictif complet, saisi à la main chaque fin de mois", en: "Produce in parallel a complete predictive report, entered by hand each month end" },
      { fr: "Lui transmettre directement le tableau de bord de l'équipe tel quel", en: 'Send them the team’s dashboard as is' },
    ],
    correct: 1,
    explanation: {
      fr: "On comprend les exigences du destinataire puis on traduit les données de l'équipe dans un format adapté. Refuser la demande, doubler le travail ou transmettre brut ne répondent pas au besoin.",
      en: 'Understand the recipient’s requirements then translate the team’s data into a suitable format. Refusing the request, doubling the work or passing it raw does not meet the need.',
    },
  },
  {
    id: 'xa17',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-08',
    question: {
      fr: "Les membres d'une équipe distribuée découvrent par hasard des décisions qui les concernent, prises dans des conversations privées. Quelle pratique favorise le mieux transparence et collaboration ?",
      en: 'Members of a distributed team discover by chance decisions affecting them, made in private conversations. Which practice best fosters transparency and collaboration?',
    },
    options: [
      { fr: "Tracer les décisions et leurs raisons dans un espace commun consultable", en: "Trace decisions and their rationale in a shared, searchable space" },
      { fr: "Interdire toute conversation en tête-à-tête entre les membres de l'équipe pour forcer des échanges ouverts", en: "Forbid any one-to-one conversation between team members to force open exchanges" },
      { fr: "Envoyer un résumé aux seuls responsables d'équipe, qui le relaieront ensuite à leurs membres", en: "Send a summary to team leads only, who will then relay it to their members" },
      { fr: "Tenir une réunion hebdomadaire de 2 heures pour tout rappeler", en: 'Hold a two-hour weekly meeting to recap everything' },
    ],
    correct: 0,
    explanation: {
      fr: "La transparence se construit en rendant les décisions et leurs raisons visibles dans des canaux ouverts. Interdire les échanges, restreindre la diffusion ou multiplier les réunions ne résout pas l'asymétrie d'information.",
      en: 'Transparency is built by making decisions and their rationale visible in open channels. Banning exchanges, restricting distribution or multiplying meetings does not fix information asymmetry.',
    },
  },
  {
    id: 'xa18',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-08',
    question: {
      fr: "Une équipe agile reçoit des retours contradictoires de trois parties prenantes sur une même démonstration et ne sait plus quoi retenir. Quelle pratique de communication aide le plus à fermer la boucle de retour d'information ?",
      en: 'An agile team gets contradictory feedback from three stakeholders on the same demo and no longer knows what to retain. Which communication practice helps most to close the feedback loop?',
    },
    options: [
      { fr: "Retenir uniquement les retours du plus haut placé", en: 'Retain only the feedback from the most senior person' },
      { fr: "Prioriser les retours avec le PO puis répondre à chaque partie prenante", en: "Prioritize the feedback with the PO then answer each stakeholder" },
      { fr: "Ignorer les retours contradictoires, par prudence", en: 'Ignore contradictory feedback, out of caution' },
      { fr: "Demander aux parties prenantes de se mettre d'accord entre elles avant de revenir voir l'équipe", en: "Ask stakeholders to agree among themselves before coming back to the team" },
    ],
    correct: 1,
    explanation: {
      fr: "Une boucle de retour se ferme quand chaque retour est traité, priorisé et suivi d'une réponse motivée. Ne retenir que le plus haut placé, ignorer ou renvoyer les parties prenantes l'interrompt.",
      en: 'A feedback loop closes when each item is handled, prioritized and answered with a reason. Keeping only the most senior’s, ignoring or sending stakeholders away interrupts it.',
    },
  },

  // ───────────────────────────── PROCESSUS ─────────────────────────────
  {
    id: 'xa19',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "Un projet de refonte d'un système de paie présente des exigences réglementaires stables mais une interface utilisateur encore floue. Quelle approche le chef de projet doit-il recommander ?",
      en: 'A payroll-system overhaul has stable regulatory requirements but a still-fuzzy user interface. Which approach should the project manager recommend?',
    },
    options: [
      { fr: "Une approche hybride : prédictif pour le cœur réglementaire, itératif pour l'interface", en: "A hybrid approach: predictive for the regulatory core, iterative for the interface" },
      { fr: "Une approche entièrement prédictive, avec toutes les exigences figées dès le démarrage du projet", en: "A fully predictive approach, with all requirements frozen from the start of the project" },
      { fr: "Une approche entièrement agile, y compris pour le cœur réglementaire dont les exigences sont pourtant stables", en: "A fully agile approach, including for the regulatory core whose requirements are nevertheless stable" },
      { fr: "Aucune méthode particulière : l'équipe s'adaptera", en: 'No particular method: the team will adapt' },
    ],
    correct: 0,
    explanation: {
      fr: "Des exigences stables se planifient de façon prédictive, une interface floue se découvre par itérations : l'approche hybride épouse la nature du projet.",
      en: 'Stable requirements are planned predictively, a fuzzy interface is discovered through iterations: the hybrid approach fits the nature of the project.',
    },
  },
  {
    id: 'xa20',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-01',
    question: {
      fr: "Une organisation habituée au prédictif lance son premier projet agile. Le sponsor exige un plan détaillé sur 12 mois et des dates fermes pour chaque fonctionnalité. Que doit faire le chef de projet ?",
      en: 'An organization used to predictive launches its first agile project. The sponsor demands a detailed 12-month plan and firm dates for each feature. What should the project manager do?',
    },
    options: [
      { fr: "Refuser toute planification à long terme : elle est contraire à l'agilité", en: 'Refuse any long-term planning: it is contrary to agility' },
      { fr: "Produire le plan détaillé demandé sur douze mois et ne plus jamais le modifier ensuite", en: "Produce the requested detailed twelve-month plan and never change it afterwards" },
      { fr: "Adapter l'approche : feuille de route par objectifs, planification progressive et prévisions en fourchette, expliquées au sponsor", en: "Tailor the approach: outcome-based roadmap, progressive planning and range forecasts, explained to the sponsor" },
      { fr: "Exiger que le sponsor reçoive une formation avant d'avancer", en: 'Require the sponsor to be trained before proceeding' },
    ],
    correct: 2,
    explanation: {
      fr: "Recommander une stratégie d'exécution implique d'adapter l'approche et de l'expliquer : feuille de route, planification progressive, prévisions en fourchette. Refuser, figer ou conditionner à une formation ne répond pas au besoin de visibilité.",
      en: 'Recommending an execution strategy means tailoring the approach and explaining it: roadmap, progressive planning, forecasts in ranges. Refusing, freezing or conditioning on training does not meet the need for visibility.',
    },
  },
  {
    id: 'xa21',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-01',
    question: {
      fr: "Sélectionnez les DEUX caractéristiques d'un projet qui plaident pour une approche adaptative (agile) plutôt que prédictive.",
      en: 'Select the TWO project characteristics that favor an adaptive (agile) approach over a predictive one.',
    },
    options: [
      { fr: "Des exigences susceptibles d'évoluer fortement au fil des retours", en: 'Requirements likely to change a lot as feedback comes in' },
      { fr: "Un périmètre entièrement connu et stable dès le démarrage", en: 'A fully known and stable scope from the start' },
      { fr: "Une valeur que l'on peut livrer par petits incréments utilisables", en: 'Value that can be delivered in small usable increments' },
      { fr: "Des coûts de changement très élevés une fois la conception figée", en: 'Very high cost of change once design is frozen' },
      { fr: "Des contraintes réglementaires imposant une documentation exhaustive avant tout travail", en: 'Regulatory constraints requiring exhaustive documentation before any work' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "L'incertitude sur les exigences et la possibilité de livrer par incréments favorisent l'adaptatif. Un périmètre stable, un coût de changement élevé ou une documentation préalable exhaustive favorisent plutôt le prédictif.",
      en: 'Uncertainty about requirements and the ability to deliver in increments favor adaptive. A stable scope, a high cost of change or exhaustive upfront documentation favor predictive.',
    },
  },
  {
    id: 'xa22',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-01',
    question: {
      fr: "Quatre équipes agiles ont chacune un plan de release cohérent. En les consolidant, le chef de projet constate que trois d'entre elles dépendent d'une même API qu'une cinquième équipe, externe, ne livrera qu'au mois 6. Que doit-il faire ?",
      en: 'Four agile teams each have a coherent release plan. Consolidating them, the project manager finds three depend on the same API that a fifth, external team will deliver only in month 6. What should they do?',
    },
    options: [
      { fr: "Laisser chaque équipe gérer cette dépendance dans son propre plan", en: 'Let each team manage this dependency in its own plan' },
      { fr: "Rendre la dépendance visible, la traiter en risque et coordonner avec l'équipe externe", en: "Make the dependency visible, treat it as a risk and coordinate with the external team" },
      { fr: "Retarder les trois équipes concernées jusqu'à ce que l'équipe externe livre l'API au mois 6", en: "Delay the three teams concerned until the external team delivers the API in month 6" },
      { fr: "Remplacer l'API par un développement interne sans en parler", en: 'Replace the API with in-house development without telling anyone' },
    ],
    correct: 1,
    explanation: {
      fr: "Évaluer les plans consolidés révèle les dépendances que chaque plan masque. On les rend visibles, on les traite comme un risque et on coordonne. Les laisser éparses, bloquer les équipes ou contourner en cachette aggrave la situation.",
      en: 'Evaluating consolidated plans reveals dependencies each plan hides. Make them visible, treat them as risk and coordinate. Leaving them scattered, blocking teams or bypassing quietly worsens things.',
    },
  },
  {
    id: 'xa23',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-02',
    question: {
      fr: "Une grosse épopée « Gestion des commandes » est estimée à 300 points. Le product owner veut la lancer telle quelle au prochain sprint. Que doit faire l'équipe ?",
      en: 'A large “Order management” epic is estimated at 300 points. The product owner wants to start it as is in the next sprint. What should the team do?',
    },
    options: [
      { fr: "La décomposer en stories petites, indépendantes et testables, avec critères d'acceptation, avant de la planifier", en: "Break it into small, independent, testable stories with acceptance criteria before planning it" },
      { fr: "L'accepter telle quelle et laisser le sprint la découper", en: 'Accept it as is and let the sprint break it down' },
      { fr: "La reporter à la fin du projet", en: 'Defer it to the end of the project' },
      { fr: "La confier à une équipe supplémentaire qui la traiterait en bloc pendant plusieurs sprints", en: "Hand it to an additional team that would handle it as a block over several sprints" },
    ],
    correct: 0,
    explanation: {
      fr: "Décomposer le périmètre en éléments petits et testables rend la planification et la livraison possibles. Prendre l'épopée en bloc, la reporter ou la confier à une autre équipe ne règle pas le problème de taille.",
      en: 'Breaking scope into small, testable items makes planning and delivery possible. Taking the epic as a block, deferring it or giving it to another team does not fix the size problem.',
    },
  },
  {
    id: 'xa24',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-02',
    question: {
      fr: "Dans un projet hybride, le cahier des charges contractuel du volet matériel est figé, tandis que le volet logiciel évolue par itérations. Un client demande une nouvelle fonction logicielle qui exigerait une modification matérielle. Que doit faire le chef de projet ?",
      en: 'In a hybrid project, the contractual specification for the hardware is frozen, while the software evolves through iterations. A customer requests a new software function that would require a hardware modification. What should the project manager do?',
    },
    options: [
      { fr: "L'ajouter au backlog logiciel comme les autres demandes, puisque la demande vient d'un client de l'équipe", en: "Add it to the software backlog like the other requests, since the request comes from the team’s customer" },
      { fr: "Évaluer l'impact, puis la traiter par le changement du volet matériel", en: "Assess the impact, then handle it through the hardware strand’s change process" },
      { fr: "Refuser toute demande qui touche au matériel", en: 'Refuse any request touching the hardware' },
      { fr: "Modifier le matériel discrètement pour ne pas retarder le logiciel ni alerter les parties prenantes", en: "Quietly modify the hardware so as not to delay the software or alert stakeholders" },
    ],
    correct: 1,
    explanation: {
      fr: "Un élément qui touche un périmètre figé relève du processus de changement du volet concerné, avec évaluation d'impact et accord des parties prenantes. Le glisser dans le backlog, refuser ou modifier discrètement contourne la gouvernance.",
      en: 'An item touching a frozen scope goes through the concerned strand’s change process, with impact assessment and stakeholder agreement. Slipping it into the backlog, refusing or modifying quietly bypasses governance.',
    },
  },
  {
    id: 'xa25',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-02',
    question: {
      fr: "Quel outil agile aide le mieux à obtenir l'accord des parties prenantes sur le périmètre minimal d'une première version utile ?",
      en: 'Which agile tool best helps obtain stakeholders’ agreement on the minimum scope of a first useful release?',
    },
    options: [
      { fr: "Une cartographie de parcours utilisateur pour définir le produit minimum viable", en: "A user story map to define the minimum viable product" },
      { fr: "Un diagramme de Gantt détaillé sur douze mois, validé par chacune des parties prenantes", en: "A detailed twelve-month Gantt chart, approved by each stakeholder" },
      { fr: "Un registre des risques trié par probabilité", en: 'A risk register sorted by probability' },
      { fr: "Une matrice de responsabilités pour chaque tâche", en: 'A responsibility matrix for each task' },
    ],
    correct: 0,
    explanation: {
      fr: "La cartographie de parcours permet de se mettre d'accord visuellement sur le périmètre minimal viable. Gantt, registre des risques et matrice de responsabilités répondent à d'autres questions.",
      en: 'Story mapping lets stakeholders agree visually on the minimum viable scope. Gantt, risk register and responsibility matrix answer other questions.',
    },
  },
  {
    id: 'xa26',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Le product owner doit classer quatre fonctionnalités. Il dispose de la valeur estimée, du coût de développement et des retours d'utilisateurs de chacune. Quelle approche respecte le mieux une livraison axée sur la valeur ?",
      en: 'The product owner must rank four features. They have the estimated value, development cost and user feedback for each. Which approach best respects value-driven delivery?',
    },
    options: [
      { fr: "Trier par coût croissant pour livrer vite", en: 'Sort by ascending cost to deliver fast' },
      { fr: "Prioriser selon la valeur relative au coût et aux retours, puis réviser", en: "Prioritize by value relative to cost and feedback, then revise" },
      { fr: "Suivre simplement l'ordre dans lequel les demandes ont été reçues par l'équipe produit", en: "Simply follow the order in which requests were received by the product team" },
      { fr: "Laisser le développeur le plus expérimenté décider", en: 'Let the most experienced developer decide' },
    ],
    correct: 1,
    explanation: {
      fr: "Prioriser selon la valeur, en tenant compte du coût et du retour des parties prenantes, avec révisions régulières, est le cœur d'une livraison axée sur la valeur. Coût seul, ordre d'arrivée ou avis d'un seul ne le sont pas.",
      en: 'Prioritizing by value, considering cost and stakeholder feedback, with regular revision, is the core of value-driven delivery. Cost alone, arrival order or one person’s opinion is not.',
    },
  },
  {
    id: 'xa27',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Après trois sprints, l'équipe a livré 80 % des fonctionnalités prévues pour la release, mais les données d'usage d'un pilote montrent que 40 % de celles-ci ne sont presque pas utilisées. Que doit faire le chef de projet ?",
      en: 'After three sprints, the team has delivered 80% of the features planned for the release, but usage data from a pilot shows 40% of them are barely used. What should the project manager do?',
    },
    options: [
      { fr: "Terminer la release telle que planifiée : le périmètre a été approuvé", en: 'Finish the release as planned: scope was approved' },
      { fr: "Réexaminer la valeur avec les parties prenantes, réorienter le backlog et vérifier le suivi des bénéfices", en: "Revisit value with stakeholders, steer the backlog and check benefits tracking" },
      { fr: "Supprimer immédiatement du produit toutes les fonctions peu utilisées sans autre analyse", en: "Immediately remove all little-used functions from the product without further analysis" },
      { fr: "Mesurer la vélocité plus souvent pour compenser", en: 'Measure velocity more often to compensate' },
    ],
    correct: 1,
    explanation: {
      fr: "Examiner la valeur tout au long du projet et réorienter le travail selon les données d'usage est un principe de livraison axée sur la valeur. Terminer aveuglément, retirer sans analyse ou mesurer la vélocité ne le font pas.",
      en: 'Reviewing value throughout the project and redirecting work on usage data is a principle of value-driven delivery. Finishing blindly, removing without analysis or measuring velocity does not.',
    },
  },
  {
    id: 'xa28',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Sélectionnez les DEUX actions qui permettent de livrer de la valeur de façon incrémentale dans un projet de portail client.",
      en: 'Select the TWO actions that make it possible to deliver value incrementally on a customer-portal project.',
    },
    options: [
      { fr: "Livrer en premier un produit minimum viable regroupant les fonctions les plus utiles", en: 'Deliver first a minimum viable product bundling the most useful functions' },
      { fr: "Attendre que toutes les fonctions soient prêtes pour une seule mise en production", en: 'Wait until all functions are ready for a single release' },
      { fr: "Publier des versions régulières et ajuster le backlog selon les retours d'usage", en: 'Publish regular versions and adjust the backlog based on usage feedback' },
      { fr: "Livrer d'abord les fonctions les plus faciles, sans regarder leur utilité", en: 'Deliver the easiest functions first, regardless of usefulness' },
      { fr: "Figer le backlog pour les douze prochains mois", en: 'Freeze the backlog for the next twelve months' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "Un produit minimum viable puis des versions régulières ajustées par les retours livrent la valeur tôt et la réorientent. Tout livrer d'un bloc, choisir la facilité ou figer le backlog retarde et fige la valeur.",
      en: 'A minimum viable product then regular versions adjusted by feedback deliver value early and redirect it. Delivering in one block, choosing ease or freezing the backlog delays and freezes value.',
    },
  },
  {
    id: 'xa29',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-04',
    question: {
      fr: "Une équipe Kanban gère des demandes de support et des petites évolutions. Les testeurs sont surchargés : la colonne « En test » déborde alors que les développeurs sont disponibles. Quelle action optimise le mieux l'usage des ressources ?",
      en: 'A Kanban team handles support requests and small enhancements. Testers are overloaded: the “In test” column overflows while developers are available. Which action best optimizes resource use?',
    },
    options: [
      { fr: "Demander aux développeurs d'accepter davantage de nouvelles demandes pour rester pleinement occupés", en: "Ask developers to take on more new requests to stay fully busy" },
      { fr: "Fixer une limite de travail en cours et faire aider sur les tests", en: "Set a WIP limit and have developers help with testing" },
      { fr: "Recruter immédiatement deux testeurs supplémentaires pour absorber la charge de la colonne", en: "Immediately hire two additional testers to absorb the column’s load" },
      { fr: "Augmenter les délais promis aux clients pour absorber l'accumulation", en: 'Increase the lead times promised to customers to absorb the build-up' },
    ],
    correct: 1,
    explanation: {
      fr: "Une limite de travail en cours et l'entraide sur le goulot (les tests) équilibrent la charge entre ressources. Accumuler davantage de demandes, recruter d'office ou rallonger les délais ne traite pas le goulot.",
      en: 'A WIP limit and swarming on the bottleneck (testing) balance load across resources. Accumulating more requests, hiring outright or lengthening lead times does not address the bottleneck.',
    },
  },
  {
    id: 'xa30',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-04',
    question: {
      fr: "Une équipe Scrum de huit personnes prévoit son sprint de deux semaines. Trois membres partent en formation deux jours chacun et un jour férié tombe au milieu. Comment planifier correctement l'engagement ?",
      en: 'An eight-person Scrum team plans its two-week sprint. Three members will be away for training two days each and a public holiday falls in the middle. How should the commitment be planned correctly?',
    },
    options: [
      { fr: "S'engager sur la même quantité de travail que d'habitude", en: 'Commit to the same amount of work as usual' },
      { fr: "Calculer la capacité réelle disponible et ajuster l'engagement avec la vélocité", en: "Compute the real available capacity and adjust the commitment using velocity" },
      { fr: "Annuler le sprint tant que toute l'équipe n'est pas disponible", en: 'Cancel the sprint until the whole team is available' },
      { fr: "Demander aux autres membres de travailler davantage pour compenser les absences prévues", en: "Ask other members to work more to make up for the planned absences" },
    ],
    correct: 1,
    explanation: {
      fr: "L'engagement doit refléter la capacité réellement disponible, appuyée sur la vélocité. Maintenir la charge habituelle, annuler ou surcharger les présents est irréaliste.",
      en: 'The commitment must reflect the capacity actually available, backed by velocity. Keeping the usual load, cancelling or overloading those present is unrealistic.',
    },
  },
  {
    id: 'xa31',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-05',
    question: {
      fr: "Une organisation veut externaliser le développement d'un produit dont les exigences vont beaucoup évoluer. Quel type de contrat le chef de projet doit-il privilégier ?",
      en: 'An organization wants to outsource the development of a product whose requirements will change a lot. Which contract type should the project manager favor?',
    },
    options: [
      { fr: "Un forfait ferme sur un cahier des charges détaillé, rédigé avant le démarrage du projet", en: "A firm fixed price on a detailed specification, written before the project starts" },
      { fr: "Un contrat en régie plafonnée par itérations, avec revues de valeur et options de sortie à chaque étape", en: "A capped time-and-materials contract by iteration, with value reviews and exit options at each step" },
      { fr: "Un contrat à coûts remboursables sans plafond", en: 'A cost-reimbursable contract with no ceiling' },
      { fr: "Un accord verbal pour rester flexible", en: 'A verbal agreement to stay flexible' },
    ],
    correct: 1,
    explanation: {
      fr: "Quand le périmètre évolue, un contrat par itérations, plafonné, avec revues de valeur et sorties anticipées partage le risque. Un forfait figé, des coûts sans plafond ou un accord verbal ne le font pas.",
      en: 'When scope evolves, an iteration-based, capped contract with value reviews and early exits shares risk. A frozen fixed price, uncapped costs or a verbal agreement does not.',
    },
  },
  {
    id: 'xa32',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-05',
    question: {
      fr: "Un fournisseur livre des incréments toutes les trois semaines. Comment le chef de projet évalue-t-il le mieux ses performances dans un cadre agile ?",
      en: 'A supplier delivers increments every three weeks. How does the project manager best evaluate its performance in an agile setting?',
    },
    options: [
      { fr: "Sur le respect des heures facturées uniquement, comparées au volume prévu au contrat", en: "On adherence to billed hours only, compared with the volume planned in the contract" },
      { fr: "Sur les incréments utilisables, la qualité en revue et les objectifs de l'accord", en: "On usable increments, quality in reviews and the agreement’s objectives" },
      { fr: "Sur le nombre de réunions auxquelles il a participé", en: 'On the number of meetings it attended' },
      { fr: "Sur la taille de son équipe", en: 'On the size of its team' },
    ],
    correct: 1,
    explanation: {
      fr: "En agile, la performance d'un fournisseur se juge sur la valeur livrée (incréments utilisables, qualité) et les objectifs de l'accord, pas sur les heures, les réunions ou la taille.",
      en: 'In agile, a supplier’s performance is judged on value delivered (usable increments, quality) and the agreement’s objectives, not on hours, meetings or size.',
    },
  },
  {
    id: 'xa33',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-05',
    question: {
      fr: "En négociation d'un avenant avec un prestataire, celui-ci réclame un tarif plus élevé pour accepter des changements de périmètre fréquents. Le chef de projet doit définir sa stratégie. Que doit-il faire d'abord ?",
      en: 'Negotiating an amendment with a contractor, they ask for a higher rate to accept frequent scope changes. The project manager must set a strategy. What should they do first?',
    },
    options: [
      { fr: "Accepter le tarif demandé pour obtenir de la flexibilité sur les changements de périmètre", en: "Accept the requested rate to obtain flexibility on scope changes" },
      { fr: "Préparer intérêts, options et alternatives en cas d'échec de la négociation", en: "Prepare interests, options and alternatives in case negotiation fails" },
      { fr: "Refuser toute discussion sur le tarif et maintenir strictement les conditions du contrat initial", en: "Refuse any discussion of the rate and strictly maintain the original contract conditions" },
      { fr: "Changer de prestataire sans prévenir l'actuel", en: 'Change contractor without telling the current one' },
    ],
    correct: 1,
    explanation: {
      fr: "Déterminer une stratégie de négociation commence par préparer intérêts, options et alternatives. Accepter d'emblée, refuser ou changer en cachette court-circuite la négociation.",
      en: 'Setting a negotiation strategy starts with preparing interests, options and alternatives. Accepting at once, refusing or switching quietly short-circuits negotiation.',
    },
  },
  {
    id: 'xa34',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Le sponsor d'un produit agile demande « combien cela va coûter » alors que le backlog évolue. Que doit faire le chef de projet pour planifier les finances ?",
      en: 'The sponsor of an agile product asks “how much will this cost” while the backlog evolves. What should the project manager do to plan finances?',
    },
    options: [
      { fr: "Répondre que l'agilité ne permet pas d'estimer les coûts", en: 'Answer that agility does not allow cost estimation' },
      { fr: "Estimer une fourchette à partir du coût d'équipe par itération et du backlog", en: "Estimate a range from the team’s per-iteration cost and the backlog" },
      { fr: "Fixer un budget total définitif sur douze mois et ne plus y revenir pendant le projet", en: "Set a final total budget over twelve months and not revisit it during the project" },
      { fr: "Demander au sponsor de financer sans limite", en: 'Ask the sponsor to fund without limit' },
    ],
    correct: 1,
    explanation: {
      fr: "Le coût d'une équipe stable par itération et le backlog permettent une estimation par fourchette, affinée en continu. Refuser d'estimer ou figer un budget définitif ne conviennent pas.",
      en: 'A stable team’s cost per iteration and the backlog allow a range estimate, refined continuously. Refusing to estimate or fixing a final budget is unsuitable.',
    },
  },
  {
    id: 'xa35',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "Un projet hybride finance le volet matériel par un budget fixe et le volet logiciel par une enveloppe mensuelle d'équipe. Le logiciel consomme 15 % plus que prévu depuis trois mois. Que doit faire le chef de projet ?",
      en: 'A hybrid project funds the hardware strand with a fixed budget and the software strand with a monthly team envelope. Software has consumed 15% more than planned for three months. What should the project manager do?',
    },
    options: [
      { fr: "Prélever sur le budget matériel pour couvrir le logiciel", en: 'Draw on the hardware budget to cover software' },
      { fr: "Analyser la dérive, prévoir la dépense finale et soumettre des options à la gouvernance", en: "Analyze the variance, forecast final spend and submit options to governance" },
      { fr: "Réduire l'équipe logicielle sans analyse pour rattraper rapidement le dépassement constaté", en: "Reduce the software team without analysis to quickly catch up with the overrun observed" },
      { fr: "Attendre la fin du trimestre pour voir si la dérive persiste", en: 'Wait until quarter end to see whether the variance persists' },
    ],
    correct: 1,
    explanation: {
      fr: "Suivre les déviations financières et collaborer avec la gouvernance : analyser, prévoir, soumettre des options. Prélever ailleurs, couper sans analyse ou attendre contourne le processus ou laisse la dérive grandir.",
      en: 'Tracking financial variances and collaborating with governance: analyze, forecast, submit options. Drawing elsewhere, cutting without analysis or waiting bypasses the process or lets the variance grow.',
    },
  },
  {
    id: 'xa36',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-07',
    question: {
      fr: "Une équipe Scrum constate que des stories « terminées » reviennent avec des défauts en recette. Quelle action de gestion de la qualité est la plus adaptée ?",
      en: 'A Scrum team finds that “done” stories come back with defects at acceptance. Which quality-management action is most suitable?',
    },
    options: [
      { fr: "Ajouter une phase de test supplémentaire à la fin de chaque release planifiée par l'équipe", en: "Add an extra testing phase at the end of each release planned by the team" },
      { fr: "Renforcer la définition de terminé (tests automatisés, revue, critères vérifiés) et l'appliquer à chaque story", en: "Strengthen the definition of done (automated tests, review, verified criteria) and apply it to every story" },
      { fr: "Demander aux testeurs de vérifier davantage à la fin", en: 'Ask testers to check more at the end' },
      { fr: "Accepter les défauts : ils seront corrigés plus tard", en: 'Accept the defects: they will be fixed later' },
    ],
    correct: 1,
    explanation: {
      fr: "La qualité se construit dans chaque story par une définition de terminé solide. Tester en fin de release ou accepter les défauts reporte le coût.",
      en: 'Quality is built into each story through a solid definition of done. Testing at release end or accepting defects defers the cost.',
    },
  },
  {
    id: 'xa37',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-07',
    question: {
      fr: "Les revues qualité d'un projet hybride montrent que la dette technique du volet logiciel augmente sprint après sprint, alors que le volet matériel respecte ses jalons. Que doit faire le chef de projet ?",
      en: 'Quality reviews of a hybrid project show the software strand’s technical debt rising sprint after sprint, while the hardware strand meets its milestones. What should the project manager do?',
    },
    options: [
      { fr: "Ignorer la dette : elle ne concerne que le volet logiciel et les jalons matériels sont tenus", en: "Ignore the debt: it only concerns the software strand and hardware milestones are met" },
      { fr: "Rendre la dette visible, la prioriser avec le PO et mesurer son évolution", en: "Make the debt visible, prioritize it with the PO and measure its trend" },
      { fr: "Geler toutes les nouvelles fonctions jusqu'à ce que la dette technique soit entièrement remboursée", en: "Freeze all new features until the technical debt is fully repaid" },
      { fr: "Attendre la fin du projet pour la résorber en une seule fois", en: 'Wait until project end to clear it all at once' },
    ],
    correct: 1,
    explanation: {
      fr: "Effectuer des revues de qualité continues et mettre en œuvre l'amélioration continue, c'est rendre la dette visible, la prioriser et la suivre. L'ignorer, tout geler ou différer l'aggrave.",
      en: 'Performing continuous quality reviews and implementing continuous improvement means making debt visible, prioritizing and tracking it. Ignoring, freezing everything or deferring worsens it.',
    },
  },
  {
    id: 'xa38',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Un product owner demande à l'équipe de s'engager sur une date de livraison de huit mois pour dix épopées encore peu détaillées. Quelle est la meilleure approche d'échéancier ?",
      en: 'A product owner asks the team to commit to an eight-month delivery date for ten still loosely detailed epics. What is the best scheduling approach?',
    },
    options: [
      { fr: "S'engager sur une date ferme de huit mois pour rassurer le product owner et la direction", en: "Commit to a firm eight-month date to reassure the product owner and management" },
      { fr: "Planifier le proche en détail, le reste en vue haute, avec une fourchette", en: "Plan the near term in detail, the rest at high level, with a range" },
      { fr: "Refuser de donner toute date avant la fin des spécifications", en: 'Refuse to give any date before specifications are complete' },
      { fr: "Convertir les points en jours et figer le calendrier", en: 'Convert points into days and freeze the calendar' },
    ],
    correct: 1,
    explanation: {
      fr: "Préparer un échéancier selon l'approche : détail à court terme, vue haute au-delà, prévision en fourchette fondée sur la vélocité, affinée. Une date ferme, un refus ou une conversion figée ne conviennent pas.",
      en: 'Preparing a schedule per the approach: near-term detail, high-level beyond, velocity-based range forecast, refined. A firm date, a refusal or a frozen conversion does not fit.',
    },
  },
  {
    id: 'xa39',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-08',
    question: {
      fr: "La vélocité d'une équipe a baissé de 25 % depuis deux sprints, et le burnup de release montre un écart croissant avec la cible. Quelle action d'analyse des déviations est la plus pertinente ?",
      en: 'A team’s velocity has dropped 25% over two sprints, and the release burnup shows a growing gap from target. Which variance-analysis action is most relevant?',
    },
    options: [
      { fr: "Réviser immédiatement la date de livraison sans analyse", en: 'Immediately revise the delivery date without analysis' },
      { fr: "Chercher les causes, projeter l'effet sur la date et agir avec l'équipe", en: "Look for causes, project the effect on the date and act with the team" },
      { fr: "Demander à l'équipe de gonfler ses estimations pour compenser la baisse de vélocité constatée", en: "Ask the team to inflate its estimates to compensate for the observed drop in velocity" },
      { fr: "Remplacer le Scrum Master", en: 'Replace the Scrum Master' },
    ],
    correct: 1,
    explanation: {
      fr: "Analyser les déviations de l'échéancier consiste à identifier les causes et projeter leur effet, puis agir. Réviser sans analyse, gonfler les estimations ou remplacer un rôle ne traite pas la cause.",
      en: 'Analyzing schedule variances means finding causes and projecting their effect, then acting. Revising without analysis, inflating estimates or replacing a role does not address the cause.',
    },
  },
  {
    id: 'xa40',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-08',
    question: {
      fr: "Sélectionnez les DEUX éléments qui permettent d'estimer de façon crédible un nouveau backlog dans une équipe agile.",
      en: 'Select the TWO elements that allow a new backlog to be estimated credibly in an agile team.',
    },
    options: [
      { fr: "Des estimations relatives fondées sur des éléments de référence déjà livrés", en: 'Relative estimates based on reference items already delivered' },
      { fr: "L'estimation de chaque story en heures précises par le chef de projet", en: 'Estimating each story in precise hours by the project manager' },
      { fr: "La vélocité historique de l'équipe sur plusieurs sprints", en: 'The team’s historical velocity over several sprints' },
      { fr: "Les durées standard d'un autre secteur d'activité", en: 'Standard durations from another industry' },
      { fr: "Une date imposée par le sponsor que l'on cherche à justifier", en: 'A date imposed by the sponsor that one tries to justify' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "L'estimation relative sur des références livrées et la vélocité historique fondent une prévision crédible. Des heures imposées, des standards d'un autre secteur ou une date à justifier ne le font pas.",
      en: 'Relative estimation on delivered references and historical velocity ground a credible forecast. Imposed hours, another industry’s standards or a date to justify do not.',
    },
  },
  {
    id: 'xa41',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Le comité de pilotage d'un projet agile demande un suivi mensuel. Quelle combinaison de métriques donne l'image la plus fiable de l'état du projet ?",
      en: 'An agile project’s steering committee asks for monthly tracking. Which combination of metrics gives the most reliable picture of project status?',
    },
    options: [
      { fr: "Burnup, délai de cycle, taux de défauts et valeur livrée, avec les risques", en: "Burnup, cycle time, defect rate and delivered value, with risks" },
      { fr: "Le nombre de réunions et d'heures passées", en: 'The number of meetings and hours spent' },
      { fr: "Un pourcentage d'avancement global estimé au jugé par le chef de projet chaque mois", en: "An overall progress percentage estimated by gut feel by the project manager each month" },
      { fr: "La liste de toutes les stories terminées", en: 'The list of all completed stories' },
    ],
    correct: 0,
    explanation: {
      fr: "Des métriques de progression, de flux, de qualité et de valeur, avec les risques, donnent une image fiable. Activité, pourcentage estimé au jugé ou liste brute n'éclairent pas la décision.",
      en: 'Metrics of progress, flow, quality and value, with risks, give a reliable picture. Activity, a gut-feel percentage or a raw list do not inform decisions.',
    },
  },
  {
    id: 'xa42',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-09',
    question: {
      fr: "Chaque équipe d'un programme agile utilise son propre outil et ses propres métriques. Le PMO réclame une vue consolidée mais les chiffres ne sont pas comparables. Que doit faire le chef de projet ?",
      en: 'Each team in an agile program uses its own tool and metrics. The PMO asks for a consolidated view but the figures are not comparable. What should the project manager do?',
    },
    options: [
      { fr: "Additionner les vélocités de toutes les équipes", en: 'Add up all teams’ velocities' },
      { fr: "Définir quelques métriques communes et réconcilier les sources dans un tableau partagé", en: "Define a few common metrics and reconcile sources in a shared dashboard" },
      { fr: "Imposer le même outil et les mêmes méthodes d'estimation à toutes les équipes dès demain matin", en: "Impose the same tool and estimation methods on all teams starting tomorrow morning" },
      { fr: "Répondre que la consolidation n'est pas possible en agile", en: 'Answer that consolidation is not possible in agile' },
    ],
    correct: 1,
    explanation: {
      fr: "Développer les métriques et la réconciliation, c'est définir des indicateurs communs et rapprocher les sources. Additionner des vélocités n'a pas de sens, et imposer ou refuser ne répond pas au besoin.",
      en: 'Developing metrics and reconciliation means defining common indicators and bringing sources together. Adding velocities is meaningless, and imposing or refusing does not meet the need.',
    },
  },
  {
    id: 'xa43',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-09',
    question: {
      fr: "Le tableau Kanban d'une équipe de maintenance n'est plus à jour : des cartes restent « En cours » depuis trois semaines et personne ne s'en occupe. Quelle pratique de gestion des artefacts s'impose ?",
      en: 'A maintenance team’s Kanban board is out of date: cards have sat “In progress” for three weeks and nobody handles them. Which artifact-management practice is needed?',
    },
    options: [
      { fr: "Convenir d'une règle de mise à jour et évaluer régulièrement l'utilité du tableau", en: "Agree an update rule and regularly evaluate the board’s usefulness" },
      { fr: "Supprimer le tableau et suivre le travail dans la tête de chacun, ce qui évite toute mise à jour", en: "Delete the board and track work in everyone’s head, which avoids any update" },
      { fr: "Désigner un stagiaire pour mettre à jour le tableau chaque vendredi après-midi à la place de l'équipe", en: "Assign an intern to update the board every Friday afternoon in the team’s place" },
      { fr: "Ajouter de nouvelles colonnes pour les cartes anciennes", en: 'Add new columns for the old cards' },
    ],
    correct: 0,
    explanation: {
      fr: "S'assurer que les artefacts sont à jour et évaluer leur efficacité repose sur des règles claires d'usage, rappelées dans les rituels. Supprimer, déléguer à un stagiaire ou multiplier les colonnes ne règle pas la discipline.",
      en: 'Making sure artifacts are current and evaluating their effectiveness relies on clear usage rules, recalled in rituals. Deleting, delegating to an intern or adding columns does not fix discipline.',
    },
  },
  {
    id: 'xa44',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-10',
    question: {
      fr: "Une équipe agile a livré la dernière release d'un produit qui passe en exploitation. Que doit faire le chef de projet avant de clore le projet ?",
      en: 'An agile team has delivered the last release of a product moving into operations. What should the project manager do before closing the project?',
    },
    options: [
      { fr: "Clore immédiatement : tout le backlog prioritaire est livré", en: 'Close immediately: all the priority backlog is delivered' },
      { fr: "Valider la préparation de l'exploitation, obtenir l'approbation des parties prenantes et conclure la clôture", en: "Validate operations’ readiness, obtain stakeholder approval and conclude the closure" },
      { fr: "Garder l'équipe en place sans limite de temps pour assurer le support après la mise en service", en: "Keep the team in place with no time limit to provide support after go-live" },
      { fr: "Remettre le produit aux opérations sans documentation", en: 'Hand the product to operations without documentation' },
    ],
    correct: 1,
    explanation: {
      fr: "La clôture suppose la validation de la préparation à la transition, l'approbation des parties prenantes et la conclusion des activités. Clore à la dernière livraison, garder l'équipe indéfiniment ou transférer sans documentation ne la réalise pas.",
      en: 'Closure requires validating transition readiness, stakeholder approval and concluding activities. Closing at the last delivery, keeping the team indefinitely or handing over without documentation does not achieve it.',
    },
  },
  {
    id: 'xa45',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-10',
    question: {
      fr: "Sélectionnez les DEUX activités qui font partie d'une clôture soignée de phase dans un projet hybride avant de lancer la phase suivante.",
      en: 'Select the TWO activities that are part of a careful phase closure in a hybrid project before launching the next phase.',
    },
    options: [
      { fr: "Obtenir l'approbation des parties prenantes sur l'achèvement de la phase selon les critères convenus", en: 'Obtain stakeholder approval of phase completion against the agreed criteria' },
      { fr: "Libérer toute l'équipe avant de documenter quoi que ce soit", en: 'Release the whole team before documenting anything' },
      { fr: "Conduire une rétrospective de phase et capitaliser les enseignements", en: 'Run a phase retrospective and capture the lessons' },
      { fr: "Ignorer les écarts constatés pour aller plus vite", en: 'Ignore the variances found to go faster' },
      { fr: "Supprimer les artefacts de la phase pour alléger les archives", en: 'Delete the phase artifacts to lighten the archives' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "Clore une phase, c'est faire approuver l'achèvement selon des critères convenus et capitaliser les enseignements. Libérer sans documenter, ignorer les écarts ou supprimer les artefacts fait perdre l'apprentissage.",
      en: 'Closing a phase means getting completion approved against agreed criteria and capturing lessons. Releasing without documenting, ignoring variances or deleting artifacts loses the learning.',
    },
  },

  // ───────────────────────────── ENVIRONNEMENT COMMERCIAL ─────────────────────────────
  {
    id: 'xa46',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-01',
    question: {
      fr: "Dans une organisation qui passe à l'agile, le comité de gouvernance exige encore un jalon d'approbation formel tous les trimestres. L'équipe craint de perdre son rythme. Que doit faire le chef de projet ?",
      en: 'In an organization moving to agile, the governance committee still demands a formal approval milestone every quarter. The team fears losing its rhythm. What should the project manager do?',
    },
    options: [
      { fr: "Ignorer le comité et poursuivre les itérations", en: 'Ignore the committee and carry on with iterations' },
      { fr: "Adapter la gouvernance : décisions alignées sur les releases et seuils clairs", en: "Adapt governance: decisions aligned with releases and clear thresholds" },
      { fr: "Demander au comité de se retirer du projet", en: 'Ask the committee to step back from the project' },
      { fr: "Revenir à une planification entièrement prédictive pour satisfaire pleinement le comité de gouvernance", en: "Revert to fully predictive planning to fully satisfy the governance committee" },
    ],
    correct: 1,
    explanation: {
      fr: "Définir et établir la gouvernance, c'est aligner les structures de décision, les métriques de réussite et les seuils d'escalade avec l'approche. Ignorer, exclure ou abandonner l'agilité est inadapté.",
      en: 'Defining and establishing governance means aligning decision structures, success metrics and escalation thresholds with the approach. Ignoring, excluding or abandoning agility is unsuitable.',
    },
  },
  {
    id: 'xa47',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-01',
    question: {
      fr: "L'équipe d'un projet hybride ne sait pas à partir de quand elle doit remonter un dépassement de coût ou de délai à la gouvernance. Le sponsor se plaint de découvrir les écarts trop tard. Que doit faire le chef de projet ?",
      en: 'A hybrid project team does not know when it must escalate a cost or schedule overrun to governance. The sponsor complains of discovering variances too late. What should the project manager do?',
    },
    options: [
      { fr: "Remonter chaque petit écart sans exception pour ne rien cacher au sponsor ni au comité", en: "Escalate every small variance without exception so as not to hide anything from the sponsor or committee" },
      { fr: "Convenir avec la gouvernance de voies d'escalade et de seuils, puis les communiquer", en: "Agree escalation paths and thresholds with governance, then communicate them" },
      { fr: "Ne remonter les écarts qu'en fin de projet", en: 'Escalate variances only at project end' },
      { fr: "Laisser chaque membre juger de la gravité", en: 'Let each member judge severity' },
    ],
    correct: 1,
    explanation: {
      fr: "Déterminer les voies d'escalade et les seuils de gouvernance évite d'alerter trop ou trop tard. Tout remonter, attendre la fin ou laisser chacun juger est inefficace.",
      en: 'Determining escalation paths and governance thresholds avoids alerting too much or too late. Escalating everything, waiting for the end or letting each judge is ineffective.',
    },
  },
  {
    id: 'xa48',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-02',
    question: {
      fr: "Une équipe agile développe un logiciel médical soumis à des exigences réglementaires strictes. Quelle pratique intègre le mieux la conformité au rythme des sprints ?",
      en: 'An agile team develops medical software subject to strict regulatory requirements. Which practice best integrates compliance into the sprint rhythm?',
    },
    options: [
      { fr: "Un audit de conformité unique avant la mise en production, mené par une équipe externe spécialisée", en: "A single compliance audit before release, conducted by a specialized external team" },
      { fr: "Intégrer la conformité à la définition de terminé, avec preuves par itération", en: "Build compliance into the definition of done, with evidence per iteration" },
      { fr: "Confier la conformité à un service externe sans lien avec l'équipe pendant le développement", en: "Leave compliance to an external department with no link to the team during development" },
      { fr: "Rédiger la documentation réglementaire à la fin du projet", en: 'Write the regulatory documentation at project end' },
    ],
    correct: 1,
    explanation: {
      fr: "La conformité se soutient par des critères intégrés à la définition de terminé et des preuves conservées à chaque itération. Un audit unique, un service déconnecté ou une documentation tardive découvrent les écarts trop tard.",
      en: 'Compliance is supported by criteria built into the definition of done and evidence kept each iteration. A single audit, a disconnected department or late documentation discovers gaps too late.',
    },
  },
  {
    id: 'xa49',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-02',
    question: {
      fr: "Une équipe agile découvre en sprint qu'une fonctionnalité en cours de développement pourrait enfreindre une règle de protection des données dans l'un des pays de déploiement. Que doit faire le chef de projet ?",
      en: 'An agile team discovers during a sprint that a feature under development might breach a data-protection rule in one of the deployment countries. What should the project manager do?',
    },
    options: [
      { fr: "Continuer : on vérifiera à la fin du projet", en: 'Carry on: it will be checked at project end' },
      { fr: "Analyser menaces et conséquences, décider des mesures, mesurer la conformité", en: "Analyze threats and consequences, decide measures, measure compliance" },
      { fr: "Supprimer la fonctionnalité sans consulter personne", en: 'Delete the feature without consulting anyone' },
      { fr: "Déployer la fonctionnalité uniquement dans les pays sans risque, sans en expliquer la raison à l'équipe", en: "Deploy the feature only in risk-free countries, without explaining the reason to the team" },
    ],
    correct: 1,
    explanation: {
      fr: "On analyse la menace et ses conséquences, on détermine les mesures avec les experts et on mesure la conformité avant d'aller plus loin. Continuer, supprimer à l'aveugle ou déployer partiellement sans l'expliquer n'est pas une démarche de conformité.",
      en: 'Analyze the threat and its consequences, set measures with experts and measure compliance before going further. Carrying on, deleting blindly or partially deploying without explanation is not a compliance approach.',
    },
  },
  {
    id: 'xa50',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-03',
    question: {
      fr: "Un client demande un changement important pendant un projet hybride. Quel enchaînement correspond au processus de maîtrise des changements ?",
      en: 'A customer requests a significant change during a hybrid project. Which sequence corresponds to the change-control process?',
    },
    options: [
      { fr: "Évaluer l'impact, faire décider l'instance prévue, communiquer, mettre en œuvre, puis mettre à jour les références", en: "Assess impact, have the designated body decide, communicate, implement, then update the baselines" },
      { fr: "Intégrer le changement tout de suite dans le backlog, puis informer les parties prenantes concernées", en: "Integrate the change straight into the backlog, then inform the stakeholders concerned" },
      { fr: "Refuser tout changement après la première itération", en: 'Refuse any change after the first iteration' },
      { fr: "Laisser le développeur décider de l'intégration", en: 'Let the developer decide on integration' },
    ],
    correct: 0,
    explanation: {
      fr: "Exécuter la maîtrise des changements : évaluation d'impact, décision par l'instance prévue, communication, mise en œuvre si approuvé, mise à jour des références. Intégrer d'abord, refuser par principe ou laisser un développeur décider la contourne.",
      en: 'Executing change control: impact assessment, decision by the designated body, communication, implementation if approved, baseline update. Integrating first, refusing on principle or letting a developer decide bypasses it.',
    },
  },
  {
    id: 'xa51',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-03',
    question: {
      fr: "Un comité a approuvé un changement qui modifie le périmètre du volet matériel d'un projet hybride. Deux mois plus tard, le plan de test et le calendrier du volet logiciel n'ont pas été mis à jour et un jalon commun échoue. Quelle étape a été négligée ?",
      en: 'A committee approved a change altering the hardware strand’s scope in a hybrid project. Two months later, the software strand’s test plan and schedule have not been updated and a joint milestone fails. Which step was neglected?',
    },
    options: [
      { fr: "La demande initiale du changement", en: 'The initial change request' },
      { fr: "La mise à jour des plans de tous les volets concernés par le changement", en: "Updating the plans of all the strands concerned by the change" },
      { fr: "La clôture administrative du volet matériel, qui aurait dû précéder le lancement du volet logiciel", en: "The hardware strand’s administrative closure, which should have preceded the software strand’s launch" },
      { fr: "L'analyse d'impact préalable, déjà faite", en: 'The prior impact analysis, already done' },
    ],
    correct: 1,
    explanation: {
      fr: "Un changement approuvé et mis en œuvre doit se refléter dans la documentation et les plans de tous les volets concernés. Oublier cette mise à jour crée des incohérences et des jalons communs en échec.",
      en: 'An approved, implemented change must be reflected in the documentation and plans of every strand concerned. Missing that update creates inconsistencies and failing joint milestones.',
    },
  },
  {
    id: 'xa52',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-04',
    question: {
      fr: "L'équipe est bloquée depuis trois jours car le service informatique tarde à ouvrir un accès à un environnement. Le Scrum Master ne peut pas résoudre le problème seul. Que doit-il faire ?",
      en: 'The team has been blocked for three days because IT is slow to open access to an environment. The Scrum Master cannot solve the problem alone. What should they do?',
    },
    options: [
      { fr: "Attendre que le service informatique finisse", en: 'Wait for IT to finish' },
      { fr: "Évaluer l'impact, rendre le blocage visible, collaborer et escalader si besoin", en: "Assess impact, make the blocker visible, collaborate and escalate if needed" },
      { fr: "Contourner la procédure d'accès pour avancer sans attendre la réponse du service informatique", en: "Bypass the access procedure to move forward without waiting for IT’s reply" },
      { fr: "Annuler le sprint sans autre action", en: 'Cancel the sprint with no further action' },
    ],
    correct: 1,
    explanation: {
      fr: "Un obstacle se traite : on évalue son impact, on le rend visible, on collabore avec les parties concernées et on escalade si l'action dépasse l'équipe. Attendre, contourner ou annuler ne le lève pas.",
      en: 'An impediment is dealt with: assess impact, make it visible, work with those concerned and escalate if beyond the team. Waiting, bypassing or cancelling does not remove it.',
    },
  },
  {
    id: 'xa53',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-04',
    question: {
      fr: "Le risque d'indisponibilité d'un environnement de pré-production figurait au registre avec une probabilité moyenne. Il survient : l'environnement est hors service depuis deux jours. Que doit faire le chef de projet ?",
      en: 'The risk of a pre-production environment being unavailable was in the register with medium probability. It occurs: the environment has been down for two days. What should the project manager do?',
    },
    options: [
      { fr: "Laisser le risque ouvert et continuer à suivre sa probabilité chaque semaine avec le reste du registre", en: "Leave the risk open and keep tracking its probability each week with the rest of the register" },
      { fr: "Le requalifier en point à traiter, évaluer l'impact, appliquer la réponse prévue", en: "Requalify it as an issue, assess impact, apply the planned response" },
      { fr: "Supprimer la ligne du registre pour ne pas compter deux fois le même événement dans les rapports", en: "Delete the register line so the same event is not counted twice in reports" },
      { fr: "Attendre le retour de l'environnement avant d'en parler", en: 'Wait for the environment to return before mentioning it' },
    ],
    correct: 1,
    explanation: {
      fr: "Quand un risque se réalise, il devient un point à traiter : on le requalifie, on évalue l'impact, on applique la réponse prévue et on collabore pour le résoudre. Le laisser ouvert, le supprimer ou attendre fausse le suivi.",
      en: 'When a risk occurs it becomes an issue: requalify it, assess impact, apply the planned response and work together to resolve it. Leaving it open, deleting it or waiting distorts tracking.',
    },
  },
  {
    id: 'xa54',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-05',
    question: {
      fr: "Une équipe agile veut intégrer la gestion des risques dans son fonctionnement sans alourdir son processus. Quelle approche convient le mieux ?",
      en: 'An agile team wants to integrate risk management into its working without weighing down its process. Which approach fits best?',
    },
    options: [
      { fr: "Identifier les risques en raffinement, rendre les réponses visibles au backlog", en: "Identify risks in refinement, make responses visible in the backlog" },
      { fr: "Tenir un atelier de risques de deux jours chaque trimestre avec toutes les parties prenantes", en: "Hold a two-day risk workshop each quarter with all stakeholders" },
      { fr: "Laisser le chef de projet gérer seul tous les risques", en: 'Leave the project manager to manage all risks alone' },
      { fr: "Ne gérer que les risques déjà survenus", en: 'Manage only risks that have already occurred' },
    ],
    correct: 0,
    explanation: {
      fr: "Intégrer l'identification aux rituels existants et rendre les réponses visibles dans le backlog garde la gestion des risques légère et continue. Atelier trimestriel, gestion solitaire ou réaction après coup ne le font pas.",
      en: 'Integrating identification into existing rituals and making responses visible in the backlog keeps risk management light and continuous. A quarterly workshop, solo management or after-the-fact reaction does not.',
    },
  },
  {
    id: 'xa55',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-05',
    question: {
      fr: "Sélectionnez les DEUX actions les plus appropriées lorsqu'un risque de dépendance à un fournisseur unique passe de « moyen » à « élevé » dans un projet agile.",
      en: 'Select the TWO most appropriate actions when a single-supplier dependency risk moves from “medium” to “high” in an agile project.',
    },
    options: [
      { fr: "Informer le sponsor et les parties prenantes concernées de l'évolution et de l'impact du risque", en: 'Inform the sponsor and relevant stakeholders of the risk’s evolution and impact' },
      { fr: "Attendre la prochaine revue trimestrielle pour en parler", en: 'Wait for the next quarterly review to mention it' },
      { fr: "Revoir la stratégie de réponse (alternative, stock tampon, accord renforcé) et en intégrer les actions au backlog", en: 'Review the response strategy (alternative, buffer stock, reinforced agreement) and add its actions to the backlog' },
      { fr: "Retirer le risque du registre car il est déjà connu de l'équipe", en: 'Remove the risk from the register because the team already knows it' },
      { fr: "Rester silencieux pour ne pas inquiéter le client", en: 'Stay silent so as not to worry the client' },
    ],
    correct: 0,
    correctMultiple: [0, 2],
    explanation: {
      fr: "Quand un risque s'aggrave, on communique son statut et son impact aux parties concernées et on adapte la réponse en l'intégrant au backlog. Attendre, retirer le risque ou se taire laisse l'exposition croître.",
      en: 'When a risk worsens, communicate its status and impact to those concerned and adapt the response by integrating it into the backlog. Waiting, removing the risk or staying silent lets exposure grow.',
    },
  },
  {
    id: 'xa56',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-06',
    question: {
      fr: "L'équipe a identifié en rétrospective un problème de revues de code qui traînent. Trois sprints plus tard, rien n'a changé. Quelle pratique d'amélioration continue manque ?",
      en: 'The team identified in retrospective a problem of code reviews dragging on. Three sprints later, nothing has changed. Which continuous-improvement practice is missing?',
    },
    options: [
      { fr: "Transformer l'action en élément suivi : responsable, échéance, vérification de l'effet", en: "Turn the action into a tracked item: owner, deadline, effect check" },
      { fr: "Organiser plus de rétrospectives", en: 'Hold more retrospectives' },
      { fr: "Changer de facilitateur", en: 'Change the facilitator' },
      { fr: "Consigner le constat dans un compte rendu archivé dans le dossier partagé de l'équipe", en: "Record the finding in a report archived in the team’s shared folder" },
    ],
    correct: 0,
    explanation: {
      fr: "L'amélioration continue exige de transformer les constats en actions suivies, avec responsable, échéance et vérification de l'effet. Multiplier les réunions, changer de facilitateur ou archiver ne change rien.",
      en: 'Continuous improvement requires turning findings into tracked actions with owner, deadline and effect verification. Multiplying meetings, changing facilitator or archiving changes nothing.',
    },
  },
  {
    id: 'xa57',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-06',
    question: {
      fr: "À la clôture d'une release, l'équipe a consigné des leçons apprises, qui restent dans un dossier d'équipe. Une autre équipe va refaire la même migration. Quelle action permet aux enseignements d'être réutilisés ?",
      en: 'At release closure, the team recorded lessons learned that stay in a team folder. Another team will repeat the same migration. Which action makes the lessons reusable?',
    },
    options: [
      { fr: "Envoyer le dossier par courriel à l'autre équipe une seule fois, avec les liens vers les documents d'archive", en: "Email the folder to the other team once, with links to the archive documents" },
      { fr: "Mettre à jour les actifs de processus de l'organisation, accessibles et classés", en: "Update the organization’s process assets, accessible and categorized" },
      { fr: "Garder les leçons dans l'équipe : elles sont propres à son contexte et à ses outils", en: "Keep the lessons in the team: they are specific to its context and tools" },
      { fr: "Remplacer les leçons par un rapport final de gestion", en: 'Replace the lessons with a final management report' },
    ],
    correct: 1,
    explanation: {
      fr: "Utiliser les retours d'expérience et mettre à jour les actifs de processus de l'organisation les rend réutilisables. Un envoi unique, la rétention ou un rapport de gestion ne le font pas.",
      en: 'Using lessons learned and updating organizational process assets makes them reusable. A one-off email, retention or a management report does not.',
    },
  },
  {
    id: 'xa58',
    domain: 'business',
    difficulty: 'medium',
    ecoTask: 'business-07',
    question: {
      fr: "Une organisation très hiérarchique lance sa première transformation agile. Les managers intermédiaires craignent de perdre leur rôle et freinent. Quelle première action le chef de projet doit-il mener ?",
      en: 'A highly hierarchical organization launches its first agile transformation. Middle managers fear losing their role and hold back. What first action should the project manager take?',
    },
    options: [
      { fr: "Évaluer la culture et l'impact sur les rôles, puis agir avec les managers", en: "Assess culture and impact on roles, then act with managers" },
      { fr: "Ignorer les managers et travailler seulement avec les équipes", en: 'Ignore the managers and work only with the teams' },
      { fr: "Imposer l'agilité par une note de la direction envoyée à l'ensemble des managers intermédiaires", en: "Impose agility through a management memo sent to all middle managers" },
      { fr: "Reporter la transformation de deux ans", en: 'Postpone the transformation by two years' },
    ],
    correct: 0,
    explanation: {
      fr: "Soutenir le changement organisationnel commence par évaluer la culture et l'impact sur les rôles, puis déterminer les actions avec ceux qui sont concernés. Ignorer les managers, imposer ou reporter ne règle pas la résistance.",
      en: 'Supporting organizational change starts by assessing culture and impact on roles, then determining actions with those concerned. Ignoring managers, imposing or postponing does not resolve resistance.',
    },
  },
  {
    id: 'xa59',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-07',
    question: {
      fr: "Une fusion d'entreprises impose en cours de projet un nouvel outil de suivi et de nouveaux circuits d'approbation. L'équipe agile s'inquiète pour son rythme. Que doit faire le chef de projet ?",
      en: 'A company merger imposes a new tracking tool and new approval routes mid-project. The agile team worries about its pace. What should the project manager do?',
    },
    options: [
      { fr: "Appliquer immédiatement les nouvelles règles sans les adapter à la réalité de l'équipe agile", en: "Apply the new rules immediately without adapting them to the agile team’s reality" },
      { fr: "Évaluer l'impact sur flux et capacité, déterminer les actions avec l'équipe, ajuster", en: "Assess the impact on flow and capacity, determine actions with the team, adjust" },
      { fr: "Refuser les nouveaux circuits pour protéger l'équipe", en: 'Refuse the new routes to protect the team' },
      { fr: "Attendre que le changement soit achevé pour en mesurer les effets", en: 'Wait until the change is complete to measure its effects' },
    ],
    correct: 1,
    explanation: {
      fr: "Évaluer l'impact du changement organisationnel sur le projet et déterminer les actions requises, avec l'équipe et la gouvernance, est la démarche attendue. Appliquer sans adapter, refuser ou attendre expose le projet.",
      en: 'Assessing the organizational change’s impact on the project and determining required actions, with the team and governance, is the expected approach. Applying without adapting, refusing or waiting exposes the project.',
    },
  },
  {
    id: 'xa60',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-08',
    question: {
      fr: "En cours de développement d'une application bancaire, un concurrent lance un service gratuit proche de la fonctionnalité principale et un nouveau règlement impose une authentification renforcée. Le product owner demande si le backlog doit changer. Que doit faire le chef de projet ?",
      en: 'While a banking app is under development, a competitor launches a free service close to the main feature and a new regulation imposes stronger authentication. The product owner asks whether the backlog should change. What should the project manager do?',
    },
    options: [
      { fr: "Poursuivre le backlog tel quel : il a été validé", en: 'Carry on with the backlog as is: it was validated' },
      { fr: "Passer en revue les changements externes et prioriser leur impact sur le backlog", en: "Review the external changes and prioritize their impact on the backlog" },
      { fr: "Arrêter le projet tant que le marché n'est pas clarifié", en: 'Stop the project until the market is clarified' },
      { fr: "Copier le service du concurrent pour ne pas perdre de clients au profit de cette offre gratuite", en: "Copy the competitor’s service so as not to lose customers to this free offer" },
    ],
    correct: 1,
    explanation: {
      fr: "Passer en revue les changements externes (marché, réglementation), évaluer et prioriser leur impact sur le périmètre et le backlog, puis analyser en continu : c'est la démarche attendue. Ignorer, arrêter ou copier ne l'est pas.",
      en: 'Reviewing external changes (market, regulation), assessing and prioritizing their impact on scope and backlog, then analyzing continuously: that is the expected approach. Ignoring, stopping or copying is not.',
    },
  },
]

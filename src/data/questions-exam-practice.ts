import type { Difficulty, Exhibit, Question } from '../types'

/**
 * Mock-exam batch (xi01–xi50), written from a topic checklist of full-length
 * practice exams: graphic items, earned value and schedule calculations, AI
 * projects, compliance, procurement, governance and change, stakeholders.
 * Contexts, figures and wording are original.
 */
type Text = [fr: string, en: string]

function q(
  id: string,
  ecoTask: string,
  difficulty: Difficulty,
  question: Text,
  options: Text[],
  correct: number | number[],
  explanation: Text,
  exhibit?: Exhibit,
): Question {
  const multi = Array.isArray(correct)
  return {
    id,
    domain: ecoTask.split('-')[0] as Question['domain'],
    difficulty,
    ecoTask,
    question: { fr: question[0], en: question[1] },
    options: options.map(([fr, en]) => ({ fr, en })),
    correct: multi ? correct[0] : correct,
    ...(multi ? { correctMultiple: correct } : {}),
    explanation: { fr: explanation[0], en: explanation[1] },
    ...(exhibit ? { exhibit } : {}),
  }
}

/** Matching item: each pair is [situation, answer]. */
function matchingQuestion(
  id: string,
  ecoTask: string,
  difficulty: Difficulty,
  question: Text,
  pairs: [Text, Text][],
  explanation: Text,
): Question {
  const loc = ([fr, en]: Text) => ({ fr, en })
  const base = q(id, ecoTask, difficulty, question, pairs.map(([, answer]) => answer), pairs.map((_, i) => i), explanation)
  return { ...base, matching: { prompts: pairs.map(([prompt]) => loc(prompt)) } }
}

export const EXAM_PRACTICE_QUESTIONS: Question[] = [
  // ═══════════════════ ASSOCIATION ═══════════════════
  matchingQuestion(
    'xi49',
    'process-09',
    'medium',
    [
      'Une équipe agile développe un portail de réservation. Associez chaque situation à l’événement le plus approprié pour la traiter.',
      'An agile team is building a booking portal. Match each situation with the most appropriate event to handle it.',
    ],
    [
      [
        ['Un développeur signale qu’il est bloqué depuis hier par un accès manquant', 'A developer reports being blocked since yesterday by a missing access right'],
        ['Réunion quotidienne', 'Daily standup'],
      ],
      [
        ['Les parties prenantes essaient l’incrément et suggèrent de nouveaux besoins', 'Stakeholders try the increment and suggest new needs'],
        ['Revue d’itération', 'Iteration review'],
      ],
      [
        ['L’équipe choisit le travail qu’elle prendra selon sa capacité des deux prochaines semaines', 'The team selects work according to its capacity for the next two weeks'],
        ['Planification d’itération', 'Iteration planning'],
      ],
      [
        ['L’équipe cherche pourquoi tant d’éléments ont été terminés le dernier jour et décide quoi changer', 'The team looks into why so many items finished on the last day and decides what to change'],
        ['Rétrospective', 'Retrospective'],
      ],
    ],
    [
      'Le daily fait remonter les obstacles du jour ; la revue inspecte le produit avec les parties prenantes ; la planification engage le travail à venir ; la rétrospective améliore la façon de travailler.',
      'The daily surfaces today’s impediments; the review inspects the product with stakeholders; planning commits upcoming work; the retrospective improves the way of working.',
    ],
  ),
  matchingQuestion(
    'xi50',
    'process-07',
    'medium',
    [
      'Associez chaque situation à la pratique de développement qu’elle illustre.',
      'Match each situation with the development practice it illustrates.',
    ],
    [
      [
        ['Un test automatisé est écrit et échoue avant que le code correspondant soit produit', 'An automated test is written and fails before the matching code is produced'],
        ['Développement piloté par les tests (TDD)', 'Test-driven development (TDD)'],
      ],
      [
        ['Le métier et l’équipe décrivent ensemble des scénarios « étant donné, quand, alors »', 'Business and team jointly describe “given, when, then” scenarios'],
        ['Développement piloté par le comportement (BDD)', 'Behavior-driven development (BDD)'],
      ],
      [
        ['Avant de s’engager, l’équipe explore pendant deux jours si une technologie tient la charge', 'Before committing, the team spends two days exploring whether a technology can bear the load'],
        ['Spike', 'Spike'],
      ],
      [
        ['Chaque modification validée est intégrée et reste prête à être mise en production à tout moment', 'Every validated change is integrated and stays ready to release at any time'],
        ['Livraison continue', 'Continuous delivery'],
      ],
    ],
    [
      'TDD : le test précède le code. BDD : le comportement attendu est formulé avec le métier. Spike : une exploration limitée dans le temps réduit l’incertitude. Livraison continue : le produit reste déployable.',
      'TDD: the test precedes the code. BDD: expected behavior is expressed with the business. Spike: time-boxed exploration reduces uncertainty. Continuous delivery: the product stays deployable.',
    ],
  ),
  // ═══════════════════ GRAPHIQUES & CALCULS ═══════════════════
  q(
    'xi01',
    'process-08',
    'hard',
    [
      'Aucune activité n’a commencé. Le fournisseur annonce que l’activité E durera 10 jours au lieu de 7. Quel est l’effet sur la date de fin ?',
      'No activity has started. The supplier says activity E will take 10 days instead of 7. What is the effect on the finish date?',
    ],
    [
      ['Aucun : E n’est pas sur le chemin critique actuel', 'None: E is not on the current critical path'],
      ['La fin recule de 3 jours, soit tout le retard de E', 'The finish slips 3 days, the whole delay of E'],
      ['La fin recule de 2 jours : E n’avait qu’un jour de marge', 'The finish slips 2 days: E had only one day of float'],
      ['La fin recule d’un jour : E avait 2 jours de marge', 'The finish slips one day: E had 2 days of float'],
    ],
    2,
    [
      'A-B-D-F = 18 jours (critique) ; A-C-E-F = 17 jours, donc E a 1 jour de marge. Avec +3 jours, A-C-E-F passe à 20 : la fin recule de 2 jours et ce chemin devient critique.',
      'A-B-D-F = 18 days (critical); A-C-E-F = 17 days, so E has 1 day of float. With +3 days, A-C-E-F becomes 20: the finish slips 2 days and that path turns critical.',
    ],
    {
      kind: 'network',
      title: { fr: 'Réseau d’activités (durées en jours)', en: 'Activity network (durations in days)' },
      nodes: [
        { id: 'A', dur: 4, x: 20, y: 95 },
        { id: 'B', dur: 6, x: 150, y: 25 },
        { id: 'C', dur: 3, x: 150, y: 165 },
        { id: 'D', dur: 5, x: 300, y: 25 },
        { id: 'E', dur: 7, x: 300, y: 165 },
        { id: 'F', dur: 3, x: 440, y: 95 },
      ],
      edges: [
        ['A', 'B'],
        ['A', 'C'],
        ['B', 'D'],
        ['C', 'E'],
        ['D', 'F'],
        ['E', 'F'],
      ],
    },
  ),
  q(
    'xi02',
    'process-08',
    'medium',
    [
      'Pour une activité critique : optimiste 6 jours, la plus probable 9 jours, pessimiste 24 jours. Avec la loi bêta (PERT), quelle durée attendue et quel écart-type communiquer ?',
      'For a critical activity: optimistic 6 days, most likely 9, pessimistic 24. Using the beta (PERT) distribution, which expected duration and standard deviation should you report?',
    ],
    [
      ['Durée 13 jours, écart-type 3 jours', 'Duration 13 days, standard deviation 3 days'],
      ['Durée 11 jours, écart-type 3 jours', 'Duration 11 days, standard deviation 3 days'],
      ['Durée 11 jours, écart-type 6 jours', 'Duration 11 days, standard deviation 6 days'],
      ['Durée 9 jours, écart-type 3 jours', 'Duration 9 days, standard deviation 3 days'],
    ],
    1,
    [
      '(6 + 4×9 + 24) / 6 = 11 jours ; écart-type = (24 − 6) / 6 = 3 jours. 13 jours correspond à la loi triangulaire, 9 à la seule valeur la plus probable.',
      '(6 + 4×9 + 24) / 6 = 11 days; standard deviation = (24 − 6) / 6 = 3 days. 13 is the triangular average and 9 only the most likely value.',
    ],
  ),
  q(
    'xi03',
    'process-06',
    'medium',
    [
      'BAC = 500 k€, EV = 200 k€, AC = 260 k€. Les hypothèses d’origine ne sont plus valables : l’équipe réestime le travail restant à 330 k€. Quelle est l’estimation à terminaison (EAC) ?',
      'BAC = €500k, EV = €200k, AC = €260k. The original assumptions no longer hold: the team re-estimates the remaining work at €330k. What is the estimate at completion (EAC)?',
    ],
    [
      ['650 k€', '€650k'],
      ['560 k€', '€560k'],
      ['590 k€', '€590k'],
      ['830 k€', '€830k'],
    ],
    2,
    [
      'Quand les hypothèses initiales tombent, on utilise une estimation ascendante : EAC = AC + ETC = 260 + 330 = 590 k€. 650 suppose que le CPI actuel persiste ; 560 que le reste se fera au budget.',
      'When initial assumptions fail, use a bottom-up estimate: EAC = AC + ETC = 260 + 330 = €590k. 650 assumes the current CPI persists; 560 assumes the remainder runs to budget.',
    ],
  ),
  q(
    'xi04',
    'process-09',
    'medium',
    [
      'D’après le tableau, comment résumer fidèlement l’état du projet au comité ?',
      'Based on the table, how should the project status be accurately summarized to the committee?',
    ],
    [
      ['En avance sur le calendrier et en dépassement de coûts', 'Ahead of schedule and over cost'],
      ['En retard sur le calendrier, mais sous le budget', 'Behind schedule, but under budget'],
      ['En retard et en dépassement de coûts', 'Behind schedule and over cost'],
      ['En avance et sous le budget, aucune action requise', 'Ahead and under budget, no action required'],
    ],
    1,
    [
      'SPI = 360/400 = 0,90 (retard) ; CPI = 360/300 = 1,20 (coûts favorables). Comparer AC à PV (300 < 400) ne suffit pas : c’est EV qui mesure le travail accompli.',
      'SPI = 360/400 = 0.90 (behind); CPI = 360/300 = 1.20 (favorable cost). Comparing AC with PV (300 < 400) is not enough: EV measures the work accomplished.',
    ],
    {
      kind: 'table',
      title: { fr: 'Valeur acquise à la date de contrôle (k€)', en: 'Earned value at the status date (k€)' },
      head: ['BAC', 'PV', 'EV', 'AC'],
      rows: [['800', '400', '360', '300']],
    },
  ),
  q(
    'xi05',
    'process-06',
    'hard',
    [
      'BAC = 600 k€, EV = 300 k€, AC = 360 k€. La direction exige de terminer dans le budget initial. Que signifie le TCPI obtenu ?',
      'BAC = €600k, EV = €300k, AC = €360k. Management requires finishing within the original budget. What does the resulting TCPI mean?',
    ],
    [
      ['1,25 : le reste doit être réalisé bien plus efficacement qu’à ce jour', '1.25: the remaining work must be far more efficient than so far'],
      ['0,83 : le reste peut être réalisé avec moins de rigueur qu’à ce jour', '0.83: the remaining work can be done less carefully than so far'],
      ['1,00 : le projet terminera exactement au budget sans effort particulier', '1.00: the project will end exactly on budget with no special effort'],
      ['1,20 : le dépassement final attendu est de 20 % du budget initial', '1.20: the expected final overrun is 20% of the original budget'],
    ],
    0,
    [
      'TCPI = (BAC − EV) / (BAC − AC) = 300/240 = 1,25, alors que le CPI actuel n’est que de 0,83. L’objectif est très improbable : il faut le dire et proposer des options.',
      'TCPI = (BAC − EV) / (BAC − AC) = 300/240 = 1.25, while current CPI is only 0.83. The target is very unlikely: say so and propose options.',
    ],
  ),
  q(
    'xi06',
    'process-09',
    'medium',
    [
      'Le débit chute et le délai de cycle s’allonge. Deux développeurs proposent de démarrer de nouveaux éléments pendant que les éléments bloqués attendent un éditeur. D’après le tableau, que privilégier ?',
      'Throughput is falling and cycle time is growing. Two developers propose starting new items while blocked items wait for a vendor. Based on the table, what should be prioritized?',
    ],
    [
      ['Relever la limite de travail en cours du développement à 6', 'Raise the development WIP limit to 6'],
      ['Débloquer les deux éléments ensemble, sans en tirer de nouveaux', 'Unblock the two items together, pulling nothing new'],
      ['Ajouter un testeur, car la colonne Test est presque vide', 'Add a tester, since the Test column is almost empty'],
      ['Laisser tirer de nouveaux éléments pour maintenir l’occupation', 'Let them pull new items to keep utilization up'],
    ],
    1,
    [
      'La colonne Développement dépasse sa limite (6 pour 4) à cause des blocages : on arrête de commencer et on finit. La colonne Test vide est un symptôme de ce goulot, pas un manque de testeurs.',
      'Development exceeds its limit (6 for 4) because of blockers: stop starting and start finishing. The empty Test column is a symptom of this bottleneck, not a lack of testers.',
    ],
    {
      kind: 'table',
      title: { fr: 'Tableau Kanban', en: 'Kanban board' },
      head: [{ fr: 'Colonne', en: 'Column' }, { fr: 'Limite', en: 'WIP limit' }, { fr: 'En cours', en: 'In progress' }, { fr: 'Bloqués', en: 'Blocked' }],
      rows: [
        [{ fr: 'Analyse', en: 'Analysis' }, '3', '2', '0'],
        [{ fr: 'Développement', en: 'Development' }, '4', '6', '2'],
        ['Test', '3', '1', '0'],
        [{ fr: 'Déploiement', en: 'Deployment' }, '2', '0', '0'],
      ],
    },
  ),
  q(
    'xi07',
    'process-07',
    'medium',
    [
      'Après un pilote, l’équipe a classé les anomalies par famille de causes (diagramme d’Ishikawa résumé dans le tableau). Quelle famille analyser en priorité ?',
      'After a pilot, the team classified defects by cause family (Ishikawa diagram summarized in the table). Which family should be analyzed first?',
    ],
    [
      ['Personnes', 'People'],
      ['Outils de test', 'Test tools'],
      ['Mesures', 'Measurements'],
      ['Méthodes', 'Methods'],
    ],
    3,
    [
      'La famille Méthodes concentre 23 des 40 anomalies : on y concentre l’analyse des causes racines. Un diagramme d’Ishikawa liste les causes possibles ; ce sont les données qui hiérarchisent.',
      'Methods account for 23 of the 40 defects: focus root-cause analysis there. An Ishikawa diagram lists possible causes; data does the ranking.',
    ],
    {
      kind: 'table',
      title: { fr: 'Anomalies après pilote par famille de causes', en: 'Post-pilot defects by cause family' },
      head: [{ fr: 'Famille', en: 'Family' }, { fr: 'Causes relevées', en: 'Causes noted' }, { fr: 'Anomalies', en: 'Defects' }],
      rows: [
        [{ fr: 'Méthodes', en: 'Methods' }, { fr: 'Critères ambigus, validation tardive', en: 'Ambiguous criteria, late validation' }, '23'],
        [{ fr: 'Personnes', en: 'People' }, { fr: 'Nouveaux arrivants', en: 'New joiners' }, '7'],
        [{ fr: 'Outils de test', en: 'Test tools' }, { fr: 'Automatisation partielle', en: 'Partial automation' }, '6'],
        [{ fr: 'Mesures', en: 'Measurements' }, { fr: 'Indicateurs tardifs', en: 'Late indicators' }, '4'],
      ],
    },
  ),
  q(
    'xi08',
    'process-09',
    'easy',
    [
      'Au jour 6 d’un sprint de 10 jours, que montre le graphique et quelle est la réaction appropriée ?',
      'On day 6 of a 10-day sprint, what does the chart show and what is the appropriate reaction?',
    ],
    [
      ['Le sprint est en avance : ajouter des éléments au sprint', 'The sprint is ahead: add items to the sprint'],
      ['Le rythme est conforme : continuer sans rien changer', 'Pace is on plan: carry on unchanged'],
      ['Le sprint est en retard : revoir avec l’équipe et le product owner ce qui peut être atteint', 'The sprint is behind: review with the team and product owner what can still be achieved'],
      ['Le sprint est en retard : prolonger sa durée jusqu’à épuisement du reste', 'The sprint is behind: extend it until nothing remains'],
    ],
    2,
    [
      'La courbe réelle (42) est au-dessus de l’idéale (24) : il reste plus de travail que prévu. On l’expose tôt et on ajuste le contenu ; la durée du sprint ne change pas.',
      'The actual curve (42) is above the ideal (24): more work remains than planned. Surface it early and adjust scope; the sprint length does not change.',
    ],
    {
      kind: 'line',
      title: { fr: 'Burndown du sprint (points restants)', en: 'Sprint burndown (remaining points)' },
      xLabels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
      xLabel: { fr: 'Jour', en: 'Day' },
      series: [
        { name: { fr: 'Idéal', en: 'Ideal' }, values: [60, 54, 48, 42, 36, 30, 24, 18, 12, 6, 0], dashed: true },
        { name: { fr: 'Réel', en: 'Actual' }, values: [60, 58, 55, 52, 49, 46, 42, null, null, null, null] },
      ],
    },
  ),

  // ═══════════════════ PROJETS D’IA & MESURE DE LA VALEUR ═══════════════════
  q(
    'xi09',
    'process-03',
    'medium',
    [
      'Avant de financer un assistant d’IA pour le support interne, le sponsor veut savoir s’il apportera une réelle valeur. Que présenter en priorité ?',
      'Before funding an AI assistant for internal support, the sponsor wants to know whether it will deliver real value. What should be presented first?',
    ],
    [
      ['Une démonstration des capacités les plus récentes de l’IA générative', 'A demonstration of the latest generative AI capabilities'],
      ['Une comparaison des fournisseurs de modèles disponibles sur le marché', 'A comparison of model providers available on the market'],
      ['L’estimation du temps économisé sur les demandes récurrentes', 'The estimated time saved on recurring requests'],
      ['La description détaillée de l’architecture technique envisagée', 'A detailed description of the proposed architecture'],
    ],
    2,
    [
      'La décision d’investissement porte sur le bénéfice pour l’organisation. Démonstrations, fournisseurs et architecture viennent après la justification de la valeur.',
      'The investment decision is about organizational benefit. Demos, vendors and architecture come after the value case.',
    ],
  ),
  q(
    'xi10',
    'process-07',
    'medium',
    [
      'Pendant la préparation des données d’un modèle d’IA, l’équipe découvre de nombreuses valeurs manquantes, incohérentes ou fausses. Quelle est la meilleure action ?',
      'While preparing data for an AI model, the team finds many missing, inconsistent or wrong values. What is the best action?',
    ],
    [
      ['Nettoyer et valider les données avant leur utilisation', 'Clean and validate the data before using it'],
      ['Entraîner le modèle puis corriger les données après les premiers essais', 'Train the model, then fix the data after the first trials'],
      ['Écarter toutes les lignes incomplètes sans analyse, pour tenir le calendrier', 'Drop every incomplete row without analysis, to keep the schedule'],
      ['Compenser les erreurs de données par des réglages du modèle', 'Offset data errors through model tuning'],
    ],
    0,
    [
      'La qualité des données conditionne celle du modèle : on la traite à la source et on rend visible l’impact sur le plan. Écarter sans analyse peut introduire un biais.',
      'Data quality bounds model quality: fix it at the source and make the schedule impact visible. Dropping rows without analysis can introduce bias.',
    ],
  ),
  q(
    'xi11',
    'business-02',
    'hard',
    [
      'Un modèle d’IA d’octroi de crédit servira dans cinq pays, mais ses données d’entraînement viennent presque toutes d’un seul. Que faire ?',
      'A credit-scoring AI model will serve five countries, but its training data comes almost entirely from one. What should be done?',
    ],
    [
      ['Déployer partout puis corriger selon les réclamations reçues', 'Deploy everywhere, then correct based on complaints'],
      ['Évaluer la représentativité des données et les compléter', 'Assess data representativeness and complete it'],
      ['Augmenter le volume de données du pays déjà majoritaire', 'Increase the data volume from the already dominant country'],
      ['Ajuster le seuil d’acceptation pays par pays sans toucher aux données', 'Tune the approval threshold per country without changing the data'],
    ],
    1,
    [
      'Un échantillon non représentatif produit des décisions biaisées et un risque de conformité. Plus de données du même pays ou un réglage de seuil ne corrigent pas le biais.',
      'An unrepresentative sample yields biased decisions and a compliance risk. More data from the same country or threshold tuning does not remove the bias.',
    ],
  ),
  q(
    'xi12',
    'business-07',
    'medium',
    [
      'Les essais d’une solution d’IA sont concluants, mais les responsables des opérations craignent qu’elle bouleverse leur travail. Quelle est la meilleure action ?',
      'Trials of an AI solution are successful, but operations managers fear it will disrupt their work. What is the best action?',
    ],
    [
      ['Reporter le déploiement tant que toutes les équipes ne l’ont pas approuvé', 'Postpone deployment until every team has approved it'],
      ['Retirer les modules les plus complexes pour changer le moins possible leurs habitudes', 'Remove the complex modules to change their habits as little as possible'],
      ['Poursuivre le déploiement selon le calendrier, les résultats techniques étant bons', 'Deploy on schedule since technical results are good'],
      ['Préparer avec eux, en ateliers, son intégration au travail', 'Plan its integration into their work with them, in workshops'],
    ],
    3,
    [
      'L’adoption se construit avec les utilisateurs. Attendre l’unanimité, amputer la solution ou ignorer la résistance compromettent la valeur.',
      'Adoption is built with users. Waiting for unanimity, cutting the solution or ignoring resistance all jeopardize value.',
    ],
  ),
  q(
    'xi13',
    'business-07',
    'medium',
    [
      'Tous les managers ont suivi la formation à une nouvelle méthode et la direction parle de succès. Qu’est-ce qui prouverait réellement l’adoption ?',
      'Every manager completed training on a new method and leadership calls it a success. What would really prove adoption?',
    ],
    [
      ['Le taux de satisfaction à l’issue des formations', 'The post-training satisfaction rate'],
      ['Des indicateurs d’usage réel suivis dans la durée', 'Real usage indicators tracked over time'],
      ['Le nombre total d’heures de formation dispensées', 'The total number of training hours delivered'],
      ['Les résultats au questionnaire de fin de formation', 'The scores on the end-of-training quiz'],
    ],
    1,
    [
      'La formation mesure une activité ou un acquis ; l’adoption se constate dans les comportements au travail, de façon durable.',
      'Training measures activity or knowledge; adoption shows in sustained on-the-job behavior.',
    ],
  ),
  q(
    'xi14',
    'process-03',
    'medium',
    [
      'Après la mise en production, l’équipe veut mesurer le plus fidèlement possible l’usage réel de chaque fonctionnalité. Quelle pratique choisir (dans le respect des règles de confidentialité) ?',
      'After go-live, the team wants the most accurate view of real feature usage. Which practice should it choose (while respecting privacy rules)?',
    ],
    [
      ['Envoyer un questionnaire demandant aux utilisateurs les fonctions qu’ils jugent utiles', 'Send a survey asking users which features they find useful'],
      ['Interviewer un échantillon d’utilisateurs sur leurs habitudes', 'Interview a sample of users about their habits'],
      ['Instrumenter le logiciel pour collecter automatiquement les données d’usage', 'Instrument the software to collect usage data automatically'],
      ['Ajouter un formulaire d’avis facultatif dans l’application', 'Add an optional feedback form inside the application'],
    ],
    2,
    [
      'La télémétrie observe ce que les gens font, pas ce qu’ils déclarent. Enquêtes et entretiens complètent en expliquant le pourquoi.',
      'Telemetry observes what people do, not what they report. Surveys and interviews complement it by explaining why.',
    ],
  ),

  // ═══════════════════ CONFORMITÉ & ENVIRONNEMENT ═══════════════════
  q(
    'xi15',
    'business-02',
    'hard',
    [
      'En cours de projet agile, l’équipe apprend qu’un tiers détient un brevet sur une solution très proche de celle en développement. Que faire en premier ?',
      'During an agile project, the team learns a third party holds a patent on a solution very close to the one being built. What should be done first?',
    ],
    [
      ['Poursuivre les itérations et traiter la question avant la mise en marché', 'Keep iterating and deal with it before market launch'],
      ['Faire analyser le brevet par des juristes spécialisés', 'Have specialist lawyers analyze the patent'],
      ['Annuler le projet pour éliminer tout risque de litige', 'Cancel the project to remove any litigation risk'],
      ['Demander aux développeurs de modifier légèrement la solution pour la différencier', 'Ask developers to tweak the solution slightly to differentiate it'],
    ],
    1,
    [
      'La portée d’un brevet est une question juridique : l’expertise fonde ensuite la décision (contourner, licencier, arrêter). Attendre, annuler ou bricoler sans avis expose le projet.',
      'Patent scope is a legal question: expert analysis then informs the decision (design around, license, stop). Waiting, cancelling or tweaking without advice exposes the project.',
    ],
  ),
  q(
    'xi16',
    'business-08',
    'medium',
    [
      'Un projet de longue durée pourrait être fortement touché par un projet de loi en discussion. Sélectionnez les DEUX premières actions.',
      'A long project could be strongly affected by a bill under debate. Select the TWO first actions.',
    ],
    [
      ['Analyser les impacts potentiels avec des experts du domaine', 'Analyze potential impacts with subject matter experts'],
      ['Soumettre immédiatement une demande de changement au comité', 'Immediately submit a change request to the board'],
      ['Identifier et évaluer les risques associés avec l’équipe', 'Identify and assess the related risks with the team'],
      ['Demander un budget supplémentaire pour augmenter la réserve', 'Request extra budget to increase the reserve'],
      ['Attendre le vote avant d’entreprendre quoi que ce soit', 'Wait for the vote before doing anything'],
    ],
    [0, 2],
    [
      'Tant que la loi n’est pas adoptée, c’est une incertitude : on l’analyse et on l’évalue. Changer le plan ou le budget est prématuré, attendre est imprudent.',
      'Until the bill passes, it is an uncertainty: analyze and assess it. Changing plan or budget is premature, and waiting is imprudent.',
    ],
  ),
  q(
    'xi17',
    'business-02',
    'hard',
    [
      'Mise en production dans 4 semaines. Une règle sur le consentement des patients s’appliquera dans 6 semaines. Le product owner veut livrer comme prévu et traiter le sujet « plus tard ». Que fait le chef de projet ?',
      'Release is in 4 weeks. A patient-consent rule applies in 6 weeks. The product owner wants to ship as planned and handle it “later”. What does the project manager do?',
    ],
    [
      ['Soutenir le product owner : la règle ne s’applique pas encore à la date de livraison', 'Back the product owner: the rule does not apply yet at release'],
      ['Suspendre la mise en production jusqu’à validation complète par le service juridique', 'Halt the release until legal has fully validated it'],
      ['Analyser l’impact avec la conformité et le PO, puis replanifier', 'Analyze impact with compliance and the PO, then replan'],
      ['Escalader aussitôt au comité de pilotage sans analyse préalable', 'Escalate immediately to the steering committee without analysis'],
    ],
    2,
    [
      'On réunit les compétences, on mesure l’impact et on planifie la conformité avant l’échéance. Ignorer, bloquer ou escalader sans éléments sont prématurés.',
      'Bring the right expertise, size the impact and plan compliance before the deadline. Ignoring, blocking or escalating without facts is premature.',
    ],
  ),
  q(
    'xi18',
    'business-02',
    'medium',
    [
      'Un audit montre que deux livrables déjà remis au client ne respectent pas une norme de sécurité obligatoire. Le client ne s’en est pas aperçu. Que faire ?',
      'An audit shows two deliverables already handed to the client breach a mandatory safety standard. The client has not noticed. What should be done?',
    ],
    [
      ['Corriger discrètement lors de la prochaine maintenance prévue', 'Fix it quietly during the next scheduled maintenance'],
      ['Informer sans délai le sponsor et le client, puis corriger', 'Promptly inform sponsor and client, then correct'],
      ['Demander au PMO d’accorder une dérogation interne', 'Ask the PMO to grant an internal waiver'],
      ['Documenter l’écart et attendre une éventuelle réclamation', 'Record the gap and wait for a possible complaint'],
    ],
    1,
    [
      'Sécurité et honnêteté ne se négocient pas : transparence immédiate et correction. Aucune dérogation interne ne remplace une obligation légale.',
      'Safety and honesty are not negotiable: immediate transparency and correction. No internal waiver overrides a legal obligation.',
    ],
  ),
  q(
    'xi19',
    'business-02',
    'medium',
    [
      'Pendant la définition du MVP, des membres veulent écarter des exigences réglementaires obligatoires pour livrer plus tôt. Que fait le chef de projet ?',
      'While defining the MVP, some members want to leave out mandatory regulatory requirements to ship sooner. What does the project manager do?',
    ],
    [
      ['Obtenir l’engagement de l’équipe à les inclure dans le MVP', 'Secure the team’s commitment to include them in the MVP'],
      ['Les reporter à la deuxième version, après les premiers retours des utilisateurs', 'Defer them to the second release, after initial user feedback'],
      ['Demander au sponsor d’accepter formellement le risque de non-conformité', 'Ask the sponsor to formally accept the non-compliance risk'],
      ['Limiter le MVP aux seules fonctionnalités demandées par les utilisateurs', 'Limit the MVP to features requested by users'],
    ],
    0,
    [
      'Un produit non conforme n’est pas « viable ». L’obligation légale fait partie du minimum, quitte à retirer d’autres fonctions.',
      'A non-compliant product is not “viable”. Legal obligations belong to the minimum, even if other features are cut.',
    ],
  ),
  q(
    'xi20',
    'business-05',
    'hard',
    [
      'Des risques que personne n’avait identifiés se matérialisent et pèsent lourdement sur le budget d’un projet prédictif. Sélectionnez les DEUX actions appropriées.',
      'Risks nobody had identified materialize and weigh heavily on a predictive project’s budget. Select the TWO appropriate actions.',
    ],
    [
      ['Appliquer les réponses planifiées pour les risques déjà inscrits au registre', 'Apply the responses planned for risks already in the register'],
      ['Demander à mobiliser la réserve de management selon la gouvernance', 'Request use of the management reserve per governance'],
      ['Prélever sans autorisation sur la référence des coûts d’autres lots', 'Take funds from other packages’ cost baseline without approval'],
      ['Traiter les effets sur budget et référence par la maîtrise intégrée des changements', 'Handle budget and baseline effects through integrated change control'],
      ['Revoir les taux de change comme principale action corrective', 'Review exchange rates as the main corrective action'],
    ],
    [1, 3],
    [
      'Les « inconnus inconnus » relèvent de la réserve de management, détenue hors référence : son usage s’autorise puis se reflète par la maîtrise des changements.',
      'Unknown unknowns fall under the management reserve, held outside the baseline: its use is authorized, then reflected through change control.',
    ],
  ),

  // ═══════════════════ APPROVISIONNEMENTS ═══════════════════
  q(
    'xi21',
    'process-05',
    'medium',
    [
      'Un nouveau fournisseur exige 50 % d’avance sur une commande de 120 k€, sans aucune garantie en cas de défaillance. Que faire ?',
      'A new supplier demands a 50% advance on a €120k order, with no guarantee if it fails. What should be done?',
    ],
    [
      ['Payer l’avance pour ne pas perdre le créneau de fabrication', 'Pay the advance so as not to lose the production slot'],
      ['Refuser par principe tout paiement avant la livraison complète', 'Refuse on principle any payment before full delivery'],
      ['Exiger une garantie de restitution de l’acompte avant tout paiement', 'Require an advance payment guarantee before paying'],
      ['Régler la moitié de l’avance demandée pour partager le risque', 'Pay half the requested advance to share the risk'],
    ],
    2,
    [
      'La garantie de restitution protège les fonds si le fournisseur n’exécute pas. Payer, même en partie, laisse le risque entier ; refuser toute avance peut être inutilement rigide.',
      'An advance payment guarantee protects funds if the supplier fails to perform. Paying, even partly, leaves the risk; refusing any advance can be needlessly rigid.',
    ],
  ),
  q(
    'xi22',
    'process-05',
    'hard',
    [
      'Sous contrat forfaitaire, un prestataire annonce 3 semaines de retard, dû selon lui à un changement de spécification demandé par e-mail par un architecte de votre équipe. Que faire en premier ?',
      'Under a fixed-price contract, a vendor announces a 3-week delay, caused, it says, by a specification change an architect on your team requested by email. What should be done first?',
    ],
    [
      ['Mettre le prestataire en demeure et exiger un rattrapage à ses frais', 'Serve formal notice and require recovery at its expense'],
      ['Soumettre une demande de changement pour décaler la référence d’échéancier', 'Submit a change request to shift the schedule baseline'],
      ['Compresser les activités suivantes pour absorber le retard annoncé', 'Compress later activities to absorb the announced delay'],
      ['Vérifier avec les achats si cet e-mail engage le contrat', 'Check with procurement whether that email binds the contract'],
    ],
    3,
    [
      'Avant d’imputer le retard ou de changer le plan, on établit les droits de chacun : le contrat définit qui peut modifier et sous quelle forme.',
      'Before assigning blame or changing the plan, establish each party’s rights: the contract defines who may change what, and how.',
    ],
  ),
  q(
    'xi23',
    'process-05',
    'easy',
    [
      'Pour un besoin complexe, vous voulez que des fournisseurs proposent une solution technique et son prix. Quel document émettre ?',
      'For a complex need, you want suppliers to propose a technical solution and its price. Which document do you issue?',
    ],
    [
      ['Une demande d’information (RFI)', 'A request for information (RFI)'],
      ['Une demande de proposition (RFP)', 'A request for proposal (RFP)'],
      ['Une demande de prix (RFQ)', 'A request for quotation (RFQ)'],
      ['Un bon de commande', 'A purchase order'],
    ],
    1,
    [
      'La RFP sollicite une solution et un prix ; la RFI explore le marché ; la RFQ chiffre un besoin déjà bien défini ; le bon de commande engage l’achat.',
      'An RFP seeks a solution and price; an RFI explores the market; an RFQ prices a well-defined need; a purchase order commits the purchase.',
    ],
  ),
  q(
    'xi24',
    'process-05',
    'hard',
    [
      'L’organisation passe à l’agile, mais un contrat forfaitaire fondé sur les exigences initiales génère avenants et conflits car les priorités changent sans cesse. Que recommander ?',
      'The organization moves to agile, but a fixed-price contract based on initial requirements keeps causing amendments and disputes as priorities change. What should be recommended?',
    ],
    [
      ['Renégocier un cadre adaptatif, comme la régie plafonnée', 'Renegotiate an adaptive model, such as capped time and materials'],
      ['Demander davantage de budget pour poursuivre avec le même contrat', 'Ask for more budget and continue under the same contract'],
      ['Geler les priorités jusqu’au terme du contrat pour supprimer les avenants', 'Freeze priorities until contract end to avoid amendments'],
      ['Attendre la prochaine revue de phase pour signaler la difficulté', 'Wait for the next phase review to report the difficulty'],
    ],
    0,
    [
      'Le type de contrat doit correspondre à l’incertitude du périmètre. Un cadre en régie avec plafond conserve un contrôle des coûts tout en permettant de reprioriser.',
      'Contract type must match scope uncertainty. A capped time-and-materials model keeps cost control while allowing reprioritization.',
    ],
  ),

  // ═══════════════════ GOUVERNANCE, CHANGEMENTS & CLÔTURE ═══════════════════
  q(
    'xi25',
    'business-01',
    'medium',
    [
      'Le portefeuille suspend les projets qui ne servent plus la stratégie, dont le vôtre, déjà bien avancé. Quel argument peut justifier sa poursuite ?',
      'The portfolio office suspends projects no longer serving strategy, including yours, already well advanced. What can justify continuing it?',
    ],
    [
      ['Le montant déjà dépensé, qui serait perdu en cas d’arrêt', 'The money already spent, which would be lost if stopped'],
      ['La démonstration de sa contribution aux objectifs stratégiques', 'Evidence of its contribution to strategic objectives'],
      ['La motivation de l’équipe et le travail déjà accompli à ce jour', 'The team’s motivation and the work done so far'],
      ['Une charte réécrite pour employer le vocabulaire de la stratégie', 'A charter rewritten using strategy vocabulary'],
    ],
    1,
    [
      'La décision de portefeuille porte sur la valeur future et l’alignement. Les coûts irrécupérables ne justifient rien, et reformuler la charte ne change pas la contribution réelle.',
      'Portfolio decisions rest on future value and alignment. Sunk costs justify nothing, and rewording the charter does not change the actual contribution.',
    ],
  ),
  q(
    'xi26',
    'business-01',
    'medium',
    [
      'La méthode interne impose 40 documents, mais votre projet dure trois semaines avec deux personnes. Que faire ?',
      'The internal method requires 40 documents, but your project lasts three weeks with two people. What should you do?',
    ],
    [
      ['Appliquer l’intégralité de la méthode, puisqu’elle est obligatoire', 'Apply the whole method since it is mandatory'],
      ['Écarter la méthode pour consacrer le temps au travail utile', 'Set the method aside to spend time on useful work'],
      ['Convenir avec le PMO d’un formalisme adapté à la taille du projet', 'Agree with the PMO on documentation tailored to project size'],
      ['Demander au sponsor une exemption complète de toute gouvernance', 'Ask the sponsor for a full exemption from governance'],
    ],
    2,
    [
      'L’adaptation (tailoring) est attendue, mais se fait en accord avec l’instance qui porte la méthode, ni en l’ignorant ni en la subissant.',
      'Tailoring is expected, but agreed with the body that owns the method, neither ignoring it nor suffering it.',
    ],
  ),
  q(
    'xi27',
    'business-01',
    'easy',
    [
      'Un problème dépasse votre autorité et personne ne sait à qui l’escalader ni dans quel délai. Où cela aurait-il dû être défini ?',
      'An issue exceeds your authority and nobody knows whom to escalate to or how fast. Where should this have been defined?',
    ],
    [
      ['Dans le journal des problèmes', 'In the issue log'],
      ['Dans la matrice des responsabilités des activités', 'In the activity responsibility matrix'],
      ['Dans le registre des parties prenantes', 'In the stakeholder register'],
      ['Dans le plan de management (gouvernance)', 'In the management plan (governance)'],
    ],
    3,
    [
      'Les seuils et chemins d’escalade sont des règles de gouvernance établies à la planification ; le journal ne fait que suivre les problèmes.',
      'Escalation thresholds and paths are governance rules set during planning; the log only tracks issues.',
    ],
  ),
  q(
    'xi28',
    'business-03',
    'medium',
    [
      'Le comité des changements rejette la demande d’un directeur influent, qui insiste ensuite auprès de vous. Que faire ?',
      'The change board rejects a request from an influential director, who then keeps pressing you. What should you do?',
    ],
    [
      ['Représenter la même demande à chaque réunion du comité', 'Resubmit the same request at every board meeting'],
      ['Lui expliquer la décision et ses motifs, puis la consigner', 'Explain the decision and its reasons, and record it'],
      ['Intégrer discrètement une partie de la demande pour apaiser la relation', 'Quietly include part of the request to ease the relationship'],
      ['L’inviter à obtenir directement une dérogation auprès du sponsor', 'Invite them to get a waiver directly from the sponsor'],
    ],
    1,
    [
      'Le processus décide ; le chef de projet communique et trace. Une demande ne se représente qu’avec des éléments nouveaux, et rien ne s’ajoute en contournant.',
      'The process decides; the project manager communicates and records. A request returns only with new facts, and nothing is added by bypassing.',
    ],
  ),
  q(
    'xi29',
    'business-03',
    'medium',
    [
      'Cinq demandes de changement arrivent la même semaine sur un projet déjà menacé de retard. Quelle est la meilleure action ?',
      'Five change requests arrive the same week on a project already at risk of delay. What is the best action?',
    ],
    [
      ['Évaluer leur impact cumulé avant de les présenter au comité', 'Assess their combined impact before taking them to the board'],
      ['Les traiter une par une, strictement dans leur ordre d’arrivée', 'Handle them one by one, strictly in order of arrival'],
      ['Les refuser toutes afin de protéger la date de fin', 'Reject them all to protect the end date'],
      ['Les accepter et ajouter une réserve de délai pour compenser', 'Accept them and add schedule reserve to compensate'],
    ],
    0,
    [
      'Des changements se cumulent et interagissent : la décision doit voir l’effet d’ensemble. Refuser ou accepter en bloc court-circuite la gouvernance.',
      'Changes accumulate and interact: the decision must see the combined effect. Blanket rejection or acceptance bypasses governance.',
    ],
  ),
  q(
    'xi30',
    'business-03',
    'hard',
    [
      'Un sous-traitant a modifié des spécifications sans demande de changement ni information. L’impact sur coût et qualité paraît nul. Que faire ?',
      'A subcontractor changed specifications without a change request or notice. The cost and quality impact appears nil. What should be done?',
    ],
    [
      ['Ne rien faire de plus, puisque l’analyse ne révèle aucun impact', 'Do nothing more since analysis shows no impact'],
      ['Mettre à jour les spécifications pour qu’elles reflètent le réel', 'Update the specifications to reflect reality'],
      ['Les régulariser par la maîtrise des changements', 'Regularize them through change control'],
      ['Résilier le contrat pour dissuader toute récidive', 'Terminate the contract to deter any repeat'],
    ],
    2,
    [
      'Un changement non autorisé doit être régularisé (accepté ou annulé) et le processus rappelé, même sans impact apparent. Aligner la documentation en silence valide la dérive.',
      'An unauthorized change must be regularized (accepted or reverted) and the process restated, even with no apparent impact. Silently updating documents legitimizes drift.',
    ],
  ),
  q(
    'xi31',
    'process-10',
    'medium',
    [
      'À la clôture, des documents du projet contiennent des données confidentielles du client. Que faire ?',
      'At closure, some project documents contain confidential client data. What should be done?',
    ],
    [
      ['Les supprimer tous immédiatement pour éliminer le risque de fuite', 'Delete them all immediately to remove any leak risk'],
      ['Les archiver selon la politique de conservation et le contrat', 'Archive them according to retention policy and contract'],
      ['Les laisser sur l’espace partagé de l’équipe pour référence future', 'Leave them on the team share for future reference'],
      ['Les distribuer aux membres de l’équipe qui les ont rédigés', 'Hand them to the team members who wrote them'],
    ],
    1,
    [
      'La clôture applique les règles d’archivage, d’accès et de destruction prévues. Détruire sans règle peut violer une obligation de conservation.',
      'Closure applies the planned archiving, access and destruction rules. Deleting arbitrarily may breach a retention duty.',
    ],
  ),

  // ═══════════════════ PÉRIMÈTRE, ÉCHÉANCIER & RESSOURCES ═══════════════════
  q(
    'xi32',
    'process-02',
    'easy',
    [
      'En reprenant un projet, vous cherchez la description détaillée, les critères et les responsables de chaque lot de travail. Que consulter ?',
      'Taking over a project, you look for the detailed description, criteria and owner of each work package. What do you consult?',
    ],
    [
      ['La charte du projet', 'The project charter'],
      ['La matrice de traçabilité des exigences', 'The requirements traceability matrix'],
      ['Le document des exigences métier', 'The business requirements document'],
      ['Le dictionnaire de la structure de découpage (WBS)', 'The WBS dictionary'],
    ],
    3,
    [
      'Le dictionnaire de la WBS détaille chaque élément ; la traçabilité relie les exigences aux livrables ; la charte reste au niveau macro.',
      'The WBS dictionary details each element; traceability links requirements to deliverables; the charter stays high level.',
    ],
  ),
  q(
    'xi33',
    'process-02',
    'medium',
    [
      'Pour une application inédite, les futurs utilisateurs répondent : « Nous saurons quand nous le verrons. » Quelle technique de recueil privilégier ?',
      'For a brand-new application, future users say: “We’ll know it when we see it.” Which elicitation technique fits best?',
    ],
    [
      ['Le prototypage', 'Prototyping'],
      ['Des entretiens individuels plus approfondis', 'Deeper one-to-one interviews'],
      ['Des questionnaires détaillés', 'Detailed questionnaires'],
      ['L’analyse des documents existants', 'Analysis of existing documents'],
    ],
    0,
    [
      'Quand le besoin ne peut pas s’exprimer abstraitement, un objet à manipuler le fait émerger. Les autres techniques supposent que les gens savent déjà le décrire.',
      'When needs cannot be stated abstractly, something tangible draws them out. The other techniques assume people can already describe them.',
    ],
  ),
  q(
    'xi34',
    'process-02',
    'medium',
    [
      'Sans surcoût, vous livrez des équipements dotés d’une technologie plus récente que celle demandée. Le client les refuse. Qu’auriez-vous dû faire ?',
      'At no extra cost, you deliver equipment with newer technology than requested. The client rejects it. What should you have done?',
    ],
    [
      ['Renforcer les inspections qualité avant l’expédition', 'Strengthen quality inspections before shipping'],
      ['Respecter les exigences convenues ou soumettre l’évolution pour approbation', 'Meet agreed requirements or submit the change for approval'],
      ['Documenter les revues techniques de la nouvelle technologie', 'Document technical reviews of the new technology'],
      ['Présenter les avantages de la nouveauté au moment de la livraison finale', 'Present the benefits of the novelty at final delivery'],
    ],
    1,
    [
      'Ajouter du non-demandé (gold plating) est une dérive de périmètre, même gratuite : le client juge la conformité à ce qu’il a approuvé.',
      'Adding the unrequested (gold plating) is scope creep, even when free: the client judges conformance to what was approved.',
    ],
  ),
  q(
    'xi35',
    'process-03',
    'hard',
    [
      'Toutes les spécifications sont respectées, mais le product owner affirme que le produit n’apporte pas la valeur attendue. Que faire ?',
      'All specifications are met, yet the product owner says the product does not deliver the expected value. What should be done?',
    ],
    [
      ['Montrer au product owner la preuve de conformité et clore le point', 'Show the product owner proof of conformance and close the point'],
      ['Reprioriser le backlog et demander à l’équipe de corriger les écarts', 'Reprioritize the backlog and ask the team to fix the gaps'],
      ['Revoir avec lui les bénéfices visés et leurs mesures', 'Review the targeted benefits and their measures with them'],
      ['Proposer l’arrêt du projet, qui ne produit plus de bénéfices', 'Propose stopping a project that no longer yields benefits'],
    ],
    2,
    [
      'Conformité et valeur sont distinctes : on revient aux bénéfices visés pour comprendre l’écart avant d’agir sur le backlog ou sur le projet.',
      'Conformance and value differ: return to the targeted benefits to understand the gap before acting on the backlog or the project.',
    ],
  ),
  q(
    'xi36',
    'process-08',
    'medium',
    [
      'Le client impose une date de livraison avant même que l’échéancier existe. Que faire ?',
      'The client imposes a delivery date before any schedule exists. What should you do?',
    ],
    [
      ['Accepter la date et demander à l’équipe de s’organiser en conséquence', 'Accept the date and ask the team to organize around it'],
      ['Bâtir l’échéancier, confronter la date et proposer des options', 'Build the schedule, compare it to the date and offer options'],
      ['Refuser toute discussion tant que le plan complet n’est pas approuvé', 'Refuse to discuss until the full plan is approved'],
      ['Ajouter une marge de sécurité à la date imposée sans le dire', 'Quietly add a safety margin to the imposed date'],
    ],
    1,
    [
      'La réponse se fonde sur une analyse, puis sur des compromis explicites (périmètre, ressources, risques) à arbitrer avec le client.',
      'The answer rests on analysis, then explicit trade-offs (scope, resources, risk) agreed with the client.',
    ],
  ),
  q(
    'xi37',
    'process-04',
    'medium',
    [
      'Un projet hybride compte trois modules, dont deux requièrent l’unique expert en apprentissage automatique, occupé ailleurs encore quelques semaines. Que faire ?',
      'A hybrid project has three modules, two needing the only machine-learning expert, busy elsewhere for a few more weeks. What should be done?',
    ],
    [
      ['Reporter le démarrage de tout le projet jusqu’à sa disponibilité', 'Delay the whole project until they are available'],
      ['Exiger que ce projet passe avant l’autre, car il concerne un client', 'Demand priority over the other project since it is client work'],
      ['Recruter immédiatement un expert externe pour la durée du projet', 'Immediately hire an external expert for the whole project'],
      ['Planifier par itérations en commençant par le module sans cet expert', 'Plan iteratively, starting with the module that does not need them'],
    ],
    3,
    [
      'Ordonnancer selon les contraintes de ressources permet de livrer de la valeur tout de suite. Attendre, forcer la priorité ou recruter sont coûteux avant d’avoir exploité cette option.',
      'Sequencing around resource constraints delivers value now. Waiting, forcing priority or hiring is costly before using that option.',
    ],
  ),

  // ═══════════════════ ÉQUIPE & PARTIES PRENANTES ═══════════════════
  q(
    'xi38',
    'people-02',
    'hard',
    [
      'Deux responsables fonctionnels se disputent une ressource. Vos deux médiations ont échoué et le chemin critique est touché. Que faire ?',
      'Two functional managers fight over a resource. Your two mediations failed and the critical path is affected. What should you do?',
    ],
    [
      ['Organiser une nouvelle médiation avec les ressources humaines', 'Hold another mediation with human resources'],
      ['Escalader au sponsor en présentant l’impact chiffré', 'Escalate to the sponsor with the quantified impact'],
      ['Décider vous-même de l’affectation pour débloquer la situation', 'Decide the assignment yourself to unblock things'],
      ['Partager la ressource à parts égales entre les deux équipes', 'Split the resource equally between the two teams'],
    ],
    1,
    [
      'La résolution directe a été tentée et la décision dépasse votre autorité : on escalade avec des faits. Un partage arbitraire ne protège pas le chemin critique.',
      'Direct resolution was tried and the decision exceeds your authority: escalate with facts. An arbitrary split does not protect the critical path.',
    ],
  ),
  q(
    'xi39',
    'people-04',
    'easy',
    [
      'Un membre habituellement performant est silencieux et irritable depuis une semaine. Quelle est la meilleure action ?',
      'A usually strong performer has been quiet and irritable for a week. What is the best action?',
    ],
    [
      ['Alerter sans attendre les ressources humaines', 'Alert human resources right away'],
      ['Aborder son comportement devant l’équipe au daily', 'Raise the behaviour in front of the team at the daily'],
      ['Lui proposer un échange individuel et l’écouter', 'Offer a one-to-one conversation and listen'],
      ['Alléger ses tâches sans lui en parler pour éviter la gêne', 'Lighten the workload without mentioning it, to avoid awkwardness'],
    ],
    2,
    [
      'L’intelligence émotionnelle commence par un échange privé et bienveillant, avant toute conclusion ou mesure.',
      'Emotional intelligence starts with a private, supportive conversation, before any conclusion or action.',
    ],
  ),
  q(
    'xi40',
    'people-07',
    'medium',
    [
      'Un product owner à fort potentiel communique mal avec les parties prenantes. Comment l’aider à progresser pendant le projet ?',
      'A high-potential product owner communicates poorly with stakeholders. How can you help them grow during the project?',
    ],
    [
      ['Lui conseiller d’attendre la prochaine formation à la communication assertive', 'Advise waiting for the next assertive-communication course'],
      ['Lui recommander des articles sur les techniques de présentation', 'Recommend articles on presentation techniques'],
      ['Lui confier la présentation de revues, avec préparation et feedback', 'Let them present reviews, with preparation and feedback'],
      ['Présenter à sa place pour sécuriser la relation avec les parties prenantes', 'Present instead of them to protect stakeholder relations'],
    ],
    2,
    [
      'La compétence se développe par la pratique accompagnée. Lecture et formation aident, mais présenter à sa place bloque l’apprentissage.',
      'Skill grows through supported practice. Reading and training help, but presenting for them blocks learning.',
    ],
  ),
  q(
    'xi41',
    'people-04',
    'medium',
    [
      'Une nouvelle recrue à mobilité réduite rejoint l’équipe Scrum et certains s’interrogent sur l’organisation à adopter. Que fait le Scrum Master ?',
      'A new member with reduced mobility joins the Scrum team and some wonder how to organize. What does the Scrum Master do?',
    ],
    [
      ['Mettre à jour la charte d’équipe selon les bonnes pratiques d’accessibilité', 'Update the team charter using accessibility good practice'],
      ['Définir lui-même les aménagements pour ne pas mettre la personne mal à l’aise', 'Define adjustments himself to avoid making the person uncomfortable'],
      ['Convenir des aménagements avec la personne et l’équipe', 'Agree the adjustments with the person and the team'],
      ['Rédiger un plan de communication spécifique à son intention', 'Write a dedicated communication plan for them'],
    ],
    2,
    [
      'Les besoins s’identifient avec la personne concernée, puis se traduisent en accords d’équipe. Décider à sa place est paternaliste.',
      'Needs are identified with the person concerned, then turned into team agreements. Deciding for them is paternalistic.',
    ],
  ),
  q(
    'xi42',
    'people-06',
    'hard',
    [
      'Très impliquée au début, une partie prenante clé se désengage puis rejette une fonctionnalité déjà présentée. Qu’aurait-il fallu faire ?',
      'Highly involved at first, a key stakeholder drifts away and then rejects an already demonstrated feature. What should have been done?',
    ],
    [
      ['Suivre l’évolution de son engagement et de ses attentes, et réagir', 'Monitor the shift in engagement and expectations, and act on it'],
      ['Documenter la vision et les objectifs dès le démarrage du projet', 'Document vision and objectives at project kickoff'],
      ['Lui envoyer systématiquement les comptes rendus de chaque itération', 'Systematically send them every iteration report'],
      ['Obtenir sa signature sur toutes les exigences avant de développer', 'Get their signature on all requirements before building'],
    ],
    0,
    [
      'L’engagement se surveille dans la durée : un désengagement est un signal à traiter. Documents, envois et signatures ne le détectent pas.',
      'Engagement must be monitored over time: disengagement is a signal to address. Documents, mailings and signatures do not detect it.',
    ],
  ),
  q(
    'xi43',
    'people-06',
    'easy',
    [
      'Le client croit que le produit minimum viable livré le mois prochain sera le produit final. Que faire ?',
      'The client believes next month’s minimum viable product will be the final product. What should be done?',
    ],
    [
      ['Ajouter des fonctionnalités au MVP pour qu’il paraisse plus complet', 'Add features to the MVP so it looks more complete'],
      ['Laisser la livraison montrer d’elle-même la démarche', 'Let the delivery itself show the approach'],
      ['Clarifier avec lui le contenu du MVP et la feuille de route', 'Clarify the MVP content and roadmap with the client'],
      ['Demander à l’équipe de développement de lui expliquer l’architecture', 'Ask developers to explain the architecture to the client'],
    ],
    2,
    [
      'Une attente erronée se corrige tôt et explicitement. Attendre la livraison garantit la déception.',
      'A mistaken expectation is corrected early and explicitly. Waiting for delivery guarantees disappointment.',
    ],
  ),
  q(
    'xi44',
    'people-08',
    'medium',
    [
      'Un changement de date urgent doit être connu de 40 parties prenantes avant demain. Quelle communication choisir ?',
      'An urgent date change must reach 40 stakeholders before tomorrow. Which communication should you choose?',
    ],
    [
      ['Une réunion réunissant les 40 personnes dès demain matin', 'A meeting with all 40 people tomorrow morning'],
      ['Un message envoyé (push), avec accusé de réception des personnes clés', 'A push message, with acknowledgement from key people'],
      ['Une mise à jour dans l’espace documentaire du projet', 'An update in the project document repository'],
      ['Un appel individuel à chacune des 40 personnes', 'An individual call to each of the 40 people'],
    ],
    1,
    [
      'Le push atteint vite un large groupe ; la confirmation des acteurs clés vérifie la réception. Le pull ne garantit rien, réunions et appels sont disproportionnés.',
      'Push reaches a large group fast; key acknowledgements verify receipt. Pull guarantees nothing, and meetings or calls are disproportionate.',
    ],
  ),
  q(
    'xi45',
    'people-08',
    'medium',
    [
      'Le plan de communication prévoit l’e-mail, mais le product owner préfère un autre outil déjà approuvé par l’organisation, et l’équipe est d’accord. Que faire ?',
      'The communications plan specifies email, but the product owner prefers another tool already approved by the organization, and the team agrees. What should be done?',
    ],
    [
      ['Maintenir l’e-mail pour ne pas modifier un document approuvé', 'Keep email so as not to modify an approved document'],
      ['Utiliser le nouvel outil sans toucher au plan, pour gagner du temps', 'Use the new tool without touching the plan, to save time'],
      ['Demander au sponsor de choisir l’outil de communication', 'Ask the sponsor to choose the communication tool'],
      ['Mettre à jour le plan de communication et en informer les intéressés', 'Update the communications plan and tell those concerned'],
    ],
    3,
    [
      'Le plan est vivant : on l’adapte quand le besoin évolue, puis on communique la mise à jour. L’ignorer crée de la confusion.',
      'The plan is a living document: adapt it when needs change, then communicate the update. Ignoring it creates confusion.',
    ],
  ),
  q(
    'xi46',
    'process-01',
    'hard',
    [
      'Cinq équipes agiles se disent chacune en bonne voie, mais l’intégration du produit échoue. Sélectionnez les DEUX mesures qui auraient le mieux évité cela.',
      'Five agile teams each report being on track, but product integration fails. Select the TWO measures that would best have prevented this.',
    ],
    [
      ['Une synchronisation régulière entre équipes sur les dépendances (Scrum of Scrums)', 'Regular cross-team synchronization on dependencies (Scrum of Scrums)'],
      ['Une équipe de test dédiée qui vérifie tout à la fin de la version', 'A dedicated test team checking everything at release end'],
      ['Une intégration continue des travaux de toutes les équipes', 'Continuous integration of all teams’ work'],
      ['Des rapports d’avancement hebdomadaires plus détaillés par équipe', 'More detailed weekly status reports per team'],
      ['Des objectifs individuels de vélocité pour chaque équipe', 'Individual velocity targets for each team'],
    ],
    [0, 2],
    [
      'La coordination rend les dépendances visibles et l’intégration continue révèle les défauts tôt. Tests finaux, rapports et objectifs locaux ne traitent pas l’intégration en cours de route.',
      'Coordination exposes dependencies and continuous integration reveals defects early. Final testing, reports and local targets do not address integration along the way.',
    ],
  ),
  q(
    'xi47',
    'business-07',
    'medium',
    [
      'Dès le début d’une transformation agile, des services résistent : tout va trop vite pour eux. Qu’aurait-il fallu faire au démarrage ?',
      'Early in an agile transformation, departments resist: it is all too fast for them. What should have been done at the start?',
    ],
    [
      ['Diffuser plus largement la charte du projet', 'Circulate the project charter more widely'],
      ['Évaluer la culture et la capacité à changer', 'Assess culture and capacity for change'],
      ['Communiquer l’échéancier détaillé à tous les services concernés', 'Share the detailed schedule with all affected departments'],
      ['Rendre la nouvelle méthode obligatoire par une note de la direction', 'Mandate the new method through a leadership memo'],
    ],
    1,
    [
      'Une évaluation de la culture et de la préparation permet d’ajuster rythme et accompagnement. Diffuser ou imposer n’installe pas l’adhésion.',
      'A culture and readiness assessment lets you set pace and support. Circulating or mandating does not build buy-in.',
    ],
  ),
  q(
    'xi48',
    'business-04',
    'medium',
    [
      'Sélectionnez les TROIS situations qui constituent des obstacles justifiant l’intervention du Scrum Master.',
      'Select the THREE situations that are impediments warranting the Scrum Master’s intervention.',
    ],
    [
      ['Une limite technique empêche l’équipe d’atteindre l’objectif du sprint', 'A technical limitation prevents the team from meeting the sprint goal'],
      ['Un développeur travaille sur une story visible au tableau et engagée dans le sprint', 'A developer works on a story visible on the board and committed to the sprint'],
      ['L’équipe attend en permanence des autorisations pour s’organiser', 'The team constantly waits for permission to organize itself'],
      ['Le daily sert chaque matin à retravailler tout le backlog produit', 'The daily is used every morning to rework the whole product backlog'],
      ['Deux développeurs travaillent en binôme sur une tâche difficile', 'Two developers pair on a difficult task'],
    ],
    [0, 2, 3],
    [
      'Contrainte technique, manque d’autonomie et événement détourné freinent l’équipe. Travailler sur une story engagée ou en binôme est normal.',
      'A technical constraint, lack of autonomy and a misused event all hold the team back. Working on a committed story or pairing is normal.',
    ],
  ),
]

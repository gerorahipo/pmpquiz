import type { Question } from '../types'

/**
 * Cost, funding and financial-value batch (ECO process-05 "Plan and manage
 * budget and resources", business-02 "Evaluate and deliver benefits") plus a
 * few virtual-team items (people-11), inspired by the screenshots in
 * samples/new. Contexts, numbers and wording are original.
 *
 * Covers: ROI / NPV / IRR / payback, CapEx vs OpEx, the cost management
 * plan, estimate classes and accuracy ranges, parametric & bottom-up
 * estimating, cost of quality, reserve analysis, cost baseline vs. project
 * budget, funding-limit reconciliation, contingency vs. management reserve,
 * EVM arithmetic (CPI, SV, EAC, TCPI), trend analysis, cost control
 * decisions, and virtual-team time-zone fairness.
 */
export const COST_ADVANCED_QUESTIONS: Question[] = [
  {
    id: 'xb01',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Un projet exige un investissement de 400 000 € et devrait générer 500 000 € de bénéfices totaux. Quel est son retour sur investissement (ROI) ?",
      en: 'A project requires a €400,000 investment and is expected to generate €500,000 in total benefits. What is its return on investment (ROI)?',
    },
    options: [
      { fr: '20 %', en: '20%' },
      { fr: '25 %', en: '25%' },
      { fr: '80 %', en: '80%' },
      { fr: '125 %', en: '125%' },
    ],
    correct: 1,
    explanation: {
      fr: "ROI = (bénéfices − coût) / coût = (500 000 − 400 000) / 400 000 = 25 %. 125 % est le rapport bénéfices/coût (BCR = 1,25) et 20 % divise par les bénéfices au lieu du coût : deux pièges fréquents.",
      en: 'ROI = (benefits − cost) / cost = (500,000 − 400,000) / 400,000 = 25%. 125% is the benefit/cost ratio (BCR = 1.25) and 20% divides by benefits instead of cost — two common traps.',
    },
  },
  {
    id: 'xb02',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Deux projets mutuellement exclusifs ont le même ROI de 30 %, mais le projet A investit 200 000 € et le projet B 2 000 000 €. Le sponsor veut maximiser la valeur financière créée pour l'organisation. Quel indicateur est le plus pertinent pour les départager ?",
      en: 'Two mutually exclusive projects have the same ROI of 30%, but project A invests €200,000 and project B €2,000,000. The sponsor wants to maximize the financial value created for the organization. Which indicator is the most relevant to separate them?',
    },
    options: [
      { fr: "Le délai de récupération (payback), qui indique la vitesse de retour de la mise", en: "Payback period, which indicates how fast the outlay is recovered" },
      { fr: "La VAN (NPV) : elle exprime la valeur créée en montant, actualisée", en: "NPV: it expresses the value created in monetary terms, discounted" },
      { fr: 'Un second calcul de ROI avec une autre formule', en: 'A second ROI calculation with another formula' },
      { fr: "Le coût réel (AC) déjà engagé sur chacun des deux projets", en: "Actual cost (AC) already incurred on each of the two projects" },
    ],
    correct: 1,
    explanation: {
      fr: "Le ROI est un pourcentage : il ne tient pas compte de la taille de l'investissement ni du temps. La VAN actualise les flux et donne la valeur absolue créée : à ROI égal, le projet B crée beaucoup plus de valeur en montant. Le coût réel est un coût engagé, pas un critère de choix.",
      en: 'ROI is a percentage: it ignores investment size and timing. NPV discounts the cash flows and gives the absolute value created: with equal ROI, project B creates far more value in absolute terms. Actual cost is incurred cost, not a selection criterion.',
    },
  },
  {
    id: 'xb03',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-03',
    question: {
      fr: "Quelle est la principale limite du délai de récupération (payback period) comme critère de sélection de projets ?",
      en: 'What is the main limitation of the payback period as a project selection criterion?',
    },
    options: [
      { fr: "Il ne peut pas être calculé pour un projet rentable, seulement pour un projet déficitaire", en: "It cannot be computed for a profitable project, only for a loss-making one" },
      { fr: "Il ignore les flux générés après la récupération de l'investissement initial", en: "It ignores cash flows generated after the initial investment is recovered" },
      { fr: "Il exige de connaître le taux d'actualisation exact avant de pouvoir être calculé", en: "It requires knowing the exact discount rate before it can be computed" },
      { fr: "Il mesure uniquement le risque technique, sans lien avec les flux financiers", en: "It measures only technical risk, unrelated to financial flows" },
    ],
    correct: 1,
    explanation: {
      fr: "Le payback indique en combien de temps on récupère la mise initiale : utile pour la liquidité ou un contexte très incertain, mais il ignore les bénéfices ultérieurs et (dans sa forme simple) l'actualisation. Il ne permet donc pas de comparer la valeur totale créée.",
      en: 'Payback tells how fast the initial outlay is recovered: useful for liquidity or very uncertain contexts, but it ignores later benefits and (in its simple form) discounting. It cannot compare total value created.',
    },
  },
  {
    id: 'xb04',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Deux projets mutuellement exclusifs : A (TRI 18 %, VAN 1,2 M€) et B (TRI 25 %, VAN 0,4 M€). Le taux d'actualisation est de 10 % et l'organisation cherche à maximiser la valeur créée. Lequel choisir ?",
      en: 'Two mutually exclusive projects: A (IRR 18%, NPV €1.2M) and B (IRR 25%, NPV €0.4M). The discount rate is 10% and the organization wants to maximize value created. Which should be chosen?',
    },
    options: [
      { fr: "B, car son taux de rentabilité interne est le plus élevé des deux projets", en: "B, because its internal rate of return is the highest of the two projects" },
      { fr: "A : sa VAN est la plus élevée et les deux dépassent le taux d'actualisation", en: "A: its NPV is the highest and both exceed the discount rate" },
      { fr: "Aucun des deux : un TRI supérieur à 10 % ne suffit pas pour décider", en: "Neither: an IRR above 10% is not enough to decide" },
      { fr: "Les deux, puisque les deux projets sont indépendants l'un de l'autre", en: "Both, since the two projects are independent of each other" },
    ],
    correct: 1,
    explanation: {
      fr: "Pour des projets mutuellement exclusifs et un objectif de création de valeur, la VAN prime : A ajoute 1,2 M€ contre 0,4 M€. Un TRI plus élevé sur un investissement plus petit ou plus court ne signifie pas plus de valeur absolue.",
      en: 'For mutually exclusive projects and a value-creation goal, NPV prevails: A adds €1.2M versus €0.4M. A higher IRR on a smaller or shorter investment does not mean more absolute value.',
    },
  },
  {
    id: 'xb05',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-03',
    question: {
      fr: "Un projet coûte 100 000 € aujourd'hui et génère 60 000 € de bénéfices à la fin de l'année 1 puis 60 000 € à la fin de l'année 2. Taux d'actualisation : 10 %. Quelle est approximativement la VAN et quelle décision en découle ?",
      en: 'A project costs €100,000 today and generates €60,000 at the end of year 1 and €60,000 at the end of year 2. Discount rate: 10%. What is approximately the NPV and what decision follows?',
    },
    options: [
      { fr: "+20 000 € : accepter, puisque la somme des bénéfices dépasse l'investissement", en: "+€20,000: accept, since total benefits exceed the investment" },
      { fr: "−40 000 € : rejeter, car l'investissement n'est pas remboursé", en: "−€40,000: reject, since the investment is not repaid" },
      { fr: "+4 100 € environ : accepter, marge mince", en: "About +€4,100: accept, thin margin" },
      { fr: "+120 000 € : accepter, la VAN étant égale à la somme des bénéfices", en: "+€120,000: accept, NPV being equal to the sum of the benefits" },
    ],
    correct: 2,
    explanation: {
      fr: "VAN = −100 000 + 60 000/1,10 + 60 000/1,10² ≈ −100 000 + 54 545 + 49 587 = +4 132 €. Positive → crée de la valeur au-delà du taux exigé, mais la marge est mince. +20 000 € oublierait l'actualisation (somme 120 000 − 100 000).",
      en: 'NPV = −100,000 + 60,000/1.10 + 60,000/1.10² ≈ −100,000 + 54,545 + 49,587 = +€4,132. Positive → creates value above the required rate, but the margin is thin. +€20,000 would ignore discounting (120,000 − 100,000).',
    },
  },
  {
    id: 'xb06',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Une organisation souscrit un abonnement annuel à un logiciel en ligne (SaaS) pour son projet, au lieu d'acheter des serveurs et des licences. Comment ces dépenses sont-elles généralement classées ?",
      en: 'An organization takes out an annual online software (SaaS) subscription for its project rather than buying servers and licenses. How is this spending generally classified?',
    },
    options: [
      { fr: "Dépenses d'investissement (CapEx)", en: 'Capital expenditure (CapEx)' },
      { fr: "Dépenses d'exploitation (OpEx)", en: 'Operating expenditure (OpEx)' },
      { fr: "Réserve pour imprévus", en: 'Contingency reserve' },
      { fr: "Réserve de gestion", en: 'Management reserve' },
    ],
    correct: 1,
    explanation: {
      fr: "L'achat d'actifs durables (serveurs, licences perpétuelles) est un CapEx amorti sur plusieurs années ; un abonnement récurrent est une charge d'exploitation (OpEx). Cette distinction influence le financement, la fiscalité et le choix de solution. Les réserves ne sont pas des types de dépenses.",
      en: 'Buying durable assets (servers, perpetual licenses) is CapEx amortized over years; a recurring subscription is an operating expense (OpEx). The distinction affects funding, taxation and solution choice. Reserves are not spending types.',
    },
  },
  {
    id: 'xb07',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Le chef de projet rédige le plan de management des coûts. Que doit-on principalement y définir ?",
      en: 'The project manager is writing the cost management plan. What should it mainly define?',
    },
    options: [
      { fr: "Le coût exact de chaque activité du projet, calculé et figé dès la phase de planification", en: "The exact cost of every project activity, calculated and frozen during the planning phase" },
      { fr: "Les règles d'estimation, de budgétisation, de suivi et de maîtrise des coûts", en: "The rules for estimating, budgeting, monitoring and controlling costs" },
      { fr: "Les bénéfices attendus du business case et la valeur que le projet doit créer", en: "The business case’s expected benefits and the value the project must create" },
      { fr: "Les coûts réels déjà engagés, mis à jour chaque semaine par le chef de projet", en: "Actual costs already incurred, updated weekly by the project manager" },
    ],
    correct: 1,
    explanation: {
      fr: "Le plan de management des coûts décrit COMMENT les coûts seront planifiés, estimés, budgétisés, gérés et maîtrisés — pas leurs montants. Les montants figurent dans les estimations et la référence des coûts ; les bénéfices dans le business case.",
      en: 'The cost management plan describes HOW costs will be planned, estimated, budgeted, managed and controlled — not their amounts. Amounts live in the estimates and the cost baseline; benefits in the business case.',
    },
  },
  {
    id: 'xb08',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "Les estimations des lots de travaux totalisent 900 000 €. La réserve pour aléas (risques identifiés) est de 100 000 € et la réserve de gestion (inconnus non identifiés) de 80 000 €. Quelle est la référence des coûts (cost baseline) et quel est le budget total du projet ?",
      en: 'Work-package estimates total €900,000. Contingency reserve (identified risks) is €100,000 and management reserve (unidentified unknowns) is €80,000. What are the cost baseline and the total project budget?',
    },
    options: [
      { fr: "Baseline 900 000 € ; budget 980 000 €", en: 'Baseline €900,000; budget €980,000' },
      { fr: "Baseline 1 000 000 € ; budget 1 080 000 €", en: 'Baseline €1,000,000; budget €1,080,000' },
      { fr: "Baseline 1 080 000 € ; budget 1 080 000 €", en: 'Baseline €1,080,000; budget €1,080,000' },
      { fr: "Baseline 1 000 000 € ; budget 1 000 000 €", en: 'Baseline €1,000,000; budget €1,000,000' },
    ],
    correct: 1,
    explanation: {
      fr: "Cost baseline = estimations + réserves pour aléas = 900 000 + 100 000 = 1 000 000 €. Budget du projet = baseline + réserve de gestion = 1 080 000 €. La réserve de gestion est hors baseline et son usage exige une approbation.",
      en: 'Cost baseline = estimates + contingency = 900,000 + 100,000 = €1,000,000. Project budget = baseline + management reserve = €1,080,000. Management reserve is outside the baseline and needs approval to be used.',
    },
  },
  {
    id: 'xb09',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "Un risque déjà inscrit au registre des risques, avec une réponse planifiée, se matérialise et coûte 30 000 €. Un événement totalement imprévu survient en parallèle et coûte 50 000 €. Quelles réserves sont mobilisées ?",
      en: 'A risk already in the risk register, with a planned response, occurs and costs €30,000. A completely unforeseen event occurs at the same time and costs €50,000. Which reserves are used?',
    },
    options: [
      { fr: "Les deux sont couverts par la réserve de gestion, sans autre formalité", en: 'Both are covered by the management reserve with no further formality', note: { fr: "Le risque identifié relève de la réserve pour aléas, pas de la réserve de gestion.", en: "The identified risk falls under contingency, not management reserve." } },
      { fr: "Les deux sont couverts par la réserve pour aléas, puisqu'elle est déjà dans la baseline", en: "Both are covered by the contingency reserve, since it is already in the baseline", note: { fr: "L'événement imprévu ne se finance pas par la réserve pour aléas, réservée aux risques identifiés.", en: "The unforeseen event is not funded by contingency, which is for identified risks." } },
      { fr: "30 000 € par la réserve de gestion, 50 000 € par la réserve pour aléas", en: '€30,000 from management reserve, €50,000 from contingency', note: { fr: "C'est inversé : l'identifié va en aléas, l'imprévu en réserve de gestion.", en: "It is reversed: identified goes to contingency, unforeseen to management reserve." } },
      { fr: "30 k€ en aléas (risque identifié) ; 50 k€ en réserve de gestion, avec approbation", en: "€30k from contingency (identified risk); €50k from management reserve, with approval" },
    ],
    correct: 3,
    explanation: {
      fr: "Risque identifié → réserve pour aléas (« inconnus connus », dans la baseline). Événement imprévu → réserve de gestion (« inconnus inconnus », hors baseline), dont l'usage passe par une approbation et un changement de la baseline.",
      en: 'Identified risk → contingency reserve ("known unknowns", inside the baseline). Unforeseen event → management reserve ("unknown unknowns", outside the baseline), whose use requires approval and a baseline change.',
    },
  },
  {
    id: 'xb10',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Lors d'une étude de faisabilité, le périmètre est à peine esquissé et l'on doit estimer très tôt l'enveloppe financière. Quel type d'estimation est approprié, avec quelle fourchette d'incertitude typique ?",
      en: 'In a feasibility study, scope is barely sketched and a financial envelope must be estimated very early. Which type of estimate is appropriate, with what typical uncertainty range?',
    },
    options: [
      { fr: "Estimation définitive, avec une fourchette de −5 % à +10 %", en: "Definitive estimate, with a range of −5% to +10%" },
      { fr: "Estimation budgétaire, avec une fourchette de −10 % à +25 %", en: "Budget estimate, with a range of −10% to +25%" },
      { fr: "Estimation d'ordre de grandeur (ROM), ≈ −25 % à +75 %", en: "Rough order of magnitude (ROM), ≈ −25% to +75%" },
      { fr: "Estimation de contrôle, avec une précision de ±1 % seulement", en: "Control estimate, with an accuracy of only ±1%" },
    ],
    correct: 2,
    explanation: {
      fr: "Plus le périmètre est flou, plus l'estimation est large : ROM très tôt (≈ −25/+75 %), budgétaire ensuite (≈ −10/+25 %), définitive quand la définition est avancée (≈ −5/+10 %). La précision s'affine avec l'élaboration progressive.",
      en: 'The vaguer the scope, the wider the estimate: ROM very early (≈ −25/+75%), budget later (≈ −10/+25%), definitive when definition is advanced (≈ −5/+10%). Accuracy improves with progressive elaboration.',
    },
  },
  {
    id: 'xb11',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Quelle affirmation décrit le mieux la relation entre définition du périmètre et précision des estimations de coût ?",
      en: 'Which statement best describes the relationship between scope definition and cost-estimate accuracy?',
    },
    options: [
      { fr: "Plus le périmètre est défini, plus la fourchette d'incertitude se resserre", en: 'The more defined the scope, the narrower the uncertainty range' },
      { fr: "La définition du périmètre n'influence pas la précision", en: 'Scope definition does not affect accuracy' },
      { fr: "Plus le périmètre est défini, plus l'estimation devient imprécise", en: 'The more defined the scope, the less accurate the estimate' },
      { fr: "Une estimation ROM est généralement plus précise qu'une estimation définitive", en: 'A ROM estimate is generally more accurate than a definitive one' },
    ],
    correct: 0,
    explanation: {
      fr: "La précision augmente avec la connaissance du périmètre, des quantités et des spécifications : on passe d'une estimation d'ordre de grandeur à budgétaire puis définitive. C'est l'élaboration progressive.",
      en: 'Accuracy rises with knowledge of scope, quantities and specifications: from rough order of magnitude to budget to definitive. This is progressive elaboration.',
    },
  },
  {
    id: 'xb12',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Des données historiques fiables montrent que l'installation d'un réseau coûte en moyenne 6 500 € par poste de travail. Le projet prévoit 240 postes, soit 1,56 M€. Quelle technique d'estimation des coûts est utilisée ?",
      en: 'Reliable historical data show that installing a network costs on average €6,500 per workstation. The project covers 240 workstations, i.e., €1.56M. Which cost-estimating technique is used?',
    },
    options: [
      { fr: "L'estimation analogique", en: 'Analogous estimating' },
      { fr: "L'estimation paramétrique", en: 'Parametric estimating' },
      { fr: "L'estimation à trois points", en: 'Three-point estimating' },
      { fr: "L'analyse des réserves", en: 'Reserve analysis' },
    ],
    correct: 1,
    explanation: {
      fr: "L'estimation paramétrique utilise une relation statistique entre des données historiques et une variable (coût unitaire × quantité). 6 500 € × 240 = 1,56 M€. L'analogique s'appuie sur un projet comparable global, sans paramètre unitaire.",
      en: 'Parametric estimating uses a statistical relationship between historical data and a variable (unit cost × quantity). €6,500 × 240 = €1.56M. Analogous relies on an overall comparable project, with no unit parameter.',
    },
  },
  {
    id: 'xb13',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "L'organisation plafonne le financement du projet à 4 M€ par an. La planification montre un besoin de 5 M€ en année 2. Quelle technique est principalement utilisée pour résoudre cet écart ?",
      en: 'The organization caps project funding at €4M per year. Planning shows a €5M need in year 2. Which technique is mainly used to resolve this gap?',
    },
    options: [
      { fr: "La réconciliation des limites de financement : replanifier le travail pour lisser les dépenses", en: "Funding limit reconciliation: reschedule work to smooth spending" },
      { fr: "L'analyse des tendances, pour projeter l'évolution des dépenses à partir des écarts passés du projet", en: "Trend analysis, to project spending from the project’s past variances" },
      { fr: "L'analyse du coût de la qualité, pour arbitrer entre prévention et défaillances", en: "Cost of quality analysis, to balance prevention against failures" },
      { fr: "L'estimation paramétrique, pour recalculer les coûts à partir de ratios historiques", en: "Parametric estimating, to recompute costs from historical ratios" },
    ],
    correct: 0,
    explanation: {
      fr: "La réconciliation des limites de financement compare les dépenses planifiées aux plafonds de financement et conduit à ajuster l'échéancier (voire le périmètre) pour que les dépenses restent compatibles. Elle précède la finalisation de la référence des coûts.",
      en: 'Funding limit reconciliation compares planned spending to funding ceilings and leads to adjusting the schedule (or scope) so spending fits. It precedes finalizing the cost baseline.',
    },
  },
  {
    id: 'xb14',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-07',
    question: {
      fr: "Dans le coût de la qualité (COQ), lequel de ces éléments relève du coût de non-conformité ?",
      en: 'In the cost of quality (COQ), which of these items is a cost of non-conformance?',
    },
    options: [
      { fr: "La formation des équipes aux normes de qualité applicables au projet", en: "Training teams on the quality standards applicable to the project" },
      { fr: "Les inspections et audits planifiés", en: 'Planned inspections and audits' },
      { fr: "Les reprises de travail et réclamations sous garantie", en: "Rework and warranty claims" },
      { fr: "La conception de procédures de test", en: 'Designing test procedures' },
    ],
    correct: 2,
    explanation: {
      fr: "COQ = coût de conformité (prévention : formation, procédures ; évaluation : inspections, audits) + coût de non-conformité (défaillances internes : reprises, rebuts ; externes : garanties, retours). Investir en prévention réduit généralement le coût total.",
      en: 'COQ = cost of conformance (prevention: training, procedures; appraisal: inspections, audits) + cost of non-conformance (internal failures: rework, scrap; external: warranty, returns). Investing in prevention generally lowers total cost.',
    },
  },
  {
    id: 'xb15',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "Un an après l'approbation du budget, un nouvel auditeur interroge les hypothèses derrière une estimation de 250 000 €. Quel élément du dossier permet le mieux de justifier et de réviser cette estimation ?",
      en: 'A year after budget approval, a new auditor questions the assumptions behind a €250,000 estimate. Which element of the file best allows justifying and revising this estimate?',
    },
    options: [
      { fr: "Le registre des risques, qui liste les menaces et les opportunités identifiées pour le projet", en: "The risk register, which lists the threats and opportunities identified for the project" },
      { fr: "La base des estimations : méthode, hypothèses, contraintes et niveau de confiance", en: "The basis of estimates: method, assumptions, constraints and confidence level" },
      { fr: "Le journal des problèmes, qui trace les événements survenus et leur résolution", en: "The issue log, which tracks events that occurred and their resolution" },
      { fr: "Le rapport d'avancement mensuel, qui compare le réalisé au prévu à date", en: "The monthly status report, which compares actuals to plan to date" },
    ],
    correct: 1,
    explanation: {
      fr: "La base des estimations documente COMMENT l'estimation a été produite : méthode, hypothèses, contraintes, fourchette, niveau de confiance. Elle permet de comprendre, valider et réviser l'estimation lorsque le contexte change.",
      en: 'The basis of estimates documents HOW the estimate was produced: method, assumptions, constraints, range, confidence level. It lets people understand, validate and revise the estimate when context changes.',
    },
  },
  {
    id: 'xb16',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "À un instant donné : PV = 300 k€, EV = 270 k€, AC = 330 k€. Quelle conclusion est exacte ?",
      en: 'At a given point: PV = €300k, EV = €270k, AC = €330k. Which conclusion is correct?',
    },
    options: [
      { fr: "Le projet est en avance sur le planning et sous le budget", en: 'The project is ahead of schedule and under budget' },
      { fr: "Le projet est en avance sur le planning mais au-dessus du budget", en: 'The project is ahead of schedule but over budget' },
      { fr: "En retard (SPI = 0,90) et au-dessus du budget (CPI ≈ 0,82)", en: "Behind schedule (SPI = 0.90) and over budget (CPI ≈ 0.82)" },
      { fr: "Le projet est en retard mais sous le budget", en: 'The project is behind schedule but under budget' },
    ],
    correct: 2,
    explanation: {
      fr: "SV = EV − PV = −30 k€ → SPI = 270/300 = 0,90 (retard). CV = EV − AC = −60 k€ → CPI = 270/330 ≈ 0,82 (dépassement). On a produit 270 k€ de valeur en dépensant 330 k€, alors que 300 k€ de travail étaient prévus.",
      en: 'SV = EV − PV = −€30k → SPI = 270/300 = 0.90 (behind). CV = EV − AC = −€60k → CPI = 270/330 ≈ 0.82 (over budget). We earned €270k of value while spending €330k, with €300k of work planned.',
    },
  },
  {
    id: 'xb17',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "BAC = 1 200 k€, EV = 400 k€, AC = 500 k€. Les causes du dépassement sont structurelles et l'on s'attend à ce que la performance de coût actuelle se poursuive. Quelle est la prévision à l'achèvement (EAC) ?",
      en: 'BAC = €1,200k, EV = €400k, AC = €500k. The causes of the overrun are structural and current cost performance is expected to continue. What is the estimate at completion (EAC)?',
    },
    options: [
      { fr: "1 300 k€", en: '€1,300k' },
      { fr: "1 500 k€", en: '€1,500k' },
      { fr: "1 200 k€", en: '€1,200k' },
      { fr: "1 700 k€", en: '€1,700k' },
    ],
    correct: 1,
    explanation: {
      fr: "CPI = EV/AC = 400/500 = 0,80. Si la performance actuelle se poursuit : EAC = BAC/CPI = 1 200/0,80 = 1 500 k€. 1 300 k€ = AC + (BAC − EV) correspond à un écart considéré comme atypique (qui ne se reproduira pas).",
      en: 'CPI = EV/AC = 400/500 = 0.80. If current performance continues: EAC = BAC/CPI = 1,200/0.80 = €1,500k. €1,300k = AC + (BAC − EV) corresponds to a variance treated as atypical (will not recur).',
    },
  },
  {
    id: 'xb18',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "BAC = 1 200 k€, EV = 400 k€, AC = 500 k€. On veut tenir le budget initial (BAC). Quel est l'indice de performance à l'achèvement (TCPI) et que signifie-t-il ?",
      en: 'BAC = €1,200k, EV = €400k, AC = €500k. The goal is to stay within the original budget (BAC). What is the to-complete performance index (TCPI) and what does it mean?',
    },
    options: [
      { fr: "0,80 : l'équipe peut se permettre de dépenser davantage", en: '0.80: the team can afford to spend more' },
      { fr: "1,14 : chaque euro dépensé doit désormais produire 1,14 € de valeur", en: "1.14: each euro spent must now produce €1.14 of value" },
      { fr: "1,00 : le projet est exactement sur la trajectoire", en: '1.00: the project is exactly on track' },
      { fr: "0,88 : le projet est en avance", en: '0.88: the project is ahead' },
    ],
    correct: 1,
    explanation: {
      fr: "TCPI (sur BAC) = (BAC − EV)/(BAC − AC) = 800/700 ≈ 1,14. Comme le CPI actuel est de 0,80, tenir le budget exigerait une efficacité très supérieure à celle observée : objectif probablement irréaliste, à signaler.",
      en: 'TCPI (on BAC) = (BAC − EV)/(BAC − AC) = 800/700 ≈ 1.14. Since current CPI is 0.80, staying on budget would demand efficiency far above what is observed: probably unrealistic, to be flagged.',
    },
  },
  {
    id: 'xb19',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "L'indice CPI cumulé du projet est de 0,98 et le sponsor trouve cela acceptable. Cependant, les CPI des trois dernières périodes sont de 0,89, 0,85 et 0,81. Quelle est la meilleure réponse du chef de projet ?",
      en: 'The project’s cumulative CPI is 0.98 and the sponsor finds that acceptable. However, the CPI of the last three periods is 0.89, 0.85 and 0.81. What is the best response from the project manager?',
    },
    options: [
      { fr: "Confirmer : un CPI cumulé proche de 1 signifie que le budget est maîtrisé", en: 'Confirm: a cumulative CPI near 1 means the budget is under control', note: { fr: "Un CPI cumulé proche de 1 lisse l'histoire et masque une dérive récente.", en: "A cumulative CPI near 1 smooths history and masks a recent drift." } },
      { fr: "Signaler la dégradation récente, la prolonger pour réviser l'EAC et en analyser les causes", en: "Flag the recent deterioration, extrapolate it to revise the EAC and analyze the causes" },
      { fr: "Remplacer la référence des coûts par les coûts réels", en: 'Replace the cost baseline with actual costs', note: { fr: "La baseline ne se remplace pas par les coûts réels : elle sert de référence de mesure.", en: "The baseline is not replaced by actuals: it is the measurement reference." } },
      { fr: "Utiliser la réserve de gestion pour remonter le CPI", en: 'Use management reserve to bring the CPI back up', note: { fr: "Les réserves ne corrigent pas un indicateur : elles couvrent des risques, pas une dérive de performance.", en: "Reserves do not fix an indicator: they cover risks, not a performance drift." } },
    ],
    correct: 1,
    explanation: {
      fr: "Le CPI cumulé lisse l'histoire et masque une dérive récente : l'analyse des tendances montre une dégradation continue (0,89 → 0,85 → 0,81). On actualise la prévision et on traite les causes tôt. Les réserves ne « corrigent » pas un indicateur et la baseline ne se remplace pas par les coûts réels.",
      en: 'Cumulative CPI smooths history and masks a recent drift: trend analysis shows continuous deterioration (0.89 → 0.85 → 0.81). Update the forecast and address causes early. Reserves do not "fix" an indicator and the baseline is not replaced by actuals.',
    },
  },
  {
    id: 'xb20',
    domain: 'business',
    difficulty: 'hard',
    ecoTask: 'business-01',
    question: {
      fr: "Une prévision indique un dépassement de 8 % du budget. Pour le couvrir, un chef de projet envisage de prélever directement dans la réserve de gestion. Quelle est la bonne démarche ?",
      en: 'A forecast shows an 8% budget overrun. To cover it, a project manager considers drawing directly from the management reserve. What is the right approach?',
    },
    options: [
      { fr: "Prélever la somme dans la réserve : c'est un budget du projet, donc à sa disposition immédiate", en: "Draw the amount from the reserve: it is project budget, hence at its immediate disposal", note: { fr: "La réserve de gestion est hors baseline : l'utiliser exige une approbation.", en: "Management reserve is outside the baseline: using it requires approval." } },
      { fr: "Analyser les options, obtenir l'approbation de la gouvernance, puis mettre à jour la baseline", en: "Analyze the options, obtain governance approval, then update the baseline" },
      { fr: "Réduire discrètement la qualité des livrables pour compenser le dépassement prévu", en: "Quietly reduce deliverable quality to offset the forecast overrun", note: { fr: "Dégrader la qualité en silence est contraire à l'éthique et crée une dette cachée.", en: "Silently degrading quality is unethical and creates hidden debt." } },
      { fr: "Attendre la fin du projet pour régulariser le dépassement avec la direction financière", en: "Wait until project end to regularize the overrun with the finance department", note: { fr: "Attendre la clôture laisse le dépassement grossir sans traitement ni information.", en: "Waiting until closure lets the overrun grow with no handling or reporting." } },
    ],
    correct: 1,
    explanation: {
      fr: "La réserve de gestion est hors baseline et contrôlée par le sponsor/la gouvernance : son utilisation passe par une approbation formelle et une mise à jour de la baseline. Dégrader la qualité en silence ou attendre la clôture sont des pratiques non conformes.",
      en: 'Management reserve is outside the baseline and controlled by the sponsor/governance: using it requires formal approval and a baseline update. Silently cutting quality or waiting for closure is non-compliant practice.',
    },
  },
  {
    id: 'xb21',
    domain: 'process',
    difficulty: 'medium',
    ecoTask: 'process-06',
    question: {
      fr: "Les dépenses réelles dépassent régulièrement la référence des coûts. Quel est l'objectif du processus Maîtriser les coûts dans cette situation ?",
      en: 'Actual spending regularly exceeds the cost baseline. What is the goal of the Control Costs process in this situation?',
    },
    options: [
      { fr: "Réduire systématiquement toutes les dépenses du projet pour revenir à la baseline", en: "Systematically reduce all project spending to return to the baseline" },
      { fr: "Remplacer immédiatement la référence des coûts par les coûts réels constatés", en: "Immediately replace the cost baseline with the actual costs observed" },
      { fr: "Surveiller les coûts, identifier et analyser les écarts, puis recommander des actions ou changements", en: "Monitor costs, identify and analyze variances, then recommend actions or changes" },
      { fr: "Supprimer les réserves restantes pour rétablir l'équilibre budgétaire du projet", en: "Remove the remaining reserves to restore the project’s budget balance" },
    ],
    correct: 2,
    explanation: {
      fr: "Maîtriser les coûts = surveiller, comprendre les écarts, gérer les changements de la baseline. Pas de réaction aveugle (coupes générales), pas de réécriture de la baseline pour « faire disparaître » l'écart, pas de suppression des réserves.",
      en: 'Control Costs = monitor, understand variances, manage baseline changes. No blind reactions (across-the-board cuts), no baseline rewrite to "erase" the variance, no removal of reserves.',
    },
  },
  {
    id: 'xb22',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "Le registre des risques contient deux risques chiffrés : A (probabilité 30 %, impact 100 k€) et B (probabilité 10 %, impact 400 k€). Quelle réserve pour aléas basée sur la valeur monétaire attendue (EMV) peut-on prévoir pour ces deux risques ?",
      en: 'The risk register contains two quantified risks: A (30% probability, €100k impact) and B (10% probability, €400k impact). What contingency reserve based on expected monetary value (EMV) can be set for these two risks?',
    },
    options: [
      { fr: "500 k€", en: '€500k' },
      { fr: "70 k€", en: '€70k' },
      { fr: "130 k€", en: '€130k' },
      { fr: "40 k€", en: '€40k' },
    ],
    correct: 1,
    explanation: {
      fr: "EMV = probabilité × impact : A = 0,30 × 100 = 30 k€ ; B = 0,10 × 400 = 40 k€. Total = 70 k€. 500 k€ additionne les impacts bruts (sans probabilité) ; la réserve se dimensionne sur l'espérance, ajustée selon l'appétence au risque.",
      en: 'EMV = probability × impact: A = 0.30 × 100 = €30k; B = 0.10 × 400 = €40k. Total = €70k. €500k adds raw impacts (ignoring probability); the reserve is sized on the expectation, adjusted for risk appetite.',
    },
  },
  {
    id: 'xb23',
    domain: 'process',
    difficulty: 'hard',
    ecoTask: 'process-06',
    question: {
      fr: "En milieu de projet, la direction réduit de 15 % l'enveloppe financière restante. Quelle est la meilleure démarche du chef de projet ?",
      en: 'Midway through a project, management cuts the remaining funding envelope by 15%. What is the project manager’s best approach?',
    },
    options: [
      { fr: "Réduire de 15 % tous les lots de travaux de façon uniforme pour rester équitable", en: "Cut every work package uniformly by 15% to stay fair", note: { fr: "Une coupe uniforme détruit de la valeur : elle ne tient pas compte des priorités.", en: "A uniform cut destroys value: it ignores priorities." } },
      { fr: "Analyser les options et leurs impacts, puis les soumettre aux décideurs via la maîtrise des changements", en: "Analyze the options and their impacts, then submit them to decision-makers through change control" },
      { fr: "Continuer comme prévu et attendre le dépassement avant de réagir auprès de la direction", en: "Carry on as planned and wait for the overrun before reacting with management", note: { fr: "Ignorer la contrainte mène droit au dépassement et prive les décideurs d'options.", en: "Ignoring the constraint leads straight to an overrun and deprives decision-makers of options." } },
      { fr: "Arrêter immédiatement le projet puisque l'enveloppe initiale n'est plus respectée", en: "Stop the project immediately since the initial envelope is no longer respected", note: { fr: "Arrêter le projet sans analyse est disproportionné : il existe d'autres arbitrages.", en: "Stopping the project without analysis is disproportionate: other trade-offs exist." } },
    ],
    correct: 1,
    explanation: {
      fr: "Une coupe subie se gère par des arbitrages éclairés : où perd-on le moins de valeur ? Quels livrables prioriser ? Le chef de projet instruit les options, quantifie les impacts, et les décideurs tranchent via la maîtrise des changements. Une coupe uniforme détruit la valeur ; continuer en ignorant la contrainte mène au dépassement.",
      en: 'A cut that is imposed is handled through informed trade-offs: where do we lose the least value? Which deliverables to prioritize? The project manager frames options, quantifies impacts, and decision-makers choose via change control. A uniform cut destroys value; ignoring the constraint leads to an overrun.',
    },
  },
  {
    id: 'xv01',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-03',
    question: {
      fr: "Une équipe répartie sur quatre fuseaux horaires tient toutes ses réunions à 8 h (heure du siège). Les collègues d'Asie participent à 22 h et se disent désavantagés ; la participation baisse, bien que les objectifs soient encore tenus. Que doit faire le chef de projet ?",
      en: 'A team spread over four time zones holds all its meetings at 8 a.m. (headquarters time). Colleagues in Asia join at 10 p.m. and feel disadvantaged; participation drops, although objectives are still met. What should the project manager do?',
    },
    options: [
      { fr: "Maintenir l'horaire actuel : les objectifs de l'équipe sont atteints malgré tout, donc tout va bien", en: "Keep the current schedule: the team’s objectives are met anyway, so all is well" },
      { fr: "Alterner les horaires, partager l'inconfort et privilégier l'asynchrone quand c'est possible", en: "Rotate times, share the inconvenience and favor asynchronous work where possible" },
      { fr: "Demander aux équipes d'Asie de s'adapter car le client est installé au siège", en: "Ask the Asian teams to adapt because the client is based at headquarters" },
      { fr: "Supprimer toutes les réunions communes pour ne plus pénaliser personne", en: "Eliminate all joint meetings so as not to penalize anyone" },
    ],
    correct: 1,
    explanation: {
      fr: "L'équité et l'inclusion font partie du soutien aux équipes virtuelles : même si les résultats sont bons, une charge toujours portée par les mêmes dégrade l'engagement à long terme. On fait tourner les horaires, on réserve le temps réel aux sujets qui l'exigent et on s'appuie sur l'asynchrone.",
      en: 'Fairness and inclusion are part of supporting virtual teams: even with good results, a burden always carried by the same people erodes long-term engagement. Rotate times, reserve real time for topics that need it, and rely on asynchronous work.',
    },
  },
  {
    id: 'xv02',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-03',
    question: {
      fr: "Une décision d'architecture complexe doit être prise par des experts répartis sur trois continents, avec presque aucun créneau commun. Quelle approche favorise le mieux une décision de qualité, inclusive ?",
      en: 'A complex architecture decision must be made by experts spread across three continents with almost no common slot. Which approach best fosters a high-quality, inclusive decision?',
    },
    options: [
      { fr: "Une visioconférence de quatre heures à un horaire qui arrange le plus grand nombre", en: 'A four-hour video call at a time that suits the largest group' },
      { fr: "Laisser le responsable technique du siège décider seul", en: 'Let the headquarters technical lead decide alone' },
      { fr: "Une proposition écrite, une période de commentaires asynchrone, puis une courte session en direct", en: "A written proposal, an asynchronous comment period, then a short live session" },
      { fr: "Voter par courriel sans aucune discussion", en: 'Vote by email with no discussion' },
    ],
    correct: 2,
    explanation: {
      fr: "Combiner asynchrone (réflexion, traçabilité, accès égal) et court temps réel (levée des désaccords) est la pratique recommandée pour les équipes réparties : décision de meilleure qualité et participation équitable. Une longue réunion tardive pénalise toujours les mêmes ; décider seul exclut l'expertise.",
      en: 'Combining asynchronous work (reflection, traceability, equal access) with a short live session (to resolve disagreements) is the recommended practice for distributed teams: better decisions and fair participation. A long late call penalizes the same people; deciding alone shuts out expertise.',
    },
  },
  {
    id: 'xv03',
    domain: 'people',
    difficulty: 'medium',
    ecoTask: 'people-02',
    question: {
      fr: "Dans une équipe virtuelle, les messages urgents restent parfois sans réponse pendant deux jours, ce qui crée des malentendus. Quelle action traite le mieux la cause ?",
      en: 'In a virtual team, urgent messages sometimes go unanswered for two days, creating misunderstandings. Which action best addresses the cause?',
    },
    options: [
      { fr: "Définir ensemble des règles : canaux, délais de réponse, disponibilités et protocole d'urgence", en: "Agree on ground rules together: channels, response times, availability and an urgency protocol" },
      { fr: "Envoyer un rappel général chaque matin pour demander de répondre plus vite", en: "Send a general reminder every morning asking people to reply faster" },
      { fr: "Sanctionner publiquement les personnes qui répondent tard aux messages urgents", en: "Publicly sanction those who reply late to urgent messages" },
      { fr: "Imposer l'usage d'un seul outil de messagerie, sans en discuter avec l'équipe", en: "Mandate a single messaging tool, without discussing it with the team" },
    ],
    correct: 0,
    explanation: {
      fr: "Les règles de fonctionnement de l'équipe, définies collectivement, clarifient les attentes (canaux, délais, disponibilité, urgence) et réduisent les malentendus. La sanction publique et l'imposition sans dialogue dégradent la confiance.",
      en: 'Team ground rules, defined collectively, clarify expectations (channels, response times, availability, urgency) and reduce misunderstandings. Public sanctions and impositions without dialogue erode trust.',
    },
  },
  {
    id: 'xv04',
    domain: 'people',
    difficulty: 'hard',
    ecoTask: 'people-03',
    question: {
      fr: "Les membres à distance d'un projet hybride se sentent peu reconnus par rapport à ceux du siège : ils reçoivent moins d'informations informelles et sont rarement cités dans les succès. Quelle est la meilleure action du chef de projet ?",
      en: 'Remote members of a hybrid project feel less recognized than headquarters staff: they receive less informal information and are rarely credited for successes. What is the project manager’s best action?',
    },
    options: [
      { fr: "Leur demander de venir plus souvent au siège pour être mieux reconnus", en: "Ask them to come to headquarters more often to be better recognized" },
      { fr: "Ne rien changer : ce ressenti est inhérent au travail à distance et inévitable", en: "Change nothing: this feeling is inherent to remote work and unavoidable" },
      { fr: "Des échanges réguliers, une information ouverte à tous et une reconnaissance visible et équitable", en: "Regular one-to-ones, information open to all and visible, fair recognition" },
      { fr: "Réserver les décisions importantes aux personnes présentes au siège pour aller vite", en: "Reserve important decisions for people at headquarters to move fast" },
    ],
    correct: 2,
    explanation: {
      fr: "L'isolement et le biais de proximité se combattent par des pratiques délibérées : information accessible à tous, échanges réguliers, reconnaissance équitable. Obliger les gens à revenir ou réserver les décisions au siège accentue l'iniquité.",
      en: 'Isolation and proximity bias are countered by deliberate practices: information accessible to all, regular check-ins, fair recognition. Forcing people back or keeping decisions at headquarters worsens inequity.',
    },
  },
]

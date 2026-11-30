import type { Question } from '../types'

/** Hard questions — People (hp41–hp50) + Process part 1 (hq01–hq30). */
export const HARD_QUESTIONS_2: Question[] = [
  {
    id: 'hp41',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Un membre à haut potentiel demande à être mentoré par vous, mais vous mentorer déjà deux personnes et manquez de temps. Refuser risquerait de le démotiver. Quelle réponse illustre le mieux le leadership au service de l'équipe ?",
      en: 'A high-potential member asks you to mentor them, but you already mentor two people and lack time. Refusing might demotivate them. Which response best reflects servant leadership?',
    },
    options: [
      {
        fr: "Co-construire un plan avec d'autres mentors",
        en: "Co-build a plan with other mentors",
      },
      { fr: 'Accepter et réduire le temps consacré aux deux autres', en: 'Accept and cut time from the other two mentees' },
      { fr: "Refuser en expliquant votre manque de temps", en: 'Decline, explaining your lack of time' },
      { fr: "L'inscrire à une formation en ligne", en: 'Enroll them in an online course' },
    ],
    correct: 0,
    explanation: {
      fr: "Le servant leadership développe les personnes sans se rendre indispensable : orchestrer les bonnes ressources de développement vaut mieux qu'un oui intenable ou un non sec.",
      en: 'Servant leadership grows people without making yourself the bottleneck: orchestrating the right development resources beats an unsustainable yes or a flat no.',
    },
  },
  {
    id: 'hp42',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Votre projet critique dépend d'une experte unique dont les notes personnelles constituent la seule « documentation ». Elle voit toute demande de formalisation comme un signe de défiance ou un prélude à son remplacement. Que faites-vous ?",
      en: 'Your critical project depends on a single expert whose personal notes are the only “documentation”. She views any formalization request as distrust or a prelude to replacement. What do you do?',
    },
    options: [
      {
        fr: "La valoriser : binômage et ateliers où elle est référente",
        en: "Value her: pairing and workshops where she is the reference",
      },
      { fr: "Exiger la documentation de ses notes comme condition de son maintien sur le projet", en: "Require documentation of her notes as a condition of staying on the project" },
      { fr: "Faire documenter son domaine par quelqu'un d'autre", en: 'Have someone else document her domain' },
      { fr: 'Accepter la situation : elle est irremplaçable', en: 'Accept the situation: she is irreplaceable' },
    ],
    correct: 0,
    explanation: {
      fr: "La rétention de savoir est souvent une stratégie de sécurité personnelle. La lever exige de remplacer la menace par de la reconnaissance : le binômage valorise l'experte tout en réduisant le bus factor.",
      en: 'Knowledge hoarding is usually a personal security strategy. Undoing it requires replacing threat with recognition: pairing honors the expert while reducing the bus factor.',
    },
  },
  {
    id: 'hp43',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "En atelier de cadrage, le client répète « je veux un système simple » mais ses exigences détaillées décrivent un système très complexe. L'équipe est perdue. Quelle compétence mobilisez-vous en priorité ?",
      en: 'In a scoping workshop, the customer keeps saying “I want a simple system” while his detailed requirements describe a very complex one. The team is lost. Which skill do you deploy first?',
    },
    options: [
      {
        fr: "L'écoute active : reformuler et explorer les contradictions",
        en: "Active listening: restate and explore the contradictions",
      },
      { fr: "Documenter les exigences telles quelles et les faire signer sans autre échange", en: "Document the requirements as stated and have them signed with no further exchange" },
      { fr: 'Proposer directement une solution simple', en: 'Directly propose a simple solution' },
      { fr: "Demander au client de trancher entre simple et complet", en: 'Ask the customer to choose between simple and complete' },
    ],
    correct: 0,
    explanation: {
      fr: "La contradiction signale un besoin mal exprimé. L'élicitation par écoute active et reformulation révèle les priorités réelles ; documenter la contradiction telle quelle la transforme en conflit futur.",
      en: 'The contradiction signals a poorly expressed need. Elicitation through active listening and paraphrasing reveals true priorities; documenting the contradiction as-is turns it into a future conflict.',
    },
  },
  {
    id: 'hp44',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Votre équipe a gagné un prix interne grâce à une innovation portée par trois membres. Le sponsor veut n'inviter que le « lead » à la cérémonie. Que faites-vous ?",
      en: 'Your team won an internal award for an innovation driven by three members. The sponsor wants to invite only the “lead” to the ceremony. What do you do?',
    },
    options: [
      {
        fr: "Plaider pour reconnaître les trois contributeurs",
        en: "Advocate for recognizing all three contributors",
      },
      { fr: "Accepter : un représentant suffit", en: 'Accept: one representative is enough' },
      { fr: 'Laisser le lead décider s’il partage le mérite', en: 'Let the lead decide whether to share the credit' },
      { fr: 'Organiser une célébration séparée pour les deux autres', en: 'Hold a separate celebration for the other two' },
    ],
    correct: 0,
    explanation: {
      fr: "Une reconnaissance mal attribuée démotive plus que pas de reconnaissance du tout. Le chef de projet défend l'exactitude de l'attribution — c'est un investissement direct dans la confiance.",
      en: 'Misattributed recognition demotivates more than no recognition at all. The project manager defends attribution accuracy — a direct investment in trust.',
    },
  },
  {
    id: 'hp45',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "À l'approche d'une échéance critique, l'équipe propose spontanément de travailler le week-end. C'est le troisième week-end en deux mois. Le délai serait tenu. Quelle est la MEILLEURE réponse ?",
      en: 'Approaching a critical deadline, the team spontaneously offers to work the weekend. It is the third weekend in two months. The deadline would be met. What is the BEST response?',
    },
    options: [
      {
        fr: "Ne pas en faire une habitude et traiter la charge de fond",
        en: "Do not make it a habit and address the underlying workload",
      },
      { fr: "Accepter avec gratitude : l'initiative vient d'eux et témoigne de leur engagement", en: "Accept with gratitude: the initiative comes from them and shows their commitment" },
      { fr: 'Accepter et prévoir une compensation financière', en: 'Accept and plan financial compensation' },
      { fr: 'Refuser et laisser le jalon glisser sans analyse', en: 'Refuse and let the milestone slip without analysis' },
    ],
    correct: 0,
    explanation: {
      fr: "Trois week-ends en deux mois signalent un problème structurel de capacité, pas un pic exceptionnel. Accepter — même une offre volontaire — normalise le surmenage et masque la cause au lieu de la traiter.",
      en: 'Three weekends in two months signal a structural capacity problem, not an exceptional peak. Accepting — even a voluntary offer — normalizes overwork and hides the cause instead of fixing it.',
    },
  },
  {
    id: 'hp46',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Vous reprenez un projet dont le précédent chef a été remercié. L'équipe vous accueille avec méfiance : « Vous êtes là pour nous surveiller ? » Quelle approche des 90 premiers jours privilégiez-vous ?",
      en: 'You take over a project whose previous manager was let go. The team greets you with distrust: “Are you here to watch us?” Which first-90-days approach do you favor?',
    },
    options: [
      {
        fr: "Écouter d'abord : entretiens, irritants, victoires rapides",
        en: "Listen first: interviews, pain points, quick wins",
      },
      { fr: "Marquer votre autorité par des changements immédiats et visibles dès la première semaine", en: "Mark your authority with immediate, visible changes from the first week" },
      { fr: "Rassurer en promettant de ne rien changer", en: 'Reassure by promising to change nothing' },
      { fr: "Éviter le sujet du prédécesseur", en: 'Avoid the topic of your predecessor' },
    ],
    correct: 0,
    explanation: {
      fr: "La confiance se gagne par l'écoute et des actes utiles à l'équipe, pas par des déclarations. Promettre l'immobilisme est intenable ; imposer des changements sans comprendre reproduit souvent les erreurs passées.",
      en: 'Trust is earned through listening and acts useful to the team, not declarations. Promising stasis is untenable; imposing change without understanding often repeats past mistakes.',
    },
  },
  {
    id: 'hp47',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Votre PMO impose un outil de suivi individuel du temps par tâche à la minute. L'équipe agile y voit du flicage contraire à la confiance. Vous partagez leur analyse mais l'outil est obligatoire. Que faites-vous ?",
      en: 'Your PMO mandates a per-task, per-minute individual time-tracking tool. The agile team sees it as surveillance contrary to trust. You share their view, but the tool is mandatory. What do you do?',
    },
    options: [
      {
        fr: "Appliquer l'obligation, tout en remontant un retour argumenté au PMO",
        en: "Comply, while giving the PMO reasoned feedback",
      },
      { fr: "Laisser l'équipe saisir des données approximatives pour limiter la contrainte", en: "Let the team enter approximate data to limit the burden" },
      { fr: "Remplir l'outil vous-même à la place de l'équipe, chaque semaine", en: "Fill in the tool yourself in the team’s place, every week" },
      { fr: "Ignorer l'obligation au nom des valeurs et principes agiles", en: "Ignore the requirement in the name of agile values and principles" },
    ],
    correct: 0,
    explanation: {
      fr: "Intégrité : on ne sabote pas une règle qu'on conteste, on la conteste par les canaux légitimes avec des données. Encourager la triche détruirait votre autorité morale.",
      en: 'Integrity: you do not sabotage a rule you dispute, you challenge it through legitimate channels with data. Encouraging cheating would destroy your moral authority.',
    },
  },
  {
    id: 'hp48',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Un architecte senior quitte les réunions dès qu'on conteste ses choix (évitement), puis impose ses décisions par courriel le lendemain (forcing). L'équipe n'ose plus le contredire. Quel est le meilleur angle d'intervention ?",
      en: 'A senior architect leaves meetings whenever his choices are challenged (withdrawal), then imposes his decisions by email the next day (forcing). The team no longer dares contradict him. What is the best intervention angle?',
    },
    options: [
      {
        fr: "Un feedback individuel structuré et un accord sur la décision",
        en: "Structured individual feedback and an agreement on decision-making",
      },
      { fr: 'Faire valider tous ses courriels par vous', en: 'Have all his emails approved by you' },
      { fr: "Encourager l'équipe à répondre aux courriels", en: 'Encourage the team to push back on the emails' },
      { fr: 'Le remplacer par un architecte plus collaboratif', en: 'Replace him with a more collaborative architect' },
    ],
    correct: 0,
    explanation: {
      fr: "Un pattern comportemental se traite par un feedback factuel direct (comportement → impact) et un processus de décision explicite qui retire la place au forcing unilatéral. Contourner ou censurer évite le vrai sujet.",
      en: 'A behavioral pattern is addressed through direct factual feedback (behavior → impact) and an explicit decision process that removes room for unilateral forcing. Workarounds or censorship dodge the real issue.',
    },
  },
  {
    id: 'hp49',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Votre projet transfrontalier implique une équipe dont le pays traverse une crise politique grave. Les membres locaux sont distraits, anxieux, et certains évoquent l'exil. Les jalons locaux glissent. Quelle posture adoptez-vous ?",
      en: 'Your cross-border project includes a team whose country is in serious political crisis. Local members are distracted, anxious, and some mention emigrating. Local milestones are slipping. What posture do you adopt?',
    },
    options: [
      {
        fr: "Les personnes d'abord : flexibilité et plan de continuité co-construit",
        en: "People first: flexibility and a co-built continuity plan",
      },
      { fr: "Maintenir les exigences de délais : le projet prime sur la situation locale", en: "Maintain the schedule requirements: the project outweighs the local situation" },
      { fr: "Transférer immédiatement tout le travail à une autre équipe dans un autre pays", en: "Immediately transfer all the work to another team in another country" },
      { fr: "Éviter d'aborder la situation politique pour ne pas fragiliser l'équipe", en: "Avoid addressing the political situation so as not to unsettle the team" },
    ],
    correct: 0,
    explanation: {
      fr: "Humanité et gestion des risques ne s'opposent pas : soutenir les personnes ET construire la résilience avec elles (pas contre elles). Un retrait brutal détruirait la confiance et le savoir local.",
      en: 'Humanity and risk management are not opposites: support the people AND build resilience with them (not against them). An abrupt pull-out would destroy trust and local knowledge.',
    },
  },
  {
    id: 'hp50',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Le comité de direction vous propose de « prendre » à un autre chef de projet en difficulté ses deux meilleurs éléments pour sécuriser votre jalon stratégique. Vous connaissez l'impact que cela aurait sur son projet. Que faites-vous ?",
      en: 'The executive committee offers to “take” the two best people from a struggling fellow project manager to secure your strategic milestone. You know the impact this would have on his project. What do you do?',
    },
    options: [
      {
        fr: "Demander un arbitrage de portefeuille transparent",
        en: "Request a transparent portfolio arbitration",
      },
      { fr: "Accepter : votre projet est prioritaire", en: 'Accept: your project has priority' },
      { fr: 'Refuser par solidarité entre chefs de projet', en: 'Refuse out of solidarity between project managers' },
      { fr: "Accepter en négociant discrètement un prêt temporaire de ressources avec l'autre chef de projet", en: "Accept while discreetly negotiating a temporary resource loan with the other project manager" },
    ],
    correct: 0,
    explanation: {
      fr: "L'allocation des ressources entre projets est une décision de portefeuille qui exige transparence et vision globale de la valeur — pas un accord bilatéral opportuniste ni un réflexe de solidarité aveugle.",
      en: 'Resource allocation across projects is a portfolio decision requiring transparency and a global value view — not an opportunistic bilateral deal or blind solidarity reflex.',
    },
  },

  // ─────────────── PROCESS hq01–hq30 ───────────────
  {
    id: 'hq01',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "BAC = 500 k€, EV = 200 k€, AC = 260 k€, PV = 250 k€. Le dérapage de coût est jugé ATYPIQUE (non récurrent). Quelle est l'EAC la plus appropriée ?",
      en: 'BAC = $500K, EV = $200K, AC = $260K, PV = $250K. The cost overrun is deemed ATYPICAL (non-recurring). What is the most appropriate EAC?',
    },
    options: [
      { fr: '560 k€ (EAC = AC + BAC − EV)', en: '$560K (EAC = AC + BAC − EV)' },
      { fr: '650 k€ (EAC = BAC / CPI)', en: '$650K (EAC = BAC / CPI)' },
      { fr: '500 k€ (EAC = BAC)', en: '$500K (EAC = BAC)' },
      { fr: '585 k€ (EAC = AC + (BAC−EV)/CPI)', en: '$585K (EAC = AC + (BAC−EV)/CPI)' },
    ],
    correct: 0,
    explanation: {
      fr: "Écart atypique → le reste du travail se fera au coût budgété : EAC = AC + (BAC − EV) = 260 + 300 = 560 k€. BAC/CPI (= 650) suppose un écart récurrent ; la formule avec /CPI projette la sous-performance.",
      en: 'Atypical variance → remaining work at budgeted cost: EAC = AC + (BAC − EV) = 260 + 300 = $560K. BAC/CPI (= 650) assumes a recurring variance; the /CPI formula projects the underperformance.',
    },
  },
  {
    id: 'hq02',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "BAC = 400 k€, EV = 160 k€, AC = 200 k€. La direction exige de tenir le budget initial. Quel TCPI faut-il atteindre et qu'en conclure ?",
      en: 'BAC = $400K, EV = $160K, AC = $200K. Management demands the original budget be met. What TCPI is required and what does it imply?',
    },
    options: [
      {
        fr: "TCPI = 1,2 : 20 % d'efficacité en plus, sans doute irréaliste",
        en: "TCPI = 1.2: 20% more efficiency, probably unrealistic",
      },
      { fr: "TCPI = 0,8 : le budget sera tenu sans effort particulier de l'équipe", en: "TCPI = 0.8: the budget will be met without any particular effort from the team" },
      { fr: "TCPI = 1,0 : la performance actuelle suffit pour respecter le budget", en: "TCPI = 1.0: current performance is enough to meet the budget" },
      { fr: "TCPI = 2,0 : il faudrait doubler la productivité de l'équipe", en: "TCPI = 2.0: the team’s productivity would have to double" },
    ],
    correct: 0,
    explanation: {
      fr: "TCPI = (BAC − EV)/(BAC − AC) = 240/200 = 1,2. Avec un CPI actuel de 0,8, exiger 1,2 signifie une amélioration de 50 % de l'efficacité : signal fort pour renégocier budget ou périmètre.",
      en: 'TCPI = (BAC − EV)/(BAC − AC) = 240/200 = 1.2. With a current CPI of 0.8, demanding 1.2 means a 50% efficiency jump: a strong signal to renegotiate budget or scope.',
    },
  },
  {
    id: 'hq03',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Contrat à prix fixe avec intéressement (FPIF) : prix cible 110 k€, coût cible 100 k€, partage 80/20, plafond (ceiling) 126 k€. Quel est le point d'hypothèse totale (PTA) ?",
      en: 'Fixed Price Incentive Fee (FPIF) contract: target price $110K, target cost $100K, share ratio 80/20, ceiling price $126K. What is the Point of Total Assumption (PTA)?',
    },
    options: [
      { fr: '120 k€', en: '$120K' },
      { fr: '126 k€', en: '$126K' },
      { fr: '110 k€', en: '$110K' },
      { fr: '130 k€', en: '$130K' },
    ],
    correct: 0,
    explanation: {
      fr: 'PTA = coût cible + (plafond − prix cible)/part acheteur = 100 + (126 − 110)/0,8 = 100 + 20 = 120 k€. Au-delà, chaque euro de coût supplémentaire est à 100 % à la charge du fournisseur.',
      en: 'PTA = target cost + (ceiling − target price)/buyer share = 100 + (126 − 110)/0.8 = 100 + 20 = $120K. Beyond it, every extra cost dollar is 100% the seller’s burden.',
    },
  },
  {
    id: 'hq04',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Activités : A(4j) → B(6j) → D(5j) et A(4j) → C(8j) → D(5j). B et C convergent vers D. Quelle est la marge totale de B ?",
      en: 'Activities: A(4d) → B(6d) → D(5d) and A(4d) → C(8d) → D(5d). B and C both feed D. What is B’s total float?',
    },
    options: [
      { fr: '2 jours', en: '2 days' },
      { fr: '0 jour', en: '0 days' },
      { fr: '4 jours', en: '4 days' },
      { fr: '6 jours', en: '6 days' },
    ],
    correct: 0,
    explanation: {
      fr: "Chemin par C : 4+8+5 = 17j (critique). Chemin par B : 4+6+5 = 15j. Marge de B = 17 − 15 = 2 jours. B peut glisser de 2 jours avant que D — et la fin — soient impactés.",
      en: 'Path via C: 4+8+5 = 17d (critical). Path via B: 4+6+5 = 15d. B’s float = 17 − 15 = 2 days. B can slip 2 days before D — and the finish — are affected.',
    },
  },
  {
    id: 'hq05',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Un risque a 30 % de probabilité d'un impact de −200 k€. Une mesure d'atténuation coûtant 25 k€ ramènerait la probabilité à 10 %. Faut-il la mettre en œuvre selon l'EMV ?",
      en: 'A risk has a 30% probability of a −$200K impact. A mitigation costing $25K would reduce the probability to 10%. Should it be implemented per EMV?',
    },
    options: [
      {
        fr: "Oui : l'EMV passe de −60 k€ à −45 k€, gain net de 15 k€",
        en: "Yes: EMV goes from −€60k to −€45k, a net gain of €15k",
      },
      { fr: 'Non : 25 k€ de coût certain est pire qu’un risque incertain', en: 'No: a certain $25K cost is worse than an uncertain risk' },
      { fr: 'Non : l’EMV après atténuation est identique', en: 'No: post-mitigation EMV is identical' },
      { fr: 'Oui : toute atténuation est toujours rentable', en: 'Yes: any mitigation is always worth it' },
    ],
    correct: 0,
    explanation: {
      fr: 'EMV avant = 0,3 × (−200) = −60 k€. EMV après = 0,1 × (−200) − 25 = −45 k€. L’atténuation améliore la position espérée de 15 k€ : elle se justifie économiquement.',
      en: 'EMV before = 0.3 × (−200) = −$60K. EMV after = 0.1 × (−200) − 25 = −$45K. The mitigation improves the expected position by $15K: economically justified.',
    },
  },
  {
    id: 'hq06',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Sur la carte de contrôle du processus de tests, 8 mesures consécutives sont au-dessus de la moyenne mais dans les limites de contrôle. Que faut-il conclure ?",
      en: 'On the testing process control chart, 8 consecutive measurements fall above the mean but within control limits. What should you conclude?',
    },
    options: [
      {
        fr: "Règle des sept : processus probablement hors contrôle, à investiguer",
        en: "Rule of seven: process likely out of control, investigate",
      },
      { fr: "Tout va bien : les mesures restent dans les limites de contrôle supérieures", en: "All is well: measurements remain within the upper control limits" },
      { fr: "Il faut élargir les limites de contrôle pour refléter la réalité observée", en: "The control limits must be widened to reflect the observed reality" },
      { fr: "C'est une variation aléatoire normale due aux causes communes du processus", en: "It is normal random variation due to the process’s common causes" },
    ],
    correct: 0,
    explanation: {
      fr: "Sept points consécutifs (ou plus) du même côté de la moyenne violent la règle des sept : la probabilité d'un tel motif aléatoire est infime. Une cause assignable est à rechercher même sans dépassement des limites.",
      en: 'Seven or more consecutive points on one side of the mean violate the rule of seven: such a random pattern is highly improbable. An assignable cause must be sought even without limit breaches.',
    },
  },
  {
    id: 'hq07',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Après avoir mis en œuvre la réponse « transférer » sur un risque majeur (sous-traitance), l'équipe identifie que le sous-traitant pourrait défaillir. Comment qualifier ce nouveau risque ?",
      en: 'After implementing a “transfer” response on a major risk (outsourcing), the team identifies that the subcontractor could default. How is this new risk classified?',
    },
    options: [
      { fr: "Un risque secondaire, à traiter comme les autres", en: "A secondary risk, to be handled like any other" },
      { fr: "Un risque résiduel, accepté par définition une fois la réponse mise en œuvre", en: "A residual risk, accepted by definition once the response is implemented" },
      { fr: 'Un problème (issue) à consigner', en: 'An issue to be logged' },
      { fr: 'Une contrainte contractuelle', en: 'A contractual constraint' },
    ],
    correct: 0,
    explanation: {
      fr: "Risque secondaire = risque créé PAR la réponse à un autre risque. Il entre au registre avec sa propre analyse. Le risque résiduel est ce qui RESTE du risque initial après la réponse.",
      en: 'Secondary risk = a risk created BY the response to another risk. It enters the register with its own analysis. Residual risk is what REMAINS of the original risk after the response.',
    },
  },
  {
    id: 'hq08',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le diagramme de flux cumulé (CFD) de l'équipe montre une bande « En cours » qui s'élargit continuellement depuis 4 semaines, tandis que la bande « Terminé » croît à peine. Que se passe-t-il ?",
      en: 'The team’s Cumulative Flow Diagram shows the “In Progress” band continuously widening for 4 weeks while the “Done” band barely grows. What is happening?',
    },
    options: [
      {
        fr: "Trop de travail en cours et un débit en baisse : limiter le WIP",
        en: "Too much work in progress and falling throughput: limit WIP",
      },
      { fr: "L'équipe accélère : de plus en plus de travail est engagé chaque semaine", en: "The team is accelerating: more and more work is committed each week" },
      { fr: "Le backlog est trop petit pour alimenter correctement l'équipe", en: "The backlog is too small to properly feed the team" },
      { fr: "Le diagramme de flux cumulé est mal construit et ne signifie rien", en: "The cumulative flow diagram is badly built and means nothing" },
    ],
    correct: 0,
    explanation: {
      fr: "Dans un CFD, l'épaisseur de la bande = WIP et la pente de « Terminé » = débit. Une bande qui gonfle avec un débit plat signale un goulot : selon la loi de Little, le temps de cycle se dégrade.",
      en: 'In a CFD, band thickness = WIP and the “Done” slope = throughput. A swelling band with flat throughput signals a bottleneck: by Little’s law, cycle time is degrading.',
    },
  },
  {
    id: 'hq09',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Il reste 400 points de backlog priorisé. La vélocité des 6 derniers sprints : 42, 38, 45, 40, 36, 39 (sprints de 2 semaines). Le sponsor demande « une date fiable ». Quelle réponse est la plus professionnelle ?",
      en: 'The prioritized backlog holds 400 remaining points. Velocity over the last 6 sprints: 42, 38, 45, 40, 36, 39 (2-week sprints). The sponsor asks for “a reliable date”. What is the most professional answer?',
    },
    options: [
      {
        fr: "Une fourchette d'environ 9 à 12 sprints, affinée à chaque sprint",
        en: "A range of about 9 to 12 sprints, refined every sprint",
      },
      { fr: "Une date unique : 400/40 = 10 sprints exactement, sans marge d'incertitude", en: "A single date: 400/40 = exactly 10 sprints, with no margin of uncertainty" },
      { fr: "Refuser de s'engager : l'agilité ne permet pas de faire de prévision", en: "Refuse to commit: agility does not allow forecasting" },
      { fr: "La date la plus optimiste possible, pour rassurer le sponsor", en: "The most optimistic date possible, to reassure the sponsor" },
    ],
    correct: 0,
    explanation: {
      fr: "Prévision honnête = fourchette fondée sur la variabilité observée (36 → ~11,1 sprints ; 45 → ~8,9). Une date unique cache l'incertitude ; refuser de prévoir est un mythe agile.",
      en: 'Honest forecasting = a range based on observed variability (36 → ~11.1 sprints; 45 → ~8.9). A single date hides uncertainty; refusing to forecast is an agile myth.',
    },
  },
  {
    id: 'hq10',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre projet hybride : le socle matériel suit un cycle prédictif avec CCB, l'applicatif est agile avec re-priorisation continue. Un changement touche LES DEUX volets. Comment le traiter ?",
      en: 'Your hybrid project: the hardware platform follows a predictive cycle with a CCB, the software is agile with continuous reprioritization. A change affects BOTH streams. How should it be handled?',
    },
    options: [
      {
        fr: "Analyse d'impact intégrée, puis décision coordonnée CCB + backlog",
        en: "Integrated impact analysis, then a coordinated CCB + backlog decision",
      },
      { fr: 'Le CCB décide seul pour tout le projet', en: 'The CCB alone decides for the whole project' },
      { fr: 'Le Product Owner décide seul pour tout', en: 'The Product Owner alone decides for everything' },
      { fr: "Traiter les deux volets du projet indépendamment, sans aucune coordination entre eux", en: "Handle the two project strands independently, with no coordination between them" },
    ],
    correct: 0,
    explanation: {
      fr: "En hybride, chaque volet garde son mécanisme de changement, mais l'analyse d'impact et la décision doivent être coordonnées : un changement transverse traité en silos crée des incohérences d'intégration.",
      en: 'In hybrid, each stream keeps its change mechanism, but impact analysis and the decision must be coordinated: a cross-cutting change handled in silos creates integration inconsistencies.',
    },
  },
  {
    id: 'hq11',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "L'équipe déclare une story « terminée » : code livré et testé unitairement. Le PO la rejette : la DoD exige les tests d'intégration et la documentation. L'équipe répond que « la DoD est trop lourde pour tenir la vélocité ». Que faire ?",
      en: 'The team declares a story “done”: code delivered and unit tested. The PO rejects it: the DoD requires integration tests and documentation. The team says “the DoD is too heavy to sustain velocity”. What should be done?',
    },
    options: [
      {
        fr: "Maintenir la DoD ; en débattre l'évolution en rétrospective",
        en: "Keep the DoD; debate its evolution in the retrospective",
      },
      { fr: "Assouplir la DoD immédiatement pour que la vélocité de l'équipe reste tenable", en: "Relax the DoD immediately so the team’s velocity remains sustainable" },
      { fr: 'Créer une story séparée « finition » pour plus tard', en: 'Create a separate “finishing” story for later' },
      { fr: 'Laisser le PO décider story par story', en: 'Let the PO decide story by story' },
    ],
    correct: 0,
    explanation: {
      fr: "Contourner la DoD fabrique de la dette invisible et une fausse vélocité. La DoD est un engagement de qualité : elle s'applique telle quelle et n'évolue que par décision collective consciente.",
      en: 'Bypassing the DoD manufactures invisible debt and fake velocity. The DoD is a quality commitment: it applies as-is and evolves only through a conscious collective decision.',
    },
  },
  {
    id: 'hq12',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "À 70 % d'avancement, le client exige une fonctionnalité « incontournable » non prévue. Le contrat est au forfait. L'analyse : +8 semaines, +120 k€. Le client refuse tout avenant : « C'était implicite. » Que faites-vous ?",
      en: 'At 70% completion, the customer demands an “essential” unplanned feature. The contract is fixed-price. Analysis: +8 weeks, +$120K. The customer refuses any amendment: “It was implied.” What do you do?',
    },
    options: [
      {
        fr: "Revenir à la baseline signée et négocier, puis suivre le processus de différend",
        en: "Return to the signed baseline and negotiate, then follow the dispute process",
      },
      { fr: "Réaliser la fonctionnalité sans changement formel pour préserver la relation avec le client", en: "Build the feature without a formal change to preserve the relationship with the client" },
      { fr: "Refuser sèchement en citant le contrat, sans chercher de solution avec le client", en: "Refuse curtly by citing the contract, without seeking a solution with the client" },
      { fr: "Réduire la qualité ailleurs sur le projet pour absorber le coût de la fonctionnalité", en: "Reduce quality elsewhere on the project to absorb the feature’s cost" },
    ],
    correct: 0,
    explanation: {
      fr: "La référence documentée (périmètre, exigences) est la base factuelle du différend. La démarche : clarifier, négocier des options, puis processus de réclamation contractuel. Céder sans avenant crée un précédent ruineux.",
      en: 'The documented baseline (scope, requirements) is the factual basis of the dispute. The path: clarify, negotiate options, then the contractual claims process. Yielding without an amendment sets a ruinous precedent.',
    },
  },
  {
    id: 'hq13',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le déploiement final exige une bascule irréversible d'un système legacy avec 4 heures d'interruption maximum tolérée. Quelle pratique réduit LE PLUS le risque de bascule ?",
      en: 'Final deployment requires an irreversible cutover from a legacy system with at most 4 hours of tolerated downtime. Which practice MOST reduces cutover risk?',
    },
    options: [
      {
        fr: "Des répétitions chronométrées avec go/no-go et retour arrière testé",
        en: "Timed rehearsals with go/no-go and a tested rollback",
      },
      { fr: "Une équipe renforcée mobilisée le jour J pour traiter les incidents", en: "A reinforced team mobilized on D-day to handle incidents" },
      { fr: "Un planning de bascule détaillé et validé en comité de pilotage", en: "A detailed cutover plan validated by the steering committee" },
      { fr: "Une communication renforcée vers tous les utilisateurs avant la bascule", en: "Reinforced communication to all users ahead of the cutover" },
    ],
    correct: 0,
    explanation: {
      fr: "Pour un événement irréversible à fenêtre contrainte, seule la répétition en conditions réelles valide les durées, révèle les surprises et entraîne les équipes. Un plan non répété reste une hypothèse.",
      en: 'For an irreversible, time-boxed event, only realistic rehearsal validates durations, surfaces surprises and trains the teams. An unrehearsed plan is still a hypothesis.',
    },
  },
  {
    id: 'hq14',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Trois fournisseurs pour un composant critique. Pondération : technique 50 %, coût 30 %, délais 20 %. Notes (T/C/D) — A : 9/5/6 ; B : 7/8/8 ; C : 6/9/8. Qui gagne au modèle de notation pondérée ?",
      en: 'Three vendors for a critical component. Weights: technical 50%, cost 30%, schedule 20%. Scores (T/C/S) — A: 9/5/6; B: 7/8/8; C: 6/9/8. Who wins the weighted scoring model?',
    },
    options: [
      { fr: 'B (7,5 ; A = 7,2 ; C = 7,3)', en: 'B (7.5; A = 7.2; C = 7.3)' },
      { fr: 'A : la meilleure note technique doit l’emporter', en: 'A: the best technical score must win' },
      { fr: 'C : le moins cher et le plus rapide', en: 'C: cheapest and fastest' },
      { fr: 'Aucun : il faut relancer l’appel d’offres', en: 'None: the tender must be re-run' },
    ],
    correct: 0,
    explanation: {
      fr: "A = 9(0,5)+5(0,3)+6(0,2) = 7,2. B = 3,5+2,4+1,6 = 7,5. C = 3+2,7+1,6 = 7,3. B l’emporte : la note pondérée additionne chaque note multipliée par le poids de son critère. Le modèle (critères, poids, échelles) doit être défini AVANT l’évaluation des offres pour rester objectif.",
      en: 'A = 9(0.5)+5(0.3)+6(0.2) = 7.2. B = 3.5+2.4+1.6 = 7.5. C = 3+2.7+1.6 = 7.3. B wins: the weighted score adds each score multiplied by its criterion weight. The model (criteria, weights, scales) must be defined BEFORE the bids are evaluated to stay objective.',
    },
  },
  {
    id: 'hq15',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "L'équipe hésite sur une technologie inconnue au cœur de l'architecture. Le débat d'experts dure depuis deux semaines sans conclusion. Quelle pratique agile tranche le plus efficacement ?",
      en: 'The team is unsure about an unknown technology at the heart of the architecture. The expert debate has lasted two weeks without conclusion. Which agile practice settles it most effectively?',
    },
    options: [
      {
        fr: "Un spike time-boxé avec critères de décision préalables",
        en: "A time-boxed spike with decision criteria set in advance",
      },
      { fr: "Poursuivre le débat d'experts avec un panel élargi à d'autres spécialistes", en: "Continue the expert debate with a panel widened to other specialists" },
      { fr: "Choisir la technologie la plus répandue sur le marché, par prudence", en: "Choose the most widespread technology on the market, out of caution" },
      { fr: "Reporter la décision à la fin de la release, quand on en saura plus", en: "Postpone the decision to the end of the release, when more is known" },
    ],
    correct: 0,
    explanation: {
      fr: "Quand le débat théorique s'enlise, l'expérimentation courte et cadrée (spike) achète de l'information réelle. Les critères définis avant l'essai évitent que le prototype relance le débat.",
      en: 'When theoretical debate stalls, a short framed experiment (spike) buys real information. Criteria set before the trial prevent the prototype from reigniting the debate.',
    },
  },
  {
    id: 'hq16',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre registre des risques contient 85 risques « verts » jamais revus depuis 6 mois, tandis que les 3 derniers incidents majeurs n'y figuraient pas. Quel est le problème de FOND du management des risques ?",
      en: 'Your risk register holds 85 “green” risks untouched for 6 months, while the last 3 major incidents were never in it. What is the FUNDAMENTAL risk management problem?',
    },
    options: [
      {
        fr: "Un rituel documentaire, sans réévaluation vivante des risques",
        en: "A paperwork ritual, with no live reassessment of risks",
      },
      { fr: "Le registre contient simplement trop de risques pour pouvoir être suivi", en: "The register simply contains too many risks to be followed" },
      { fr: "L'échelle de cotation est mal calibrée et classe tout en risque faible", en: "The rating scale is poorly calibrated and rates everything as low risk" },
      { fr: "Il manque un outil de gestion des risques dédié pour automatiser le suivi", en: "A dedicated risk management tool is missing to automate tracking" },
    ],
    correct: 0,
    explanation: {
      fr: "Un registre statique qui rate les vrais incidents révèle un processus mort : le management des risques exige des revues régulières, la clôture des risques obsolètes et une veille active des signaux émergents.",
      en: 'A static register that misses real incidents reveals a dead process: risk management demands regular reviews, closing stale risks and actively scanning for emerging signals.',
    },
  },
  {
    id: 'hq17',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Activité B (durée 5j) doit démarrer 3 jours APRÈS le début de l'activité A (durée 10j) : liaison début-début + décalage de 3j. A commence au jour 1. Quand B se termine-t-elle au plus tôt ?",
      en: 'Activity B (5d) must start 3 days AFTER activity A (10d) starts: start-to-start link with a 3-day lag. A starts on day 1. When does B finish at the earliest?',
    },
    options: [
      { fr: 'Fin du jour 8', en: 'End of day 8' },
      { fr: 'Fin du jour 15', en: 'End of day 15' },
      { fr: 'Fin du jour 18', en: 'End of day 18' },
      { fr: 'Fin du jour 13', en: 'End of day 13' },
    ],
    correct: 0,
    explanation: {
      fr: 'SS + 3j : B démarre au début du jour 4 (A ayant commencé au jour 1) et dure 5 jours → fin du jour 8. La liaison SS ne dépend pas de la FIN de A.',
      en: 'SS + 3d lag: B starts at the beginning of day 4 (A started day 1) and lasts 5 days → end of day 8. An SS link does not depend on A’s FINISH.',
    },
  },
  {
    id: 'hq18',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le comité vous reproche de re-planifier « trop souvent » : trois références de base d'échéancier en un an. Chaque re-baseline a été approuvée après des changements majeurs de périmètre. Que répondez-vous ?",
      en: 'The committee criticizes you for rebaselining “too often”: three schedule baselines in a year. Each rebaseline was approved after major scope changes. How do you respond?',
    },
    options: [
      {
        fr: "Seule une demande approuvée change la baseline ; traiter la volatilité du périmètre en amont",
        en: "Only an approved change alters the baseline; address scope volatility upstream",
      },
      { fr: "Promettre au comité de ne plus jamais re-baseliner, quoi qu'il arrive au périmètre", en: "Promise the committee never to rebaseline again, whatever happens to scope" },
      { fr: "Cesser de faire approuver les re-baselines pour éviter les reproches du comité", en: "Stop having rebaselines approved to avoid the committee’s criticism" },
      { fr: "Absorber les futurs changements sans modifier la référence de base de l'échéancier", en: "Absorb future changes without altering the schedule baseline" },
    ],
    correct: 0,
    explanation: {
      fr: "Re-baseliner après changement approuvé est le processus correct ; ne pas le faire détruirait la valeur de mesure de l'EVM. La question légitime du comité porte sur la stabilité du périmètre, pas sur le processus.",
      en: 'Rebaselining after approved changes is the correct process; not doing so would destroy EVM’s measurement value. The committee’s legitimate question is about scope stability, not the process.',
    },
  },
  {
    id: 'hq19',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Vous devez choisir : développer en interne (600 k€, 9 mois, compétence conservée) ou acheter une solution (400 k€ licence + 80 k€/an, opérationnelle en 3 mois, dépendance éditeur). Le projet vit 5 ans. Quelle analyse est correcte ?",
      en: 'You must choose: build in-house ($600K, 9 months, retained competency) or buy a solution ($400K license + $80K/yr, live in 3 months, vendor lock-in). The product lives 5 years. Which analysis is correct?',
    },
    options: [
      {
        fr: "Sur 5 ans achat = 800 k€ vs build = 600 k€, mais en tenant compte du time-to-value et du risque",
        en: "Over 5 years buy = €800k vs build = €600k, but factor in time-to-value and risk",
      },
      { fr: "Acheter : la solution est moins chère à l'acquisition, donc meilleure globalement", en: "Buy: it is cheaper to acquire, hence better overall" },
      { fr: "Développer : le développement interne est toujours préférable car il permet de garder la compétence en interne", en: "Build: in-house development is always preferable as it keeps the skills in-house" },
      { fr: "Le coût total étant proche, le choix est indifférent et peut se faire au hasard", en: "Total cost being close, the choice is immaterial and can be made at random" },
    ],
    correct: 0,
    explanation: {
      fr: "Analyse make-or-buy complète : coût total de possession (400 + 5×80 = 800 vs 600), MAIS aussi valeur du délai, risques (lock-in vs exécution interne) et alignement stratégique. Le coût seul est une analyse tronquée.",
      en: 'A full make-or-buy analysis: total cost of ownership (400 + 5×80 = 800 vs 600), BUT also value of time, risks (lock-in vs internal execution) and strategic fit. Cost alone is a truncated analysis.',
    },
  },
  {
    id: 'hq20',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Mi-sprint, le PO veut ajouter une story urgente au sprint en cours. Le Scrum Master rappelle que l'objectif de sprint serait compromis. La story est réellement urgente (faille de sécurité). Quelle est la bonne réponse de l'équipe ?",
      en: 'Mid-sprint, the PO wants to add an urgent story to the current sprint. The Scrum Master notes the sprint goal would be compromised. The story is genuinely urgent (security flaw). What is the team’s correct response?',
    },
    options: [
      {
        fr: "Négocier avec le PO : intégrer l'urgence en sortant un volume équivalent",
        en: "Negotiate with the PO: add the urgent story by removing equivalent volume",
      },
      { fr: "Refuser catégoriquement : le sprint backlog est intouchable une fois le sprint commencé", en: "Flatly refuse: the sprint backlog is untouchable once the sprint has started" },
      { fr: "Tout accepter : l'urgence prime toujours sur l'objectif de sprint", en: "Accept everything: urgency always outweighs the sprint goal" },
      { fr: "Annuler le sprint systématiquement et en démarrer un nouveau", en: "Systematically cancel the sprint and start a new one" },
    ],
    correct: 0,
    explanation: {
      fr: "Le sprint backlog est un plan de l'équipe, pas une prison : face à une vraie urgence, l'équipe et le PO renégocient le périmètre du sprint. L'annulation du sprint est réservée aux objectifs devenus obsolètes.",
      en: 'The sprint backlog is the team’s plan, not a prison: facing a real emergency, team and PO renegotiate sprint scope. Sprint cancellation is reserved for an obsolete sprint goal.',
    },
  },
  {
    id: 'hq21',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre projet réglementaire doit livrer au 1er mars (loi). Monte-Carlo sur l'échéancier : P50 = 15 février, P80 = 20 mars. Que présentez-vous à la gouvernance ?",
      en: 'Your regulatory project must deliver by March 1 (law). Schedule Monte-Carlo: P50 = February 15, P80 = March 20. What do you present to governance?',
    },
    options: [
      {
        fr: "Le risque quantifié : 50 à 80 % de manquer la date, avec des options de réduction",
        en: "The quantified risk: 50-80% chance of missing the date, with mitigation options",
      },
      { fr: "La P50 : le projet livrera le 15 février, ce qui laisse une marge confortable", en: "P50: the project will deliver on February 15, leaving a comfortable margin" },
      { fr: "La P80 retenue pour être prudent, sans autre analyse des risques ni option", en: "P80 taken to be prudent, with no further risk analysis or option" },
      { fr: "La date légale comme engagement ferme, par principe, sans regarder les probabilités", en: "The legal date as a firm commitment, on principle, ignoring the probabilities" },
    ],
    correct: 0,
    explanation: {
      fr: "P50 avant la date légale mais P80 après : la probabilité de dépassement est substantielle. Pour une contrainte légale, on présente la distribution ET des actions pour ramener le risque au seuil acceptable.",
      en: 'P50 before the legal date but P80 after: the overrun probability is substantial. For a legal constraint, present the distribution AND actions to bring risk within acceptable thresholds.',
    },
  },
  {
    id: 'hq22',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Un livrable a été accepté formellement il y a deux mois. Le client découvre aujourd'hui un défaut majeur dans ce livrable, dû à une exigence mal spécifiée PAR LE CLIENT. Qui paie la correction et sur quelle base ?",
      en: 'A deliverable was formally accepted two months ago. The customer now finds a major defect in it, caused by a requirement mis-specified BY THE CUSTOMER. Who pays for the fix and on what basis?',
    },
    options: [
      {
        fr: "Cela dépend du contrat : un différend contractuel factuel",
        en: "It depends on the contract: a factual contractual dispute",
      },
      { fr: 'Le fournisseur : la qualité est sa responsabilité absolue', en: 'The seller: quality is their absolute responsibility' },
      { fr: 'Le client : il a accepté le livrable', en: 'The customer: they accepted the deliverable' },
      { fr: 'Moitié-moitié par équité', en: 'Fifty-fifty out of fairness' },
    ],
    correct: 0,
    explanation: {
      fr: "L'acceptation formelle et l'origine du défaut (spécification client) sont des faits contractuels : garanties, limites de responsabilité et clauses de spécification déterminent la réponse. Les règles générales toutes faites sont fausses.",
      en: 'Formal acceptance and the defect’s origin (customer specification) are contractual facts: warranties, liability limits and specification clauses determine the answer. One-size-fits-all rules are wrong.',
    },
  },
  {
    id: 'hq23',
    domain: 'people',
    difficulty: 'hard',
    question: {
      fr: "Votre burndown de sprint est parfaitement linéaire chaque sprint, du premier au dernier jour. Plutôt que de vous rassurer, cela vous alerte. Pourquoi ?",
      en: 'Your sprint burndown is perfectly linear every sprint, first day to last. Rather than reassuring you, it worries you. Why?',
    },
    options: [
      {
        fr: "Une courbe trop lisse suggère des mises à jour de complaisance",
        en: "An overly smooth curve suggests complacent updates",
      },
      { fr: "Une burndown linéaire signale un manque d'ambition", en: 'A linear burndown signals lack of ambition' },
      { fr: 'La vélocité devrait accélérer en fin de sprint', en: 'Velocity should accelerate late in the sprint' },
      { fr: "Rien : c'est le comportement idéal attendu", en: 'Nothing: it is the expected ideal behavior' },
    ],
    correct: 0,
    explanation: {
      fr: "Les données trop propres sont un signal d'alarme classique : le travail réel produit des plateaux et des chutes. Une linéarité parfaite répétée suggère que l'outil est « nourri » pour paraître bien, pas pour piloter.",
      en: 'Too-clean data is a classic red flag: real work produces plateaus and drops. Repeated perfect linearity suggests the tool is being “fed” to look good, not to steer.',
    },
  },
  {
    id: 'hq24',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Deux activités critiques exigent le même banc de test unique la même semaine. L'activité X a 0 jour de marge, l'activité Y en a 4. Le nivellement des ressources vous fait décaler Y. Quelle conséquence devez-vous vérifier EN PRIORITÉ ?",
      en: 'Two critical activities need the same unique test rig in the same week. Activity X has 0 days float, activity Y has 4. Resource leveling makes you shift Y. Which consequence must you check FIRST?',
    },
    options: [
      {
        fr: "Que le décalage de Y ne consomme pas toute sa marge ni ne crée un chemin critique",
        en: "That delaying Y does not use up all its float nor create a new critical path",
      },
      { fr: "Que X pourrait plutôt être décalée, si elle disposait de davantage de marge totale disponible", en: "That X could be delayed instead, if it had more total float available" },
      { fr: "Le coût de location d'un second banc de test pour traiter les deux activités", en: "The rental cost of a second test bench to handle both activities" },
      { fr: "L'accord de l'équipe de Y, qui doit accepter le décalage de son activité", en: "The Y team’s agreement, which must accept the delay of its activity" },
    ],
    correct: 0,
    explanation: {
      fr: "Le nivellement consomme les marges : décaler Y de 4 jours la rend critique à son tour. Il faut recalculer le réseau après nivellement — les marges d'hier ne valent plus après décalage.",
      en: 'Leveling consumes float: shifting Y by 4 days makes it critical in turn. The network must be recomputed after leveling — yesterday’s floats no longer hold after the shift.',
    },
  },
  {
    id: 'hq25',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Un auditeur découvre que la version déployée en production diffère de la version validée en recette : un correctif « urgent » a été poussé sans trace. Quel processus a fait défaut ?",
      en: 'An auditor finds the production version differs from the acceptance-tested version: an “urgent” fix was pushed without a trace. Which process failed?',
    },
    options: [
      {
        fr: "La gestion de configuration",
        en: "Configuration management",
      },
      { fr: 'La planification des tests', en: 'Test planning' },
      { fr: "L'estimation des charges", en: 'Effort estimation' },
      { fr: 'La gestion des parties prenantes', en: 'Stakeholder management' },
    ],
    correct: 0,
    explanation: {
      fr: "La gestion de configuration garantit l'identification, la traçabilité et l'intégrité des versions livrées. Un écart non tracé entre recette et production est sa défaillance type — même pour les correctifs urgents, une procédure accélérée tracée doit exister.",
      en: 'Configuration management ensures identification, traceability and integrity of delivered versions. An untraced gap between staging and production is its typical failure — even urgent fixes need a traced expedited path.',
    },
  },
  {
    id: 'hq26',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "Votre plan de management prévoit un seuil d'escalade : écart de coût > 10 %. Le CPI est à 0,93 depuis 3 mois (écart 7 %) mais la tendance se dégrade régulièrement de 1 point par mois. Que faites-vous ?",
      en: 'Your management plan sets an escalation threshold: cost variance > 10%. CPI has been 0.93 for 3 months (7% variance) but the trend steadily worsens by 1 point per month. What do you do?',
    },
    options: [
      {
        fr: "Agir sur la tendance et informer la gouvernance sans attendre le seuil",
        en: "Act on the trend and inform governance without waiting for the threshold",
      },
      { fr: 'Attendre le franchissement des 10 % : le seuil fait foi', en: 'Wait for the 10% breach: the threshold rules' },
      { fr: 'Relever le seuil à 15 % pour éviter l’escalade', en: 'Raise the threshold to 15% to avoid escalation' },
      { fr: "Reclasser des coûts pour améliorer le CPI", en: 'Reclassify costs to improve CPI' },
    ],
    correct: 0,
    explanation: {
      fr: "Les seuils déclenchent l'escalade obligatoire, ils n'interdisent pas d'agir avant. Une tendance dégradée prévisible se traite de manière proactive — attendre le seuil, c'est piloter dans le rétroviseur.",
      en: 'Thresholds trigger mandatory escalation; they do not forbid earlier action. A predictable worsening trend is managed proactively — waiting for the threshold is driving by the rearview mirror.',
    },
  },
  {
    id: 'hq27',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "En approche prédictive, votre sponsor demande pourquoi vous détaillez le plan des 3 prochains mois mais laissez les phases ultérieures en macro-lots. Quelle technique justifiez-vous ?",
      en: 'In a predictive approach, your sponsor asks why you detail the next 3 months’ plan but leave later phases as high-level chunks. Which technique are you justifying?',
    },
    options: [
      {
        fr: "La planification par vagues successives",
        en: "Rolling-wave planning",
      },
      { fr: "Le manque de temps de planification disponible pour le chef de projet", en: "The lack of planning time available to the project manager" },
      { fr: "Une planification agile déguisée", en: 'Disguised agile planning' },
      { fr: 'La réserve pour aléas d’échéancier', en: 'Schedule contingency reserve' },
    ],
    correct: 0,
    explanation: {
      fr: "La planification par vagues est une élaboration progressive légitime EN PRÉDICTIF : détailler tôt ce qui est lointain fabrique de la fausse précision qui devra être re-planifiée.",
      en: 'Rolling wave planning is legitimate progressive elaboration WITHIN predictive: detailing the far future early manufactures false precision that will need replanning.',
    },
  },
  {
    id: 'hq28',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Le client signe la recette mais demande « juste avant la clôture » de conserver l'équipe deux mois de plus « au cas où », sans avenant. La clôture officielle libérerait 6 personnes attendues sur d'autres projets. Que faites-vous ?",
      en: 'The customer signs acceptance but asks “just before closure” to keep the team two more months “just in case”, without an amendment. Official closure would free 6 people expected on other projects. What do you do?',
    },
    options: [
      {
        fr: "Clôturer selon le contrat et chiffrer le besoin à part",
        en: "Close per the contract and cost the need separately",
      },
      { fr: "Garder l'équipe : la relation client prime", en: 'Keep the team: the customer relationship prevails' },
      { fr: 'Refuser et couper tout contact après clôture', en: 'Refuse and cut all contact after closure' },
      { fr: "Garder discrètement deux personnes en réserve sur le projet après la clôture", en: "Quietly keep two people in reserve on the project after closure" },
    ],
    correct: 0,
    explanation: {
      fr: "Le « au cas où » non contractualisé est un coût caché qui pénalise l'organisation et les autres projets. La bonne réponse sépare : clôture propre + offre formelle de support si le besoin est réel.",
      en: 'An uncontracted “just in case” is a hidden cost penalizing the organization and other projects. The right answer separates: clean closure + a formal support offer if the need is real.',
    },
  },
  {
    id: 'hq29',
    domain: 'process',
    difficulty: 'hard',
    question: {
      fr: "Votre programme migre 40 applications. Les 5 premières migrations ont coûté 30 % de plus qu'estimé, principalement à cause de dépendances non documentées. Comment corrigez-vous les estimations restantes ?",
      en: 'Your program migrates 40 applications. The first 5 migrations cost 30% more than estimated, mainly due to undocumented dependencies. How do you correct the remaining estimates?',
    },
    options: [
      {
        fr: "Ré-estimer avec les données réelles et ajouter une découverte des dépendances",
        en: "Re-estimate with actual data and add dependency discovery",
      },
      { fr: "Appliquer +30 % uniformément à toutes les migrations et continuer ainsi", en: "Apply +30% uniformly to all migrations and carry on" },
      { fr: "Garder les estimations initiales : les premières migrations étaient atypiques", en: "Keep the initial estimates: the first migrations were atypical" },
      { fr: "Basculer toutes les migrations restantes en régie pour limiter le risque", en: "Switch all remaining migrations to time-and-materials to limit risk" },
    ],
    correct: 0,
    explanation: {
      fr: "Les données réelles recalent le modèle d'estimation (paramétrique), ET la cause racine (dépendances cachées) se traite par une activité de découverte — corriger le chiffre sans corriger la cause reproduit l'écart.",
      en: 'Actuals recalibrate the estimating model (parametric), AND the root cause (hidden dependencies) is addressed with a discovery activity — fixing the number without the cause reproduces the variance.',
    },
  },
  {
    id: 'hq30',
    domain: 'business',
    difficulty: 'hard',
    question: {
      fr: "En revue de fin de phase (gate), les critères de passage sont partiellement remplis : 2 livrables mineurs manquent, mais les attendre coûterait 6 semaines à l'équipe aval. Que recommandez-vous à la gouvernance ?",
      en: 'At a phase gate review, exit criteria are partially met: 2 minor deliverables are missing, but waiting for them would cost the downstream team 6 weeks. What do you recommend to governance?',
    },
    options: [
      {
        fr: "Un passage conditionnel avec plan daté pour les livrables manquants",
        en: "A conditional pass with a dated plan for the missing deliverables",
      },
      { fr: "Bloquer le passage de phase : les critères sont les critères, sans exception", en: "Block the phase transition: criteria are criteria, no exceptions" },
      { fr: "Passer sans condition et oublier les livrables qui manquent à la phase", en: "Pass unconditionally and forget the deliverables missing from the phase" },
      { fr: "Déclarer les livrables manquants hors périmètre pour valider le passage", en: "Declare the missing deliverables out of scope to validate the transition" },
    ],
    correct: 0,
    explanation: {
      fr: "Les gates servent à décider en connaissance de cause, pas à punir : un passage conditionnel tracé (quoi, qui, quand, risques) optimise la valeur tout en gardant la maîtrise. Bloquer pour des éléments mineurs détruit 6 semaines de valeur.",
      en: 'Gates exist for informed decisions, not punishment: a traced conditional pass (what, who, when, risks) optimizes value while keeping control. Blocking over minor items destroys 6 weeks of value.',
    },
  },
]

import type { AgileTheme, Localized } from '../types'

/**
 * Short revision sheet of each Agile menu theme: a tempting answer and what the
 * exam usually expects instead. Original wording.
 */
export interface AgileTrap {
  trap: Localized
  expected: Localized
}

const t = (trapFr: string, expectedFr: string, trapEn: string, expectedEn: string): AgileTrap => ({
  trap: { fr: trapFr, en: trapEn },
  expected: { fr: expectedFr, en: expectedEn },
})

export const AGILE_TRAPS: Record<AgileTheme, AgileTrap[]> = {
  roles: [
    t('Le chef de projet ou le Scrum Master répartit les tâches.', 'L’équipe s’organise elle-même ; on l’aide à le faire.',
      'The project manager or Scrum Master assigns tasks.', 'The team self-organises; you help it do so.'),
    t('Un manager ou un client change la priorité en parlant à un développeur.', 'Toute demande passe par le product owner, seul à ordonner le backlog.',
      'A manager or customer changes priority by talking to a developer.', 'Every request goes to the product owner, who alone orders the backlog.'),
    t('Le product owner est un comité.', 'C’est une seule personne mandatée, que les parties prenantes alimentent.',
      'The product owner is a committee.', 'It is one empowered person whom stakeholders feed.'),
    t('Le Scrum Master décide pour l’équipe ou surveille les individus.', 'Il facilite, coache et fait lever les obstacles.',
      'The Scrum Master decides for the team or monitors individuals.', 'They facilitate, coach and get impediments removed.'),
    t('Le Scrum Master peut annuler le sprint.', 'Seul le product owner le peut, quand l’objectif devient caduc.',
      'The Scrum Master can cancel the sprint.', 'Only the product owner can, when the goal becomes obsolete.'),
  ],
  events: [
    t('Le daily est un rapport d’avancement au chef de projet.', 'Les développeurs ajustent leur plan vers l’objectif, en 15 minutes.',
      'The daily is a status report to the project manager.', 'Developers adapt their plan towards the goal, in 15 minutes.'),
    t('On résout les problèmes techniques pendant le daily.', 'On les repère, puis on les traite après avec les personnes utiles.',
      'Technical problems are solved during the daily.', 'Spot them, then handle them afterwards with the right people.'),
    t('La revue de sprint est une démonstration à sens unique.', 'C’est une séance de travail : retours des parties prenantes et adaptation du backlog.',
      'The sprint review is a one-way demo.', 'It is a working session: stakeholder feedback and backlog adaptation.'),
    t('La rétrospective saute quand le sprint est chargé.', 'On la maintient, avec peu d’actions suivies.',
      'The retrospective is skipped when the sprint is busy.', 'Keep it, with few actions that are followed up.'),
    t('On allonge le sprint pour finir.', 'La durée reste fixe ; on renégocie le contenu.',
      'The sprint is extended to finish.', 'The timebox stays; content is renegotiated.'),
  ],
  backlog: [
    t('Tout le backlog doit être détaillé au départ.', 'Fin en haut, grossier en bas, affiné en continu.',
      'The whole backlog must be detailed upfront.', 'Fine at the top, coarse below, refined continuously.'),
    t('Définition de terminé et critères d’acceptation sont la même chose.', 'La première vaut pour tout l’incrément, les seconds pour un élément.',
      'Definition of done and acceptance criteria are the same.', 'The former applies to the whole increment, the latter to one item.'),
    t('Un élément presque terminé peut être présenté comme livré.', 'Sans définition de terminé respectée, il retourne au backlog.',
      'A nearly finished item can be presented as delivered.', 'Without meeting the definition of done it returns to the backlog.'),
    t('Le MVP est une version bâclée de tout le produit.', 'C’est le plus petit ensemble utile pour apprendre des utilisateurs.',
      'The MVP is a rushed version of the whole product.', 'It is the smallest useful set to learn from users.'),
    t('Un changement de besoin exige une demande de changement formelle.', 'En agile, il entre au backlog et se priorise, sauf s’il touche budget, contrat ou objectif.',
      'A new need requires a formal change request.', 'In agile it enters the backlog and is prioritised, unless it affects budget, contract or goal.'),
  ],
  metrics: [
    t('Comparer la vélocité de deux équipes.', 'Les points sont propres à chaque équipe ; la vélocité sert à sa propre prévision.',
      'Comparing the velocity of two teams.', 'Points are local; velocity serves each team’s own forecast.'),
    t('Donner une date unique et ferme à partir de la vélocité.', 'Annoncer une fourchette et l’actualiser à chaque sprint.',
      'Giving a single firm date from velocity.', 'Give a range and update it every sprint.'),
    t('Reprendre l’engagement précédent malgré des absences.', 'Planifier selon la capacité réelle du sprint.',
      'Repeating last commitment despite absences.', 'Plan to the sprint’s real capacity.'),
    t('Le responsable fixe les estimations.', 'Ceux qui font le travail estiment, souvent sans s’influencer.',
      'The manager sets the estimates.', 'Those who do the work estimate, often without anchoring each other.'),
    t('Burndown et burnup disent la même chose.', 'Le burnup montre aussi les changements de périmètre.',
      'Burndown and burnup say the same thing.', 'The burnup also shows scope changes.'),
  ],
  team: [
    t('Trancher soi-même un désaccord dans l’équipe.', 'Faciliter pour que les personnes trouvent leur accord.',
      'Settling a team disagreement yourself.', 'Facilitate so people reach their own agreement.'),
    t('Escalader ou sanctionner dès le premier problème.', 'Parler d’abord avec les personnes et comprendre la cause.',
      'Escalating or sanctioning at the first problem.', 'Talk with the people first and understand the cause.'),
    t('Recadrer publiquement un membre.', 'Échanger en privé, puis rappeler les accords d’équipe.',
      'Correcting a member in public.', 'Talk privately, then recall team agreements.'),
    t('Un expert unique est une force à préserver.', 'Partager le savoir par le binômage pour supprimer le point de blocage.',
      'A single expert is a strength to preserve.', 'Share knowledge through pairing to remove the bottleneck.'),
    t('Des heures supplémentaires répétées règlent le retard.', 'Garder un rythme soutenable et ajuster le périmètre.',
      'Repeated overtime fixes the delay.', 'Keep a sustainable pace and adjust scope.'),
  ],
  delivery: [
    t('Commencer d’autres éléments quand quelque chose bloque.', 'Limiter le travail en cours et aider à terminer.',
      'Starting more items when something is blocked.', 'Limit work in progress and help finish.'),
    t('Noter un obstacle et attendre la rétrospective.', 'Le rendre visible et agir tout de suite, en escaladant au besoin.',
      'Logging an impediment and waiting for the retrospective.', 'Make it visible and act now, escalating if needed.'),
    t('Reporter les tests pour tenir la vélocité.', 'Maintenir la définition de terminé et automatiser.',
      'Postponing testing to keep velocity.', 'Hold the definition of done and automate.'),
    t('La dette technique se traite en cachette.', 'La rendre visible au backlog et la prioriser avec le product owner.',
      'Technical debt is handled quietly.', 'Make it visible in the backlog and prioritise it with the product owner.'),
    t('Débattre sans fin d’une inconnue technique.', 'Mener un spike limité dans le temps.',
      'Debating a technical unknown endlessly.', 'Run a time-boxed spike.'),
  ],
  value: [
    t('Livrer exactement le plan, même s’il n’apporte plus de valeur.', 'Vérifier la valeur avec les utilisateurs et réorienter.',
      'Delivering the plan even when it no longer adds value.', 'Check value with users and redirect.'),
    t('Attendre la fin pour recueillir les retours.', 'Livrer par petits incréments et apprendre tôt.',
      'Waiting until the end for feedback.', 'Deliver small increments and learn early.'),
    t('Un forfait ferme convient à un périmètre qui va évoluer.', 'Préférer un contrat adaptatif avec plafond et points de sortie.',
      'A firm fixed price suits evolving scope.', 'Prefer an adaptive contract with a cap and exit points.'),
    t('Agile signifie sans gouvernance ni documentation.', 'La gouvernance est allégée et adaptée au risque, pas supprimée.',
      'Agile means no governance or documentation.', 'Governance is lighter and risk-based, not removed.'),
    t('Imposer la transformation par annonce.', 'Évaluer la culture, expliquer le sens et avancer par étapes.',
      'Imposing the transformation by announcement.', 'Assess culture, explain the purpose and move in steps.'),
  ],
  hybrid: [
    t('Choisir une approche par préférence ou habitude.', 'La choisir selon l’incertitude, les risques, la réglementation et la culture.',
      'Choosing an approach by preference or habit.', 'Choose by uncertainty, risk, regulation and culture.'),
    t('Appliquer les mêmes règles à tous les volets.', 'Garder le prédictif où le besoin est stable, itérer où il évolue.',
      'Applying the same rules to every stream.', 'Stay predictive where needs are stable, iterate where they evolve.'),
    t('Traiter chaque volet séparément.', 'Rendre visibles les dépendances et fixer des jalons communs.',
      'Managing each stream separately.', 'Expose dependencies and set shared milestones.'),
    t('Tout changement passe par le backlog.', 'Un changement du volet prédictif suit la maîtrise des changements.',
      'Every change goes into the backlog.', 'A change to the predictive stream follows change control.'),
    t('Additionner des indicateurs incomparables.', 'Définir quelques mesures communes de résultat et garder les mesures locales.',
      'Adding up measures that cannot be compared.', 'Define a few common outcome measures and keep local ones.'),
  ],
}

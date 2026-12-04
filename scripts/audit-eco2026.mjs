/**
 * Audit of the question bank against the PMI ECO July 2026 (26 tasks, enablers, domain weights,
 * approach mix, new themes). Keyword heuristics: a guide to spot gaps, not a proof.
 *   node scripts/audit-eco2026.mjs
 */
import fs from 'node:fs'
const q = JSON.parse(fs.readFileSync('backend/db/seed/questions.json', 'utf8'))
const text = (x) => (x.question.fr + ' ' + x.options.map((o) => o.fr).join(' ') + ' ' + x.explanation.fr).toLowerCase()

// Enablers (catalyseurs) of the 26 ECO 2026 tasks, each with FR keyword patterns.
const E = {
  'people-01': [
    ['vision partagée avec les principales parties prenantes', /vision (commune|partagée)|vision du projet|énoncé de vision/],
    ['promouvoir la vision', /promouvoir|communiquer la vision/],
    ['maintenir la vision à jour', /vision.{0,40}(à jour|réviser|révis)|(réviser|révis|actualis).{0,30}vision/],
    ['cause profonde d’une mauvaise compréhension', /mauvaise compréhension|compréhension (commune|partagée)|comprennent.{0,20}différemment/],
  ],
  'people-02': [
    ['sources de conflit', /sources? (du |de )?conflit|cause.{0,20}conflit/],
    ['analyser le contexte du conflit', /contexte.{0,20}conflit|niveau.{0,20}conflit|escalade du conflit/],
    ['stratégie de résolution', /résolution|collaborer|compromis|thomas|forcer|éviter|lisser/],
    ['règles de base communes', /règles de (base|fonctionnement)|charte d.équipe|ground rules/],
    ['violations des règles de base', /violation|non-respect.{0,20}règles|enfreint/],
  ],
  'people-03': [
    ['attentes au niveau de l’équipe', /attentes.{0,20}équipe|charte d.équipe/],
    ['autonomie de l’équipe', /autonom|responsabilis|auto-organis|délégu/],
    ['résoudre les problèmes', /résoudre|lever (les )?(obstacles|blocages)/],
    ['voix de l’équipe', /voix de l.équipe|représenter l.équipe|défendre l.équipe/],
    ['perspectives variées (diversité)', /divers|inclusi|neurodiv|culture|genre/],
    ['style de leadership', /leadership|style (directif|participatif|délégatif)|servant/],
    ['rôles et responsabilités', /rôles? et responsabilités|raci|rôles clairs/],
  ],
  'people-04': [
    ['identifier les parties prenantes', /identifi.{0,30}parties prenantes|nouvelle partie prenante/],
    ['analyser les parties prenantes', /pouvoir.{0,10}intérêt|analyse des parties prenantes|saillance|cube/],
    ['adapter la communication', /adapter.{0,30}communication|besoins de communication/],
    ['plan d’implication', /plan d.(implication|engagement)|niveau d.engagement|engagement des parties/],
    ['alignement besoins/attentes/objectifs', /aligner|alignement/],
    ['confiance et influence', /confiance|influenc/],
  ],
  'people-05': [
    ['classer les parties prenantes', /classer|classification|catégoris/],
    ['attentes des parties prenantes', /attentes/],
    ['faciliter discussions d’alignement', /faciliter.{0,40}(discussion|atelier|séance)|atelier.{0,30}(aligner|priorit)/],
    ['mentorat', /mentor|coach/],
  ],
  'people-06': [
    ['attentes clients internes/externes', /client(s)? (interne|externe)|attentes.{0,20}client/],
    ['aligner résultats et attentes', /résultats.{0,40}attentes|attentes.{0,40}résultats/],
    ['satisfaction', /satisfaction|csat|nps|\bces\b/],
  ],
  'people-07': [
    ['connaissances essentielles', /connaissance(s)? (essentielle|clé|critique)|savoir/],
    ['acquérir des connaissances', /acquérir|formation|apprendre|monter en compétence/],
    ['environnement propice au transfert', /binôm|mentorat|communauté de pratique|partage de connaissance|tacite|explicite|transfert de connaissances/],
  ],
  'people-08': [
    ['stratégie de communication', /plan de (gestion des )?communications?|stratégie de communication|exigences de communication/],
    ['transparence et collaboration', /transparen|collaborati/],
    ['boucle de retour d’information', /feedback|retour d.information|boucle de retour/],
    ['exigences en matière de rapports', /rapport|reporting|tableau de bord/],
    ['rapports pour commanditaires', /sponsor.{0,40}(rapport|information)|(rapport|information).{0,40}sponsor/],
    ['gouvernance (rapports)', /gouvernance.{0,40}rapport|rapport.{0,40}gouvernance/],
  ],
  'process-01': [
    ['besoins, complexité, ampleur', /complexité|ampleur/],
    ['approche prédictive/agile/hybride', /prédictif|agile|hybride|adaptatif/],
    ['informations indispensables (durabilité)', /durabilité|développement durable|empreinte carbone|esg|sobriété/],
    ['stratégie d’exécution', /stratégie d.exécution|stratégie de livraison/],
    ['plan de management intégré', /plan de management|intégr.{0,20}plan|plan intégré/],
    ['estimer effort et ressources', /estimat|estimer/],
    ['dépendances, lacunes', /dépendance/],
    ['données et décisions éclairées', /données|indicateur|métrique/],
  ],
  'process-02': [
    ['définir le périmètre', /définir le périmètre|énoncé du périmètre|exigences/],
    ['accord des parties prenantes sur le périmètre', /accord.{0,30}périmètre|valid.{0,30}périmètre|accept/],
    ['décomposer le périmètre', /wbs|structure de découpage|décompos|lot de travail|epic|user stor/],
  ],
  'process-03': [
    ['composantes de la valeur', /composante.{0,10}valeur|valeur (métier|client|attendue)|business value/],
    ['prioriser selon valeur/feedback', /prioris/],
    ['valeur incrémentielle', /incrément|itératif|livraison progressive|mvp/],
    ['système de mesure des bénéfices', /bénéfice|benefits|propriétaire des bénéfices|roi|van\b/],
    ['options de livraison', /option.{0,20}livraison|livraison.{0,20}option|pilote/],
  ],
  'process-04': [
    ['définir/planifier les ressources', /ressource/],
    ['optimiser disponibilité', /disponibilité|surcharge|surallocation|capacité|lissage|nivellement/],
  ],
  'process-05': [
    ['planifier les approvisionnements', /approvisionnement|achat|appel d.offres/],
    ['types de contrats', /forfait|remboursable|régie|contrat à|ffp|cpff|t&m|cpif/],
    ['évaluer les fournisseurs', /fournisseur|prestataire|vendeur|sous-traitant/],
    ['négociation', /négoci/],
    ['gérer contrats', /clause|avenant|contrat/],
  ],
  'process-06': [
    ['besoins financiers', /financement|enveloppe|budget/],
    ['quantifier risques/contingences financières', /réserve|aléas|contingence|emv|vmo/],
    ['suivi des dépenses', /dépense|coût réel|cpi|\bac\b/],
    ['rapports financiers', /rapport.{0,20}financ|prévision|eac|etc\b/],
    ['gérer les réserves', /réserve de gestion|réserve pour aléas/],
  ],
  'process-07': [
    ['exigences qualité', /exigences? (de )?qualité|critères? d.acceptation/],
    ['processus et outils qualité', /pareto|ishikawa|carte de contrôle|diagramme|audit qualité|assurance qualité|contrôle qualité|inspection/],
    ['conformité réglementaire', /conformité/],
    ['coût de la qualité et durabilité', /coût de la qualité|coq|prévention|défaillance/],
    ['amélioration continue', /amélioration continue|rétrospective|kaizen|pdca/],
  ],
  'process-08': [
    ['échéancier selon approche', /échéancier|planning|calendrier/],
    ['coordination autres projets/opérations', /autres projets|opérations|dépendance (externe|inter)/],
    ['estimer (jalons, dépendances, points d’effort)', /points? d.effort|story point|estim|durée/],
    ['points de comparaison / données historiques', /historique|analogi|référence/],
    ['référence de base de l’échéancier', /référence de base|baseline/],
    ['analyser déviations', /écart|spi|dérive|retard|marge|chemin critique/],
  ],
  'process-09': [
    ['métriques, analyse, réconciliation', /métrique|indicateur|tableau de bord|kpi/],
    ['artefacts', /artefact|référentiel|version|documentation/],
    ['évaluer progrès', /avancement|progrès|burn|vélocité|valeur acquise/],
    ['communiquer l’état', /état du projet|statut|rapport d.avancement/],
  ],
  'process-10': [
    ['approbation des parties prenantes (achèvement)', /accepta|approbation.{0,30}(achèvement|clôture)|clôtur/],
    ['critères de clôture', /critères.{0,20}(clôture|succès)/],
    ['préparation à la transition', /transition|exploitation|opérations|hypercare/],
    ['conclure les activités de clôture', /leçons apprises|archiv|libérer|clôture/],
  ],
  'business-01': [
    ['structure, règles, politiques via OPA', /gouvernance|opa|actifs de processus|charte|pmo/],
    ['métriques de réussite', /critères? de (réussite|succès)|métriques? de réussite/],
    ['voies d’escalade et seuils', /escalad|seuil/],
  ],
  'business-02': [
    ['exigences de conformité (SSS, durabilité, réglementaire)', /conformité|réglementation|sécurité|santé|durabilité|rgpd|loi/],
    ['menaces pour la conformité', /menace.{0,30}conformité|non-conformité/],
    ['conséquences du non-respect', /sanction|amende|conséquence|pénalité/],
    ['mesurer la conformité', /audit|contrôle de conformité|mesurer.{0,20}conformité/],
  ],
  'business-03': [
    ['processus de maîtrise des changements', /maîtrise des changements|demande de changement|ccb|comité de changement/],
    ['communiquer l’état des changements', /état.{0,20}changement|communiqu.{0,30}changement/],
    ['mettre en œuvre changements approuvés', /changement.{0,20}approuvé|mettre en œuvre.{0,20}changement/],
    ['mettre à jour la documentation', /mettre à jour.{0,40}(plan|documentation|baseline)/],
  ],
  'business-04': [
    ['évaluer l’impact des obstacles', /obstacle|blocage|impediment/],
    ['stratégie d’intervention', /lever|éliminer|réduire.{0,20}obstacle/],
    ['risque devient point à traiter', /point à traiter|issue|risque.{0,30}(survenu|matérialis|advenu)/],
    ['escalade / collaboration sur la résolution', /escalad/],
  ],
  'business-05': [
    ['identifier les risques', /identifi.{0,20}risque|atelier de risques|brainstorming/],
    ['analyser les risques', /probabilité|impact|emv|monte-carlo|quantitative|qualitative/],
    ['plan de management des risques', /plan de (gestion|management) des risques|appétence|seuil de risque/],
    ['registre des risques', /registre des risques/],
    ['réponse aux risques (sécurité, durabilité)', /atténu|transf|éviter|accepter|exploiter|partager|répons.{0,10}risque/],
    ['communiquer l’impact des risques', /communiqu.{0,30}risque|rapport.{0,20}risque/],
  ],
  'business-06': [
    ['leçons apprises', /leçons apprises|retour d.expérience/],
    ['processus d’amélioration continue', /amélioration continue|rétrospective|pdca|kaizen/],
    ['mettre à jour les OPA', /opa|actifs de processus|référentiel/],
  ],
  'business-07': [
    ['culture organisationnelle', /culture/],
    ['impact du changement organisationnel', /réorganisation|changement organisationnel|transformation|fusion|kotter|adkar/],
  ],
  'business-08': [
    ['changements réglementaires/technologie/géopolitique/marché', /réglementation|technolog|géopolit|marché|concurren|tarif|taxe/],
    ['impact sur périmètre/backlog', /périmètre|backlog/],
    ['analyse continue de l’environnement', /environnement (externe|commercial|d.affaires)|veille|pestle|swot|ffom/],
  ],
}

// 1. Enabler coverage per task
console.log('=== ENABLER COVERAGE (questions whose text matches the enabler, within the task) ===')
const lowCov = []
for (const [task, enablers] of Object.entries(E)) {
  const qs = q.filter((x) => x.ecoTask === task)
  const row = enablers.map(([label, re]) => {
    const n = qs.filter((x) => re.test(text(x))).length
    if (n === 0) lowCov.push(`${task} · ${label}`)
    return n
  })
  console.log(task.padEnd(12), String(qs.length).padStart(3), row.join(' '))
}
console.log('\nEnablers with ZERO matching question in their own task:')
lowCov.forEach((l) => console.log('  - ' + l))

// 2. Mis-tag suspicion: best-matching task by total enabler hits vs assigned task
console.log('\n=== SUSPECT TAGGING (another task fits clearly better) ===')
const score = (x, task) => E[task].reduce((n, [, re]) => n + (re.test(text(x)) ? 1 : 0), 0) / E[task].length
let suspects = 0
const out = []
for (const x of q) {
  const own = score(x, x.ecoTask)
  let best = x.ecoTask, bs = own
  for (const t of Object.keys(E)) {
    const s = score(x, t)
    if (s > bs + 0.34) { bs = s; best = t }
  }
  if (best !== x.ecoTask && own === 0) { suspects++; out.push(`${x.id} ${x.ecoTask} → ${best} (${own.toFixed(2)} vs ${bs.toFixed(2)}) ${x.question.fr.slice(0, 80)}`) }
}
console.log('suspects (own task matches nothing, another matches well):', suspects)
out.slice(0, 60).forEach((l) => console.log('  ' + l))

// 3. proportions
const dom = {}
q.forEach((x) => (dom[x.domain] = (dom[x.domain] || 0) + 1))
console.log('\n=== DOMAIN SHARE (ECO: 33/41/26) ===')
for (const d of ['people', 'process', 'business']) console.log(d, dom[d], ((100 * dom[d]) / q.length).toFixed(1) + '%')

// 4. approach mix (predictive vs agile/hybrid) — heuristic on text
const agileRe = /agile|sprint|scrum|backlog|kanban|product owner|itération|story|user stor|vélocité|rétrospective|hybride|daily|incrément|wip|burn/
const predRe = /prédictif|cascade|wbs|chemin critique|baseline|référence de base|ccb|jalon|gantt|valeur acquise|cpi|spi|charte|phase|contrat à prix/
let a = 0, p = 0, n = 0
for (const x of q) {
  const t = text(x)
  const A = agileRe.test(t), P = predRe.test(t)
  if (A) a++
  if (P && !A) p++
  if (!A && !P) n++
}
console.log('\n=== APPROACH MIX (heuristic) — ECO: ~40% predictive / ~60% agile+hybrid ===')
console.log('agile/hybrid cues:', a, ((100 * a) / q.length).toFixed(0) + '%', '| predictive-only cues:', p, ((100 * p) / q.length).toFixed(0) + '%', '| neutral:', n, ((100 * n) / q.length).toFixed(0) + '%')

// 5. new-2026 themes
const themes = { 'IA / AI': /\bia\b|intelligence artificielle|\bai\b|artificial/, 'durabilité': /durabilité|durable|empreinte|esg|carbone|sobriété/, 'cas / scénario détaillé': /\b(contexte|scénario)\b/, 'graphique/tableau (data given)': /tableau|graphique|courbe|diagramme de flux|burnup|burndown|cfd|spi =|cpi =|ev =|pv =/ }
console.log('\n=== NEW 2026 THEMES (questions mentioning) ===')
for (const [k, re] of Object.entries(themes)) console.log(k.padEnd(34), q.filter((x) => re.test(text(x))).length)
const multi = q.filter((x) => x.correctMultiple && !x.matching).length
console.log('multi-response questions:', multi, ((100 * multi) / q.length).toFixed(0) + '%')

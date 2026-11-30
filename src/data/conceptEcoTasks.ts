/**
 * Maps each concept sheet to the ECO task(s) it most directly covers, so a
 * "drill" button on the sheet can launch a focused quiz on questions tagged
 * with those tasks. A concept with no strong 1:1 task match (e.g. purely
 * meta sheets) is omitted — its drill button simply does not show.
 */
export const CONCEPT_ECO_TASKS: Record<string, string[]> = {
  // ─────────────────────────── PRINCIPLES ───────────────────────────
  'pr-stewardship': ['business-02'],
  'pr-team': ['people-03', 'people-02'],
  'pr-stakeholders': ['people-04', 'people-05'],
  'pr-value': ['process-03'],
  'pr-systems': ['process-01'],
  'pr-leadership': ['people-03'],
  'pr-tailoring': ['process-01'],
  'pr-quality': ['process-07'],
  'pr-complexity': ['business-05', 'process-01'],
  'pr-risk': ['business-05'],
  'pr-adaptability': ['business-04'],
  'pr-change': ['business-07'],

  // ──────────────────────── PERFORMANCE DOMAINS ────────────────────────
  'pd-stakeholders': ['people-04', 'people-05'],
  'pd-team': ['people-03'],
  'pd-approach': ['process-01'],
  'pd-planning': ['process-01', 'process-08', 'process-06', 'process-04'],
  'pd-work': ['people-08', 'process-05'],
  'pd-delivery': ['process-02', 'process-07'],
  'pd-measurement': ['process-06', 'process-04'],
  'pd-uncertainty': ['business-05'],

  // ─────────────────────────── EXAM TOPICS ───────────────────────────
  'tp-evm': ['process-06', 'process-04'],
  'tp-agile': ['process-01', 'people-03'],
  'tp-conflict': ['people-02'],
  'tp-change': ['business-03'],
  'tp-risk': ['business-05'],
  'tp-schedule': ['process-08'],
  'tp-pmbok8': ['process-01'],
  'tp-procurement': ['process-05'],
  'tp-quality-tools': ['process-07'],
  'tp-estimation': ['process-06', 'process-04', 'process-08'],
  'tp-communications': ['people-08'],
  'tp-motivation': ['people-03'],
  'tp-org-structures': ['business-01'],
  'tp-selection': ['process-03'],
  'tp-governance': ['business-01'],
  'tp-wbs': ['process-02'],
  'tp-compliance': ['business-02'],
  'tp-requirements': ['process-02'],
  // tp-eco and tp-mindset are meta/exam-format sheets with no single-task
  // match — intentionally omitted, so no drill button shows for them.
}

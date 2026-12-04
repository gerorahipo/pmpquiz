import type { AgileTheme, Approach } from '../types'

/**
 * Development approach of each question, assigned by reading the whole bank.
 * Rule: a question is "agile" or "hybrid" only when its stem or the notion it
 * tests is explicitly so; "predictive" likewise. Anything not listed here is
 * "general" (applies whatever the approach).
 */
const AGILE: Record<Exclude<AgileTheme, 'hybrid'>, string> = {
  roles: `ag01 ag02 ag03 ag04 ag05 ag06 ag07 ag08 ag09 ag10 ag11 ag12 ag13 ag14 ag15 ag16 ag17 ag18 ag19 ag20 ag21
    ep03 hp14 pd020 xm08 xf02 xp08 xa11 cs03c xn02`,
  events: `ag22 ag23 ag24 ag25 ag26 ag27 ag28 ag29 ag30 ag31 ag32
    xz21 p10 q07 q15 mp09 hp23 hq20 hq42 pd001 pd011 xy16 xi49 xi48 xj08 xj34 xj44 xa03 xj04 xt18`,
  backlog: `ag33 ag34 ag35 ag36 ag37 ag38
    q06 hq32 hq34 hq39 xm06 xs10 xr02 xr06 xr09 xr10 xa23 xa25 xa26 xj10 xj23 xj25 xn12 xn13 xu10 xu11
    xy06 xy14 xy32 xj24 gx20 xi19`,
  metrics: `p11 mq07 hp28 hp29 hq09 hq23 hq35 hq57 xm09 xt11 xz04 xz25 xy34 xa30 xa34 xa38 xa39 xa40 xa41 xj03
    xj15 xj19 xj20 xj01 xj02 xu14 xu16 xu17 xn18 xn22 xn29 gx03 gx04 gx05 gx07 xi08 cs05a cs05b cs09a cs09c`,
  team: `p04 p12 hp34 hp41 hp47 xa05 xa06 xa07 xa14 xj05 xj11 xj12 xj13 xj29 xj45 xn03 xu03 xu07 xi41
    xy18 xy47 xa15 xu02 xj26 xj28 xj09 cs02a cs02b cs02c cs03a cs03b cs12a cs12b cs12c xz17 xn07`,
  delivery: `hp09 mq08 hq08 hq11 hq15 hq44 hq51 xh02 xk04 xz22 xy07 xa29 xa36 xa43 xa52 xa53 xa54 xa56
    xa57 xj06 xj14 xj17 xj22 xj27 xj30 xj31 xj32 xj33 xi50 xi06 xi14 xi46 xu15 xu18 xu22 xu23 xa44 gx06 xy05
    xy42 xa48 xa49 xu20 hq49 xa22 xa55`,
  value: `xc08 xg01 xh03 xp15 xp23 xt28 xz12 xy23 xy25 xy40 xy44 xy49 xa01 xa09 xa12 xa13 xa16 xa18 xa20
    xa27 xa28 xa31 xa32 xa33 xa42 xa46 xa58 xa59 xa60 xu06 xu08 xu12 xu13 xu24 xn08 xn14 xn16 xn25
    xn27 xn30 xj07 xj16 xj18 xj21 xj36 xj37 xj38 xj39 xj40 xj41 xj42 xj43 xj35 xi15 xi17 xi24 xi35 xi43 xi47
    cs04a cs04b cs04c cs07a cs07b cs07c cs08a cs08b cs08c cs09b cs10a cs10b cs10c xa04 xa10`,
}

const HYBRID = `q11 mp07 mq12 hp01 hq10 hq47 xm05 xs05 xg09 xg10 xg12 xt06 xt19 xt32 xv04 xy26 xy28
  xy35 xy43 xy50 xa02 xa08 xa19 xa21 xa24 xa35 xa37 xa45 xa47 xa50 xa51 xu04 xu09 xu19 xu21 xn05 xn09
  xn10 xn11 xn19 xn21 xn28 xi37 xl05 cs01a cs01b cs01c cs06a cs06b cs06c cs11a cs11b cs11c`

const PREDICTIVE = `q01 q02 q03 q04 q08 q10 eq01 eq02 eq03 mq01 mq02 mq09 mb01 hq01 hq02 hq03 hq04 hq12 hq17 hq18
  hq24 hq27 hq30 hq31 hq41 hq43 hq53 hq54 xm04 xs08 xs12 xs14 xw01 xw02 xw03 xw04 xw05 xw06 xw08
  xw09 xc19 xc20 xk06 xt02 xt26 xt27 xd01 xd02 xd03 xd04 xd05 xd06 xd07 xd08 xd09 xd14 xd15 xd16 xd17 xd18
  xd19 xd20 xd21 xd22 xd23 xd24 xd25 xd26 xd28 xb07 xb08 xb16 xb17 xb18 xb19 xb20 xb21 xi01 xi02 xi03 xi04
  xi05 xi20 xi29 xi30 xi32 xi34 gx01 gx02 gx13 gx16`

const split = (s: string) => s.split(/\s+/).filter(Boolean)

export const QUESTION_APPROACH: Record<string, { approach: Approach; agileTheme?: AgileTheme }> = {}

for (const id of split(PREDICTIVE)) QUESTION_APPROACH[id] = { approach: 'predictive' }
for (const [theme, ids] of Object.entries(AGILE)) {
  for (const id of split(ids)) QUESTION_APPROACH[id] = { approach: 'agile', agileTheme: theme as AgileTheme }
}
for (const id of split(HYBRID)) QUESTION_APPROACH[id] = { approach: 'hybrid', agileTheme: 'hybrid' }

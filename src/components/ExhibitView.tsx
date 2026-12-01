import { useI18n } from '../i18n'
import type { Exhibit, ExhibitText, Localized } from '../types'

/** Series colors + distinct dash/marker shapes so meaning never relies on color alone. */
const COLORS = ['#4f46e5', '#059669', '#d97706', '#dc2626']
const DASH = ['', '6 4', '2 3', '10 3 2 3']

const W = 560
const H = 260

function niceMax(v: number): number {
  if (v <= 0) return 1
  const p = Math.pow(10, Math.floor(Math.log10(v)))
  const n = v / p
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10
  return step * p
}

/** Graphic / table attached to a question (the exam's "graphic" item type), drawn as inline SVG. */
export default function ExhibitView({ exhibit }: { exhibit?: Exhibit }) {
  const { L, lang } = useI18n()
  if (!exhibit) return null
  const txt = (x: ExhibitText): string => (typeof x === 'string' ? x : L(x as Localized))
  const title = L(exhibit.title)

  let body: React.ReactNode = null

  if (exhibit.kind === 'table') {
    body = (
      <div className="exhibit-table-wrap">
        <table className="exhibit-table">
          <thead>
            <tr>
              {exhibit.head.map((h, i) => (
                <th key={i}>{txt(h)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {exhibit.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{txt(c)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (exhibit.kind === 'line') {
    const pad = { l: 46, r: 16, t: 14, b: 40 }
    const all = exhibit.series.flatMap((s) => s.values.filter((v): v is number => v !== null))
    const max = niceMax(Math.max(...all))
    const n = exhibit.xLabels.length
    const x = (i: number) => pad.l + (n === 1 ? 0 : (i * (W - pad.l - pad.r)) / (n - 1))
    const y = (v: number) => H - pad.b - (v / max) * (H - pad.t - pad.b)
    body = (
      <>
        <svg viewBox={`0 0 ${W} ${H}`} className="exhibit-svg" role="img" aria-label={title}>
          {[0, 1, 2, 3, 4].map((k) => {
            const v = (max * k) / 4
            return (
              <g key={k}>
                <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="ex-grid" />
                <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" className="ex-tick">
                  {Number.isInteger(v) ? v : v.toFixed(1)}
                </text>
              </g>
            )
          })}
          {exhibit.xLabels.map((lab, i) => (
            <text key={i} x={x(i)} y={H - pad.b + 16} textAnchor="middle" className="ex-tick">
              {lab}
            </text>
          ))}
          {exhibit.xLabel && (
            <text x={(pad.l + W - pad.r) / 2} y={H - 4} textAnchor="middle" className="ex-axis">
              {L(exhibit.xLabel)}
            </text>
          )}
          {exhibit.yLabel && (
            <text x={12} y={pad.t + 4} className="ex-axis">
              {L(exhibit.yLabel)}
            </text>
          )}
          {exhibit.series.map((s, si) => {
            const pts = s.values.map((v, i) => (v === null ? null : [x(i), y(v)] as const))
            const d = pts
              .filter((p): p is readonly [number, number] => p !== null)
              .map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
              .join(' ')
            const color = COLORS[si % COLORS.length]
            const dash = s.dashed ? '6 4' : DASH[si % DASH.length]
            return (
              <g key={si}>
                <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeDasharray={dash || undefined} />
                {pts.map((p, i) => (p ? <circle key={i} cx={p[0]} cy={p[1]} r={3} fill={color} /> : null))}
              </g>
            )
          })}
        </svg>
        <ul className="exhibit-legend">
          {exhibit.series.map((s, si) => (
            <li key={si}>
              <svg width="30" height="10" aria-hidden="true">
                <line
                  x1="0"
                  x2="30"
                  y1="5"
                  y2="5"
                  stroke={COLORS[si % COLORS.length]}
                  strokeWidth="2.4"
                  strokeDasharray={(s.dashed ? '6 4' : DASH[si % DASH.length]) || undefined}
                />
              </svg>
              {L(s.name)}
            </li>
          ))}
        </ul>
      </>
    )
  }

  if (exhibit.kind === 'bar') {
    const pad = { l: 46, r: 16, t: 20, b: 44 }
    const max = niceMax(Math.max(...exhibit.values))
    const n = exhibit.values.length
    const slot = (W - pad.l - pad.r) / n
    const bw = Math.min(54, slot * 0.62)
    const y = (v: number) => H - pad.b - (v / max) * (H - pad.t - pad.b)
    body = (
      <svg viewBox={`0 0 ${W} ${H}`} className="exhibit-svg" role="img" aria-label={title}>
        {[0, 1, 2, 3, 4].map((k) => {
          const v = (max * k) / 4
          return (
            <g key={k}>
              <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="ex-grid" />
              <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" className="ex-tick">
                {Number.isInteger(v) ? v : v.toFixed(1)}
              </text>
            </g>
          )
        })}
        {exhibit.yLabel && (
          <text x={12} y={12} className="ex-axis">
            {L(exhibit.yLabel)}
          </text>
        )}
        {exhibit.values.map((v, i) => {
          const cx = pad.l + slot * i + slot / 2
          return (
            <g key={i}>
              <rect x={cx - bw / 2} y={y(v)} width={bw} height={H - pad.b - y(v)} fill={COLORS[0]} rx={3} />
              <text x={cx} y={y(v) - 5} textAnchor="middle" className="ex-val">
                {v}
                {exhibit.unit ?? ''}
              </text>
              <text x={cx} y={H - pad.b + 16} textAnchor="middle" className="ex-tick">
                {txt(exhibit.labels[i])}
              </text>
            </g>
          )
        })}
      </svg>
    )
  }

  if (exhibit.kind === 'network') {
    const NW = 92
    const NH = 54
    const byId = Object.fromEntries(exhibit.nodes.map((nd) => [nd.id, nd]))
    const dayLabel = lang === 'fr' ? 'j' : 'd'
    body = (
      <svg viewBox={`0 0 ${W} 250`} className="exhibit-svg" role="img" aria-label={title}>
        <defs>
          <marker id="ex-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="ex-arrowhead" />
          </marker>
        </defs>
        {exhibit.edges.map(([a, b], i) => {
          const from = byId[a]
          const to = byId[b]
          return (
            <line
              key={i}
              x1={from.x + NW}
              y1={from.y + NH / 2}
              x2={to.x}
              y2={to.y + NH / 2}
              className="ex-edge"
              markerEnd="url(#ex-arrow)"
            />
          )
        })}
        {exhibit.nodes.map((nd) => (
          <g key={nd.id}>
            <rect x={nd.x} y={nd.y} width={NW} height={NH} rx={8} className="ex-node" />
            <line x1={nd.x} x2={nd.x + NW} y1={nd.y + 24} y2={nd.y + 24} className="ex-node-line" />
            <text x={nd.x + NW / 2} y={nd.y + 17} textAnchor="middle" className="ex-node-id">
              {nd.id}
            </text>
            <text x={nd.x + NW / 2} y={nd.y + 42} textAnchor="middle" className="ex-tick">
              {nd.dur} {dayLabel}
            </text>
          </g>
        ))}
      </svg>
    )
  }

  if (exhibit.kind === 'matrix') {
    const pad = { l: 40, r: 16, t: 14, b: 40 }
    const gw = W - pad.l - pad.r
    const gh = H - pad.t - pad.b
    body = (
      <svg viewBox={`0 0 ${W} ${H}`} className="exhibit-svg" role="img" aria-label={title}>
        <rect x={pad.l} y={pad.t} width={gw} height={gh} className="ex-matrix" />
        <line x1={pad.l + gw / 2} x2={pad.l + gw / 2} y1={pad.t} y2={pad.t + gh} className="ex-grid" />
        <line x1={pad.l} x2={pad.l + gw} y1={pad.t + gh / 2} y2={pad.t + gh / 2} className="ex-grid" />
        <text x={pad.l + gw / 2} y={H - 8} textAnchor="middle" className="ex-axis">
          {L(exhibit.xLabel)} →
        </text>
        <text
          x={12}
          y={pad.t + gh / 2}
          textAnchor="middle"
          transform={`rotate(-90 12 ${pad.t + gh / 2})`}
          className="ex-axis"
        >
          {L(exhibit.yLabel)} →
        </text>
        {exhibit.points.map((p, i) => {
          const cx = pad.l + (p.x / 100) * gw
          const cy = pad.t + gh - (p.y / 100) * gh
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={7} fill={COLORS[0]} />
              <text
                x={p.x > 65 ? cx - 11 : cx + 11}
                y={cy + 4}
                textAnchor={p.x > 65 ? 'end' : 'start'}
                className="ex-val"
              >
                {txt(p.label)}
              </text>
            </g>
          )
        })}
      </svg>
    )
  }

  return (
    <figure className="exhibit">
      <figcaption>{title}</figcaption>
      {body}
    </figure>
  )
}

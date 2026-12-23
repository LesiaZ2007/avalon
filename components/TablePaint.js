/**
 * The painted Round Table (the Winchester looks): carved oak, a wedge for every seat and the
 * Tudor rose in the middle, after the one in Winchester's Great Hall. Purely decoration drawn from
 * what the seats already show, and hidden (so its pictures never load) in every other look.
 */
const OUTER = 45.6;
const INNER = 28.6;
const at = (r, a) => `${(r * Math.sin(a)).toFixed(3)} ${(-r * Math.cos(a)).toFixed(3)}`;

function wedge(i, n, outer, inner, pad = 0) {
  const step = (Math.PI * 2) / n;
  // `pad` is a distance, so the inset is even along the whole edge.
  const a0 = (i - 0.5) * step;
  const a1 = (i + 0.5) * step;
  const o = pad / outer;
  const q = pad / inner;
  const large = step > Math.PI ? 1 : 0;
  return `M${at(outer, a0 + o)}A${outer} ${outer} 0 ${large} 1 ${at(outer, a1 - o)}L${at(inner, a1 - q)}A${inner} ${inner} 0 ${large} 0 ${at(inner, a0 + q)}Z`;
}

export default function TablePaint({ seats, info }) {
  const n = seats.length;
  return (
    <div className="table-paint" aria-hidden="true">
      <svg viewBox="-50 -50 100 100">
        <circle r={OUTER} className="paint-ground" />
        {n > 1 &&
          seats.map((id, i) => {
            const s = info(id);
            // With an odd table the last wedge would match the first, so it takes a third tone. Every tone
            // is a plain paint color, never a side's blue or red: a wedge must not hint at a role.
            const tone = n % 2 && i === n - 1 ? 'c' : i % 2 ? 'b' : 'a';
            const on = s.team || s.picked;
            return (
              <g key={i} className={`wedge wedge-${tone} ${on ? 'is-on' : ''} ${s.muted ? 'is-muted' : ''}`}>
                <path className="wedge-fill" d={wedge(i, n, OUTER, INNER)} />
                <path className="wedge-line" d={wedge(i, n, OUTER - 1, INNER + 1, 0.9)} />
              </g>
            );
          })}
        <circle r={INNER} className="paint-hub" />
        <circle r={INNER - 0.5} className="paint-ring" />
        <circle r={INNER - 1.5} className="paint-ring is-fine" />
      </svg>
      <span className="paint-rose" />
    </div>
  );
}

/*
  Animated, code-drawn infographics — one per project. Pure SVG + CSS
  (classes in immersive.css), no images, so they stay sharp and light.
*/

const Label = ({ x, y, children, anchor = 'start', accent }) => (
  <text x={x} y={y} className={`ig-label${accent ? ' ig-accent-text' : ''}`} textAnchor={anchor}>{children}</text>
);

function Thz() {
  // 32×32 focal-plane array; cells light up in a plantar-like pattern as a scan bar passes
  const cells = [];
  for (let r = 0; r < 16; r += 1) {
    for (let c = 0; c < 16; c += 1) {
      const fx = (c - 7.5) / 3.2; const fy = (r - 8) / 6.5;
      const foot = Math.exp(-(fx * fx + fy * fy * 0.6)) + 0.6 * Math.exp(-(((c - 4) / 2) ** 2 + ((r - 3) / 2) ** 2));
      cells.push({ r, c, v: Math.min(1, foot) });
    }
  }
  const steps = ['Acquire', 'Stitch', 'Enhance', 'Invert', 'Classify'];
  return (
    <svg viewBox="0 0 400 300" className="ig" role="img" aria-label="Sub-THz imaging pipeline: a 32 by 32 sensor grid feeding five processing stages">
      <g transform="translate(28 34)">
        {cells.map(({ r, c, v }) => (
          <rect key={`${r}-${c}`} x={c * 11} y={r * 11} width="9" height="9" rx="1.5"
            className="ig-cell" style={{ '--v': v.toFixed(2), animationDelay: `${(c * 0.06 + r * 0.01).toFixed(2)}s` }} />
        ))}
        <rect x="-4" y="-4" width="4" height="184" className="ig-scanbar" />
      </g>
      <Label x="28" y="24">CW FPA · 100 GHz · 32×32</Label>
      <g transform="translate(236 40)">
        {steps.map((s, i) => (
          <g key={s} transform={`translate(0 ${i * 40})`} className="ig-step" style={{ animationDelay: `${i * 0.35}s` }}>
            <rect width="140" height="28" rx="14" className="ig-pill" />
            <circle cx="14" cy="14" r="4" className="ig-dot" />
            <Label x="28" y="18">{`0${i + 1}  ${s}`}</Label>
            {i < steps.length - 1 && <line x1="14" y1="28" x2="14" y2="40" className="ig-link" />}
          </g>
        ))}
      </g>
    </svg>
  );
}

function Lime() {
  return (
    <svg viewBox="0 0 400 300" className="ig" role="img" aria-label="LIME: two nodes exchanging data over bidirectional laser links">
      {[40, 280].map((x, i) => (
        <g key={x} transform={`translate(${x} 92)`}>
          <rect width="80" height="116" rx="12" className="ig-box" />
          <rect x="12" y="14" width="56" height="26" rx="4" className="ig-screen" />
          <Label x="40" y="31" anchor="middle" accent>{i ? 'RX ⇄ TX' : 'TX ⇄ RX'}</Label>
          {Array.from({ length: 12 }, (_, k) => (
            <rect key={k} x={14 + (k % 4) * 14} y={52 + Math.floor(k / 4) * 14} width="10" height="10" rx="2" className="ig-key" />
          ))}
          <Label x="40" y="134" anchor="middle">{i ? 'Node B' : 'Node A'}</Label>
        </g>
      ))}
      <line x1="120" y1="128" x2="280" y2="128" className="ig-beam" />
      <line x1="280" y1="172" x2="120" y2="172" className="ig-beam ig-beam-rev" />
      <Label x="200" y="120" anchor="middle">text · OOK</Label>
      <Label x="200" y="190" anchor="middle">voice · analog</Label>
      <g transform="translate(40 252)" className="ig-stats">
        <Label x="0" y="0" accent>200 bps · OOK</Label>
        <Label x="110" y="0" accent>BER &lt; 1%</Label>
        <Label x="210" y="0" accent>100% @ 1 m</Label>
      </g>
      <Label x="40" y="44">Bidirectional free-space optical link</Label>
    </svg>
  );
}

function Stack() {
  const layers = ['ONVIF  S · G · T · M', 'SUNAPI  ·  REST / VMS', 'NSD storage module', 'Linux  ·  RTOS', 'STM32 BSP  ·  SPI I²C UART'];
  return (
    <svg viewBox="0 0 400 300" className="ig" role="img" aria-label="IP camera firmware stack from STM32 drivers up to ONVIF profiles">
      <circle cx="330" cy="70" r="34" className="ig-lens" />
      <circle cx="330" cy="70" r="20" className="ig-lens-in" />
      <circle cx="330" cy="70" r="7" className="ig-dot" />
      <Label x="330" y="124" anchor="middle">PTZ / multi-sensor</Label>
      {layers.map((l, i) => (
        <g key={l} transform={`translate(32 ${40 + i * 46})`} className="ig-layer" style={{ animationDelay: `${(layers.length - i) * 0.18}s` }}>
          <rect width={250 - i * 6} height="34" rx="8" className={i === 0 ? 'ig-pill ig-pill-on' : 'ig-pill'} />
          <Label x="16" y="22">{l}</Label>
        </g>
      ))}
      <path d="M282 57 C 300 57 300 70 296 70" className="ig-link" />
    </svg>
  );
}

function Chart({ forecast }) {
  const pts = Array.from({ length: 26 }, (_, i) => {
    const x = 30 + i * 9.6;
    const y = 190 - (Math.sin(i / 2.4) * 22 + i * 1.6 + (i % 13 === 11 ? 40 : 0));
    return [x, y];
  });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const last = pts[pts.length - 1];
  const f = Array.from({ length: 10 }, (_, i) => [last[0] + (i + 1) * 9.6, last[1] - Math.sin((26 + i) / 2.4) * 22 - i * 1.6]);
  const fd = `M${last[0]} ${last[1]} ` + f.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const band = `M${last[0]} ${last[1]} ` + f.map((p, i) => `L${p[0].toFixed(1)} ${(p[1] - 6 - i * 2.2).toFixed(1)}`).join(' ')
    + ' ' + f.slice().reverse().map((p, i) => `L${p[0].toFixed(1)} ${(p[1] + 6 + (9 - i) * 2.2).toFixed(1)}`).join(' ') + ' Z';
  return (
    <svg viewBox="0 0 400 300" className="ig" role="img" aria-label="Time-series chart with a shaded forecast band">
      {[0, 1, 2, 3].map((i) => <line key={i} x1="30" x2="380" y1={80 + i * 40} y2={80 + i * 40} className="ig-grid" />)}
      <path d={d} className="ig-line" pathLength="1" />
      <path d={band} className="ig-band" />
      <path d={fd} className="ig-line ig-forecast" pathLength="1" />
      <line x1={last[0]} x2={last[0]} y1="60" y2="210" className="ig-now" />
      <Label x={last[0] + 6} y="68" accent>{forecast}</Label>
      <Label x="30" y="240">history</Label>
      <Label x={last[0] + 6} y="240">forecast</Label>
    </svg>
  );
}

function Net() {
  const layers = [3, 6, 5, 1];
  const nodes = layers.map((n, li) => Array.from({ length: n }, (_, i) => [60 + li * 95, 150 + (i - (n - 1) / 2) * 34]));
  const edges = [];
  nodes.forEach((col, li) => { if (li < nodes.length - 1) col.forEach((a) => nodes[li + 1].forEach((b) => edges.push([a, b]))); });
  return (
    <svg viewBox="0 0 400 300" className="ig" role="img" aria-label="Neural network diagram for churn classification">
      {edges.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="ig-edge" style={{ animationDelay: `${(i % 9) * 0.15}s` }} />
      ))}
      {nodes.flat().map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" className="ig-node" style={{ animationDelay: `${(x / 95) * 0.3}s` }} />)}
      <Label x="60" y="275" anchor="middle">tenure · charges</Label>
      <Label x="155" y="275" anchor="middle">dense + dropout</Label>
      <Label x="345" y="275" anchor="middle" accent>churn?</Label>
    </svg>
  );
}

const MAP = {
  'thz-imaging': Thz,
  lime: Lime,
  'onvif-vms': Stack,
  'walmart-forecasting': () => <Chart forecast="12-week forecast" />,
  'customer-churn': Net,
  'covid-analysis': () => <Chart forecast="7-day Prophet" />,
};

export default function Infographic({ id }) {
  const C = MAP[id] || Thz;
  return <div className="ig-wrap"><C /></div>;
}

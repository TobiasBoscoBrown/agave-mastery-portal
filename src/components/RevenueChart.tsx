import { revenue } from '../data/admin';

export default function RevenueChart() {
  const data = revenue.monthly;
  const W = 520;
  const H = 200;
  const pad = { t: 16, r: 16, b: 28, l: 36 };
  const max = Math.max(...data.map((d) => d.v)) * 1.15;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (i / (data.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - (v / max) * ih;

  const line = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(d.v)}`).join(' ');
  const area = `${line} L${x(data.length - 1)},${pad.t + ih} L${x(0)},${pad.t + ih} Z`;
  const grid = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Monthly revenue trend">
      <defs>
        <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9892F" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C9892F" stopOpacity="0" />
        </linearGradient>
      </defs>
      {grid.map((g, i) => {
        const gy = pad.t + ih - g * ih;
        return (
          <g key={i}>
            <line x1={pad.l} y1={gy} x2={W - pad.r} y2={gy} stroke="#EBE3D2" strokeWidth="1" />
            <text x={pad.l - 8} y={gy + 4} textAnchor="end" fontSize="10" fill="#9a9384">{Math.round(g * max)}k</text>
          </g>
        );
      })}
      <path d={area} fill="url(#rev)" />
      <path d={line} fill="none" stroke="#2F5E4B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={d.m}>
          <circle cx={x(i)} cy={y(d.v)} r="3.5" fill="#A8472B" stroke="#FBF8F1" strokeWidth="2" />
          <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="10" fill="#9a9384">{d.m}</text>
        </g>
      ))}
    </svg>
  );
}

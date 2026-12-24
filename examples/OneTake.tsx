import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate, spring, Easing, delayRender, continueRender, random} from 'remotion';

export const OT_FPS = 30;
export const OT_DUR = 61.7;
const FPS = OT_FPS;
const F = (t: number) => Math.round(t * FPS);
const W = 1920, H = 1080, CX = 960, CY = 540;

// ---------- palette: every world has its own colour ----------
const CREAM = '#F1ECE2', RED = '#E5484D', BLACK = '#050608', COBALT = '#2B4BFF', CNRED = '#B5120E', BONE = '#ECE8DF', INKBG = '#111116', GOLD = '#F2C14E';
const INK = '#141414', WHITE = '#FFFFFF';

// ---------- time helpers ----------
const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inout = Easing.bezier(0.65, 0, 0.35, 1);
const expoIn = Easing.bezier(0.7, 0, 0.84, 0);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const lin = (t: number, a: number, b: number, e: (x: number) => number = ease) => e(cl((t - a) / (b - a)));
const sp = (t: number, at: number, damping = 13, stiffness = 150) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.8}}));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- type ----------
const fa = (size: number, color: string, w = 600): React.CSSProperties => ({fontFamily: 'Vazirmatn', fontSize: size, fontWeight: w, color, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.2});
const en = (size: number, color: string, w = 800): React.CSSProperties => ({fontFamily: 'Inter', fontSize: size, fontWeight: w, color, letterSpacing: '-0.035em', whiteSpace: 'nowrap', direction: 'ltr', lineHeight: 1});
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode; z?: number}> = ({x, y, s = 1, r = 0, o = 1, children, z}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, opacity: o, zIndex: z}}>{children}</div>
);

// ---------- icons ----------
const P: Record<string, string> = {
  car: 'M5 16h14v-4l-2-5H7l-2 5v4zM5 12h14M7.5 19v-3M16.5 19v-3',
  tv: 'M4 6h16v11H4zM9 21h6M12 17v4',
  train: 'M7 3h10a2 2 0 0 1 2 2v10a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5a2 2 0 0 1 2-2zM5 10h14M9 14h.01M15 14h.01M8 21l1.5-3M16 21l-1.5-3',
  arm: 'M4 21h8M8 21v-4M8 17l4-6 5 2M12 11l-2-4M17 13l2-3M19 10l2 1',
  x: 'M6 6l12 12M18 6L6 18',
  send: 'M5 12h13M13 6l6 6-6 6',
  bag: 'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2',
};
const Icon: React.FC<{n: string; size: number; c: string; draw?: number; sw?: number}> = ({n, size, c, draw = 1, sw = 1.8}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'block'}}>
    <path d={P[n]} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
  </svg>
);
const Orb: React.FC<{size: number; kind: 0 | 1 | 2; c: string}> = ({size, kind, c}) => {
  const pts = [6, 4, 10][kind], inner = [0.62, 0.3, 0.72][kind];
  const d = Array.from({length: pts * 2}, (_, i) => {
    const a = (i / (pts * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? inner : 1;
    return `${i ? 'L' : 'M'}${(50 + Math.cos(a) * 46 * r).toFixed(1)} ${(50 + Math.sin(a) * 46 * r).toFixed(1)}`;
  }).join(' ') + 'Z';
  return <svg width={size} height={size} viewBox="0 0 100 100"><path d={d} fill={c} stroke={c} strokeWidth={6} strokeLinejoin="round" /></svg>;
};
const Star: React.FC<{size: number; c: string}> = ({size, c}) => (
  <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6z" fill={c} /></svg>
);
const Ball: React.FC<{r: number; c?: string; glow?: number}> = ({r, c = RED, glow = 0.35}) => (
  <div style={{width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 30%, #FF8E8E 0%, ${c} 45%, #8E1418 100%)`, boxShadow: `0 ${r * 0.5}px ${r * 1.2}px rgba(0,0,0,${glow})`}} />
);

// ---------- dot-matrix text sampled from a canvas ----------
function useDots(text: string, font: string, w: number, h: number, step: number) {
  const [pts, setPts] = useState<[number, number][] | null>(null);
  const [handle] = useState(() => delayRender('dots ' + text));
  useEffect(() => {
    let alive = true;
    document.fonts.load(font, text).then(() => document.fonts.ready).then(() => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.direction = 'rtl'; g.fillText(text, w / 2, h / 2);
      const d = g.getImageData(0, 0, w, h).data; const out: [number, number][] = [];
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (d[(y * w + x) * 4 + 3] > 140) out.push([x - w / 2, y - h / 2]);
      if (alive) { setPts(out); continueRender(handle); }
    });
    return () => { alive = false; };
  }, []);
  return pts;
}

// ---------- camera: k = zoom, (fx,fy) = point brought to screen centre ----------
const Cam: React.FC<{k: number; fx: number; fy: number; children: React.ReactNode; bg: string}> = ({k, fx, fy, children, bg}) => (
  <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${CX - fx * k}px, ${CY - fy * k}px) scale(${k})`}}>{children}</div>
  </AbsoluteFill>
);

/* =====================================================================
   WORLD 1 · cream · isometric robot field, the red sun rolls through (0 – 4.45)
   ===================================================================== */
const GN = 11, TW = 118, TH = 68, ISO_CX = 980, ISO_CY = 300;
const iso = (i: number, j: number, z = 0) => ({x: ISO_CX + (i - j) * TW / 2, y: ISO_CY + (i + j) * TH / 2 - z});
const ballPath = (u: number) => ({i: -1.5 + 13 * u, j: 5 + 3.2 * Math.sin(u * Math.PI * 2.2) + (u - 0.5) * 2});
const ROLL_A = 1.0, ROLL_B = 3.35;
const cubes = (() => {
  const all: {i: number; j: number; d: number; tt: number}[] = [];
  for (let i = 0; i < GN; i++) for (let j = 0; j < GN; j++) {
    let best = 1e9, bu = 0;
    for (let s = 0; s <= 300; s++) { const u = s / 300, p = ballPath(u); const dd = (p.i - i) ** 2 + (p.j - j) ** 2; if (dd < best) { best = dd; bu = u; } }
    all.push({i, j, d: best + random(`c${i}-${j}`) * 0.8, tt: ROLL_A + bu * (ROLL_B - ROLL_A)});
  }
  const sorted = [...all].sort((a, b) => a.d - b.d);
  const red = new Set(sorted.slice(0, 38).map((c) => `${c.i}-${c.j}`));
  return all.map((c) => ({...c, red: red.has(`${c.i}-${c.j}`)})).sort((a, b) => a.i + a.j - (b.i + b.j));
})();
const ball1 = (t: number) => {
  if (t < ROLL_A) { // drop in
    const p0 = iso(ballPath(0).i, ballPath(0).j, 40);
    const fall = sp(t, 0.15, 9, 170);
    return {x: p0.x, y: mix(-120, p0.y, fall), r: 44};
  }
  if (t < ROLL_B) { const u = lin(t, ROLL_A, ROLL_B, inout), p = ballPath(u), q = iso(p.i, p.j, 40); return {x: q.x, y: q.y, r: 44}; }
  const e = lin(t, ROLL_B, 3.9, ease), p = ballPath(1), q = iso(p.i, p.j, 40);
  return {x: mix(q.x, 1480, e), y: mix(q.y, 640, e), r: mix(44, 70, e)};
};
const World1: React.FC<{t: number}> = ({t}) => {
  const b = ball1(t);
  const redOn = cubes.filter((c) => c.red && t >= c.tt).length;
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {cubes.map((c) => {
          const app = sp(t, 0.05 + (c.i + c.j) * 0.025, 15, 160);
          const rise = c.red ? sp(t, c.tt, 9, 190) : 0;
          const z = 34 + 70 * rise + (1 - app) * -120;
          const top = iso(c.i, c.j, z), b0 = iso(c.i, c.j, 0);
          const hw = TW / 2 - 4, hh = TH / 2 - 2.3;
          const T = `${top.x},${top.y - hh} ${top.x + hw},${top.y} ${top.x},${top.y + hh} ${top.x - hw},${top.y}`;
          const L = `${top.x - hw},${top.y} ${top.x},${top.y + hh} ${b0.x},${b0.y + hh} ${b0.x - hw},${b0.y}`;
          const R = `${top.x + hw},${top.y} ${top.x},${top.y + hh} ${b0.x},${b0.y + hh} ${b0.x + hw},${b0.y}`;
          const red = c.red && rise > 0.02;
          return (
            <g key={`${c.i}-${c.j}`} opacity={cl(app * 1.4)}>
              <polygon points={L} fill={red ? '#B3262B' : '#D9D2C5'} />
              <polygon points={R} fill={red ? '#C9343A' : '#E6E0D4'} />
              <polygon points={T} fill={red ? '#F0585D' : '#FFFFFF'} />
            </g>
          );
        })}
      </svg>
      <Abs x={b.x} y={b.y} z={5}><Ball r={b.r} /></Abs>
      <div style={{position: 'absolute', left: 120, top: 120}}>
        <div style={{...en(260, INK), opacity: lin(t, 1.0, 1.3)}}>{redOn}<span style={{color: RED}}>%</span></div>
        <div style={{...fa(44, '#6B6459', 500), direction: 'rtl', textAlign: 'left', marginTop: 10, opacity: lin(t, 2.0, 2.4)}}>از ربات‌های صنعتی دنیا</div>
      </div>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 2 · red · Toyota / Sony / trains as white pills + seconds dial (4.45 – 8.65)
   ===================================================================== */
const DIAL = {x: 480, y: 600, r: 230};
const World2: React.FC<{t: number}> = ({t}) => {
  const pills: [string, string, number, number, number, number][] = [['car', 'تویوتا', 4.83, 1300, 300, -6], ['tv', 'سونی', 5.45, 1180, 560, 4], ['train', 'قطارهایی که با ثانیه تنظیم می‌شن', 5.87, 1120, 830, -3]];
  const sweep = lin(t, 6.85, 8.2, Easing.linear);
  return (
    <AbsoluteFill style={{background: RED}}>
      {/* giant faint japanese-red rings */}
      {[0, 1, 2].map((k) => <Abs key={k} x={1700} y={-100} s={1 + k * 0.6 + 0.05 * Math.sin(t * 2 + k)}><div style={{width: 700, height: 700, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.18)'}} /></Abs>)}
      {pills.map(([ic, lb, tt, x, y, r]) => {
        const s = sp(t, tt, 12, 170);
        return (
          <Abs key={ic} x={x + (1 - s) * 200} y={y} r={r * s} s={s} o={cl(s * 2)}>
            <div style={{height: 170, padding: '0 56px 0 24px', borderRadius: 85, background: WHITE, display: 'flex', alignItems: 'center', gap: 28, boxShadow: '0 40px 80px rgba(90,0,0,0.35)', flexDirection: 'row-reverse'}}>
              <div style={{width: 122, height: 122, borderRadius: '50%', background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon n={ic} size={76} c={WHITE} draw={lin(t, tt + 0.1, tt + 0.8)} /></div>
              <div style={fa(ic === 'train' ? 52 : 78, INK, 800)}>{lb}</div>
            </div>
          </Abs>
        );
      })}
      {/* seconds dial */}
      <Abs x={DIAL.x} y={DIAL.y} s={sp(t, 6.6, 14, 140)}>
        <svg width={DIAL.r * 2} height={DIAL.r * 2} viewBox="-100 -100 200 200">
          <circle r={98} fill={BLACK} />
          {Array.from({length: 60}, (_, i) => { const a = (i / 60) * Math.PI * 2; const r1 = i % 5 ? 88 : 80; return <line key={i} x1={Math.sin(a) * r1} y1={-Math.cos(a) * r1} x2={Math.sin(a) * 94} y2={-Math.cos(a) * 94} stroke={i / 60 <= sweep ? RED : '#3A3A40'} strokeWidth={i % 5 ? 1.2 : 2.6} />; })}
          <line x1={0} y1={12} x2={Math.sin(sweep * Math.PI * 2) * 76} y2={-Math.cos(sweep * Math.PI * 2) * 76} stroke={RED} strokeWidth={2.4} strokeLinecap="round" />
          <circle r={5} fill={RED} />
          <text y={44} textAnchor="middle" fill={WHITE} style={{fontFamily: 'Inter', fontWeight: 700, fontSize: 20}}>{(sweep * 1.3).toFixed(2)}s</text>
        </svg>
      </Abs>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 3 · black · "AI" made of particles, the red sun is pushed away (8.65 – 14.85)
   ===================================================================== */
const PORTAL3 = {x: 1240, y: 330};
const World3: React.FC<{t: number; dots: [number, number][] | null}> = ({t, dots}) => {
  const bx = mix(-80, 470, lin(t, 12.55, 13.4, ease)), by = 560;
  const dim = lin(t, 13.5, 14.0);
  return (
    <AbsoluteFill style={{background: BLACK}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 55% 45%, rgba(43,75,255,${0.28 + 0.1 * Math.sin(t * 2)}), transparent 55%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {dots && dots.map(([x, y], i) => {
          const r0 = random(`a${i}`), r1 = random(`b${i}`);
          const k = lin(t, 9.5 + r0 * 0.5, 10.4 + r0 * 0.6, ease);
          const sx = (r0 - 0.5) * 2600, sy = (r1 - 0.5) * 1600;
          let px = 1020 + mix(sx, x, k), py = 520 + mix(sy, y, k);
          // repel from the sun
          const dx = px - bx, dy = py - by, dd = Math.sqrt(dx * dx + dy * dy), R = 260;
          if (dd < R && t > 12.5) { const push = (1 - dd / R) * 120 * lin(t, 12.5, 13.2); px += (dx / dd) * push; py += (dy / dd) * push; }
          const wave = Math.max(0, 1 - Math.abs((px - 400) / 1400 - (t - 10.8) * 1.1) * 6);
          const c = wave > 0.2 ? WHITE : r1 > 0.82 ? '#8EA2FF' : COBALT;
          return <circle key={i} cx={px} cy={py} r={4.2 + wave * 3} fill={c} opacity={0.35 + 0.65 * k} />;
        })}
        <circle cx={PORTAL3.x} cy={PORTAL3.y} r={16 + 3 * Math.sin(t * 6)} fill={COBALT} opacity={lin(t, 10.5, 10.8)} />
      </svg>
      <Abs x={CX} y={930} o={lin(t, 9.6, 10.0) * (1 - lin(t, 12.3, 12.6))}><div style={fa(44, '#C7CEFF', 500)}>باهوش‌ترین مدل‌های هوش مصنوعی دنیا</div></Abs>
      <Abs x={bx} y={by} s={1 - 0.35 * dim}><div style={{filter: `grayscale(${dim}) brightness(${1 - dim * 0.4})`}}><Ball r={52} glow={0.6} /></div></Abs>
      <Abs x={bx} y={by} o={dim} s={1 + 0.1 * Math.sin(t * 8)}><div style={{width: 190, height: 190, borderRadius: '50%', border: '3px dashed #6C6F80'}} /></Abs>
      <Abs x={bx} y={by + 170} o={dim}><div style={fa(40, '#8E919F', 500)}>ژاپن؟ تقریباً هیچ‌جا</div></Abs>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 4 · cobalt · three glass pills (14.85 – 19.9)
   ===================================================================== */
const PORTAL4 = {x: 960, y: 900};
const World4: React.FC<{t: number}> = ({t}) => {
  const items: [string, 0 | 1 | 2, number, number, string][] = [['ChatGPT', 0, 14.93, 1440, WHITE], ['Gemini', 1, 16.63, 960, '#CFE0FF'], ['Claude', 2, 18.29, 480, '#FFB38A']];
  const br = lin(t, 18.85, 19.35, inout);
  return (
    <AbsoluteFill style={{background: COBALT}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 120%, rgba(255,255,255,0.35), transparent 60%)'}} />
      {/* horizontal speed lines */}
      {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: ((random(`l${i}`) * 3000 - t * 900 * (0.5 + random(`m${i}`))) % 2600 + 2600) % 2600 - 400, top: random(`n${i}`) * H, width: 300, height: 2, background: 'rgba(255,255,255,0.25)'}} />)}
      {items.map(([nm, k, tt, x, c]) => {
        const s = sp(t, tt, 11, 170);
        return (
          <Abs key={nm} x={x} y={560 - (1 - s) * 120} s={s} o={cl(s * 2)}>
            <div style={{width: 400, height: 400, borderRadius: 200, background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.75)', boxShadow: '0 0 60px rgba(255,255,255,0.35), inset 0 0 60px rgba(255,255,255,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26}}>
              <div style={{transform: `rotate(${(t - tt) * (k === 2 ? 20 : 8)}deg)`}}><Orb size={170} kind={k} c={c} /></div>
              <div style={en(50, WHITE, 700)}>{nm}</div>
            </div>
          </Abs>
        );
      })}
      {/* bracket joining them: one country */}
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <path d="M 1440 330 L 1440 270 L 480 270 L 480 330 M 960 270 L 960 210" fill="none" stroke={WHITE} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - br} />
      </svg>
      <Abs x={CX} y={150} s={sp(t, 19.2, 12, 160)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '14px 32px', borderRadius: 50, background: WHITE}}>
          <div style={{width: 64, height: 40, borderRadius: 6, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>{Array.from({length: 7}, (_, i) => <div key={i} style={{flex: 1, background: i % 2 ? WHITE : '#B22234'}} />)}</div>
          <div style={fa(46, INK, 800)}>همه آمریکایی</div>
        </div>
      </Abs>
      <Abs x={PORTAL4.x} y={PORTAL4.y} s={sp(t, 19.3, 14, 140)}><div style={{width: 56, height: 56, borderRadius: '50%', background: CNRED, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 40px rgba(0,0,0,.3)'}}><Star size={30} c="#FFDE00" /></div></Abs>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 5 · deep red · endless wall of Chinese model chips (19.9 – 25.6)
   ===================================================================== */
const CN = ['DeepSeek', 'Qwen', 'Kimi', 'GLM', 'Doubao', 'MiniMax', 'Hunyuan', 'ERNIE', 'Yi', 'Baichuan', 'Step', 'Spark'];
const World5: React.FC<{t: number}> = ({t}) => {
  const hit = lin(t, 24.0, 24.12) * (1 - lin(t, 24.12, 24.9));
  return (
    <AbsoluteFill style={{background: CNRED, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(255,222,0,0.22), transparent 55%)'}} />
      {Array.from({length: 8}, (_, row) => {
        const dir = row % 2 ? 1 : -1, sp0 = 90 + row * 12;
        const o = lin(t, 20.0 + Math.abs(row - 3.5) * 0.15, 20.4 + Math.abs(row - 3.5) * 0.15);
        const off = ((t - 19.9) * sp0 * dir) % 2400;
        return (
          <div key={row} style={{position: 'absolute', top: 40 + row * 128 + hit * (row - 3.5) * 14, left: -1200 + off, display: 'flex', gap: 22, opacity: o * (row === 3 || row === 4 ? 0.35 : 1)}}>
            {Array.from({length: 24}, (_, k) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 14, height: 86, padding: '0 30px 0 18px', borderRadius: 24, background: 'rgba(0,0,0,0.22)', border: '1.5px solid rgba(255,255,255,0.16)'}}>
                <div style={{width: 46, height: 46, borderRadius: 13, background: '#7A0C0A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Star size={26} c="#FFDE00" /></div>
                <div style={en(34, '#FFE9E6', 600)}>{CN[(k + row * 5) % CN.length]}</div>
              </div>
            ))}
          </div>
        );
      })}
      <Abs x={CX} y={CY} s={sp(t, 20.2, 12, 150) * (1 + hit * 0.35)}>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, padding: '28px 54px 28px 30px', borderRadius: 44, background: '#FFDE00', boxShadow: `0 0 ${60 + hit * 160}px rgba(255,222,0,${0.4 + hit * 0.5})`}}>
          <div style={{width: 96, height: 96, borderRadius: 26, background: CNRED, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Star size={60} c="#FFDE00" /></div>
          <div style={fa(64, '#5A0705', 900)}>چین هم داره</div>
        </div>
      </Abs>
      {/* shockwave */}
      <Abs x={CX} y={CY} s={0.3 + 4 * lin(t, 24.0, 24.9)} o={(1 - lin(t, 24.3, 24.9)) * lin(t, 24.0, 24.04)}><div style={{width: 500, height: 500, borderRadius: '50%', border: '10px solid #FFDE00'}} /></Abs>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 6 · bone · bento of Japan (25.6 – 35.4), opens by zooming OUT of world 5
   ===================================================================== */
const TA = {x: 150, y: 120, w: 560, h: 315};
const TF = {x: 150, y: 810, w: 800, h: 200};
const Tile: React.FC<{r: {x: number; y: number; w: number; h: number}; bg: string; s?: number; children?: React.ReactNode; border?: string}> = ({r, bg, s = 1, children, border}) => (
  <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, borderRadius: 40, background: bg, overflow: 'hidden', transform: `scale(${s})`, opacity: cl(s * 1.5), border, boxShadow: '0 20px 50px rgba(60,50,30,0.12)'}}>{children}</div>
);
const World6: React.FC<{t: number}> = ({t}) => {
  const fl = sp(t, 25.95, 11, 150);
  const ants = (t * 60) % 40;
  const xs = lin(t, 32.9, 33.3);
  return (
    <AbsoluteFill style={{background: BONE}}>
      <Tile r={TA} bg={CNRED}><div style={{width: W, height: H, transform: `scale(${TA.w / W})`, transformOrigin: '0 0'}}><World5 t={t} /></div></Tile>
      <Tile r={{x: 750, y: 120, w: 520, h: 315}} bg={COBALT} s={sp(t, 26.3)}>
        <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', gap: 40}}><Orb size={90} kind={0} c={WHITE} /><Orb size={90} kind={1} c="#CFE0FF" /><Orb size={90} kind={2} c="#FFB38A" /></div>
      </Tile>
      <Tile r={{x: 1310, y: 120, w: 460, h: 650}} bg={WHITE} s={fl}>
        <div style={{position: 'absolute', left: 230 - 130, top: 325 - 130, width: 260, height: 260, borderRadius: '50%', background: RED, transform: `scale(${1 + 0.06 * Math.sin(t * 3)})`}} />
        <div style={{position: 'absolute', bottom: 36, width: '100%', textAlign: 'center', ...fa(48, INK, 800)}}>ژاپن</div>
      </Tile>
      <Tile r={{x: 150, y: 475, w: 360, h: 295}} bg={INK} s={sp(t, 28.4)}>
        <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center'}}><Icon n="arm" size={190} c={WHITE} draw={lin(t, 28.5, 29.6)} sw={1.5} /></div>
      </Tile>
      <Tile r={{x: 550, y: 475, w: 720, h: 295}} bg={RED} s={sp(t, 29.9)}>
        {/* precision ruler */}
        <svg width={720} height={295} style={{position: 'absolute'}}>
          {Array.from({length: 60}, (_, i) => <line key={i} x1={40 + i * 11} y1={160} x2={40 + i * 11} y2={160 - (i % 10 ? (i % 5 ? 26 : 42) : 70)} stroke={WHITE} strokeWidth={2} opacity={0.85} />)}
          <path d={`M ${40 + 649 * lin(t, 30.1, 31.0, inout)} 175 l -14 22 h 28 z`} fill={WHITE} />
        </svg>
        <div style={{position: 'absolute', left: 40, bottom: 26, ...en(46, WHITE, 800)}}>0.001 mm</div>
      </Tile>
      <Tile r={TF} bg={INKBG} s={sp(t, 31.3)}>
        <svg width={TF.w} height={TF.h} style={{position: 'absolute'}}><rect x={8} y={8} width={TF.w - 16} height={TF.h - 16} rx={32} fill="none" stroke="#9A9AA5" strokeWidth={4} strokeDasharray="22 18" strokeDashoffset={-ants} /></svg>
        <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', ...fa(46, '#9A9AA5', 600)}}>مدل هوش مصنوعی جهانی ؟</div>
      </Tile>
      <Tile r={{x: 990, y: 810, w: 780, h: 200}} bg={INK} s={sp(t, 32.55)}>
        <svg width={780} height={200} style={{position: 'absolute'}}>
          {Array.from({length: 260}, (_, i) => { const x = 30 + (i % 40) * 18, y = 30 + Math.floor(i / 40) * 24; const land = Math.sin(x * 0.012) + Math.cos(y * 0.05 + x * 0.004) > 0.2; return land ? <circle key={i} cx={x} cy={y} r={3.5} fill="#4A4A55" /> : null; })}
        </svg>
        <div style={{position: 'absolute', right: 40, top: 50}}><div style={{transform: `scale(${sp(t, 33.0)})`}}><Icon n="x" size={100} c={RED} draw={xs} sw={3} /></div></div>
        <div style={{position: 'absolute', left: 40, bottom: 30, ...fa(40, WHITE, 600)}}>استفاده روزانه مردم دنیا</div>
      </Tile>
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 7 · ink · "?" of dots → prompt bar → analyzing → $64.6B of gold dots (35.4 – 45.45)
   ===================================================================== */
const PORTAL7 = {x: 1640, y: 470};
const Q = 'چرا ژاپن ChatGPT خودش رو نداره؟';
const World7: React.FC<{t: number; q: [number, number][] | null; money: [number, number][] | null}> = ({t, q, money}) => {
  const bar = lin(t, 37.7, 38.2, ease);
  const typed = Math.round(Q.length * lin(t, 38.1, 39.75, Easing.linear));
  const morph = lin(t, 40.6, 41.0, inout);
  const burst = t >= 42.55;
  const qOut = lin(t, 37.6, 38.0);
  return (
    <AbsoluteFill style={{background: INKBG}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, rgba(242,193,78,${burst ? 0.22 : 0.06}), transparent 55%)`}} />
      <svg width={W} height={H} style={{position: 'absolute'}}>
        {q && !burst && q.map(([x, y], i) => {
          const r0 = random(`q${i}`), k = lin(t, 35.45 + r0 * 0.4, 36.2 + r0 * 0.4);
          const pulse = 1 + 0.12 * lin(t, 36.95, 37.05) * (1 - lin(t, 37.05, 37.4));
          const px = CX + mix((r0 - 0.5) * 900, x * pulse, k), py = 470 + mix((random(`w${i}`) - 0.5) * 900, y * pulse, k) + qOut * (560 - 470 - y);
          return <circle key={i} cx={px} cy={py} r={4.5} fill={RED} opacity={(1 - qOut) * k} />;
        })}
        {money && burst && money.map(([x, y], i) => {
          const r0 = random(`m${i}`), a = r0 * Math.PI * 2, d = 200 + random(`n${i}`) * 700;
          const k = lin(t, 42.6 + r0 * 0.25, 43.4 + r0 * 0.4);
          const px = mix(CX + Math.cos(a) * d * lin(t, 42.55, 42.8), CX + x, k), py = mix(500 + Math.sin(a) * d * lin(t, 42.55, 42.8), 470 + y, k);
          return <circle key={i} cx={px} cy={py} r={4.6} fill={random(`o${i}`) > 0.8 ? '#FFF1C4' : GOLD} />;
        })}
        {burst && <circle cx={PORTAL7.x} cy={PORTAL7.y} r={18} fill={GOLD} opacity={lin(t, 43.6, 43.9)} />}
      </svg>
      {/* prompt bar → analyzing pill */}
      {!burst && t > 37.6 && (
        <Abs x={CX} y={mix(700, 560, bar)} o={bar} s={1 - 0.15 * lin(t, 42.3, 42.55, expoIn)}>
          <div style={{width: mix(1240, 520, morph), height: mix(130, 110, morph), borderRadius: 65, background: morph > 0.5 ? 'rgba(242,193,78,0.12)' : '#1E1E25', border: `2px solid ${morph > 0.5 ? GOLD : '#34343E'}`, boxShadow: morph > 0.5 ? `0 0 ${50 + 30 * Math.sin(t * 6)}px rgba(242,193,78,0.45)` : 'none', display: 'flex', alignItems: 'center', justifyContent: morph > 0.5 ? 'center' : 'space-between', padding: '0 22px 0 48px', gap: 24, overflow: 'hidden'}}>
            {morph < 0.5 ? (
              <>
                <div style={{width: 86, height: 86, borderRadius: '50%', background: typed === Q.length ? GOLD : '#2E2E36', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 - 0.15 * lin(t, 40.3, 40.4) + 0.15 * lin(t, 40.4, 40.55)})`}}><Icon n="send" size={46} c={INK} sw={2.4} /></div>
                <div style={{...fa(50, WHITE, 500), flex: 1, textAlign: 'right'}}>{Q.slice(0, typed)}<span style={{opacity: Math.sin(t * 12) > 0 ? 1 : 0, color: GOLD}}>|</span></div>
              </>
            ) : (
              <>
                <div style={fa(46, GOLD, 700)}>در حال تحلیل…</div>
                <svg width={56} height={56} viewBox="0 0 50 50" style={{transform: `rotate(${t * 400}deg)`}}><circle cx={25} cy={25} r={20} fill="none" stroke={GOLD} strokeWidth={5} strokeLinecap="round" strokeDasharray="80 200" /></svg>
              </>
            )}
          </div>
        </Abs>
      )}
      {/* cursor */}
      {t > 39.8 && t < 40.7 && <Abs x={mix(1300, 383, lin(t, 39.8, 40.3, inout))} y={mix(800, 578, lin(t, 39.8, 40.3, inout))}><svg width={46} height={46} viewBox="0 0 24 24"><path d="M4 3l7 18 2.5-7.5L21 11z" fill={WHITE} stroke={INK} strokeWidth={1.2} /></svg></Abs>}
      {burst && <Abs x={CX} y={760} o={lin(t, 43.3, 43.7)}><div style={{...fa(48, '#F6E2AE', 600)}}>پرداختی سافت‌بانک ژاپن به OpenAI</div></Abs>}
    </AbsoluteFill>
  );
};

/* =====================================================================
   WORLD 8 · gold · SoftBank throws the red sun at OpenAI, 13% (45.45 – 54.45)
   ===================================================================== */
const SB = {x: 1450, y: 470}, OA = {x: 470, y: 470};
const arc = (u: number) => ({x: mix(SB.x - 160, OA.x + 180, u), y: mix(SB.y, OA.y, u) - Math.sin(u * Math.PI) * 330});
const World8: React.FC<{t: number}> = ({t}) => {
  const u = lin(t, 48.95, 50.3, inout);
  const flying = t > 48.95 && t < 50.3;
  const landed = t >= 50.3;
  const ring = lin(t, 52.3, 53.4);
  const bp = !landed ? (t < 48.95 ? {x: SB.x - 160, y: SB.y} : arc(u)) : {x: OA.x + 180 * Math.cos(-0.5), y: OA.y + 180 * Math.sin(-0.5)};
  return (
    <AbsoluteFill style={{background: GOLD}}>
      {/* SoftBank card */}
      <Abs x={SB.x} y={SB.y} s={sp(t, 46.9, 12, 150)} r={-4 * (1 - sp(t, 46.9))}>
        <div style={{width: 400, height: 400, borderRadius: 60, background: WHITE, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, boxShadow: '0 50px 90px rgba(120,80,0,0.3)'}}>
          <div style={{width: 120, height: 80, borderRadius: 12, background: WHITE, border: '2px solid #EEE', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 44, height: 44, borderRadius: '50%', background: RED}} /></div>
          <div style={en(64, INK, 800)}>SoftBank</div>
        </div>
      </Abs>
      {/* OpenAI card with 13% ring */}
      <Abs x={OA.x} y={OA.y} s={sp(t, 49.85, 12, 150)}>
        <div style={{position: 'relative', width: 400, height: 400, borderRadius: 60, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 50px 90px rgba(0,0,0,0.3)'}}>
          <svg width={330} height={330} viewBox="0 0 330 330" style={{position: 'absolute', transform: 'rotate(-90deg)'}}>
            <circle cx={165} cy={165} r={145} fill="none" stroke="#2C2C33" strokeWidth={26} />
            <circle cx={165} cy={165} r={145} fill="none" stroke={RED} strokeWidth={26} strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - 13 * ring} />
          </svg>
          <Orb size={150} kind={0} c={WHITE} />
        </div>
      </Abs>
      <Abs x={OA.x} y={OA.y + 260} o={lin(t, 50.2, 50.5)}><div style={en(46, INK, 700)}>OpenAI</div></Abs>
      {/* coin trail */}
      {flying && Array.from({length: 9}, (_, i) => { const q = arc(Math.max(0, u - i * 0.045)); return <Abs key={i} x={q.x} y={q.y} s={1 - i * 0.09} o={1 - i * 0.1}><div style={{width: 46, height: 46, borderRadius: '50%', background: WHITE, border: `5px solid ${INK}`}} /></Abs>; })}
      <Abs x={bp.x} y={bp.y} s={1 + 0.25 * lin(t, 50.3, 50.4) * (1 - lin(t, 50.4, 50.8))}><Ball r={46} glow={0.25} /></Abs>
      <Abs x={1010} y={830} s={sp(t, 52.4, 11, 160)}><div style={en(230, INK, 900)}>{Math.round(13 * ring)}<span style={{color: RED}}>%</span></div></Abs>
      <Abs x={1010} y={990} o={lin(t, 52.6, 53.0)}><div style={fa(44, '#5B4300', 600)}>سهم ژاپن از OpenAI</div></Abs>
    </AbsoluteFill>
  );
};
const BALL8 = {x: OA.x + 180 * Math.cos(-0.5), y: OA.y + 180 * Math.sin(-0.5)};

/* =====================================================================
   WORLD 9 · red · stop building, start buying (54.45 – 61.7)
   ===================================================================== */
const World9: React.FC<{t: number}> = ({t}) => {
  const fall = lin(t, 57.7, 58.6, expoIn);
  const cut = lin(t, 59.4, 60.6, inout);
  const bag = sp(t, 60.85, 9, 180);
  return (
    <AbsoluteFill style={{background: RED}}>
      {/* japan tries to build: stacking blocks */}
      {Array.from({length: 9}, (_, i) => {
        const col = i % 3, row = Math.floor(i / 3), at = 55.2 + i * 0.22;
        const s = sp(t, at, 13, 200);
        const fx = (random(`f${i}`) - 0.5) * 600 * fall, fy = fall * (900 + random(`g${i}`) * 400), fr = (random(`h${i}`) - 0.5) * 200 * fall;
        return <Abs key={i} x={560 + (col - 1) * 150 + fx} y={760 - row * 150 - (1 - s) * 400 + fy} r={fr} o={cl(s * 2)}><div style={{width: 140, height: 140, borderRadius: 26, background: WHITE, boxShadow: '0 20px 40px rgba(80,0,0,.25)'}} /></Abs>;
      })}
      <Abs x={560} y={300} o={lin(t, 55.3, 55.7) * (1 - lin(t, 57.6, 58.0))}><div style={fa(52, WHITE, 800)}>ساختن مدل خودش</div></Abs>
      <svg width={W} height={H} style={{position: 'absolute'}}><path d="M 330 300 L 790 300" stroke={INK} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, 57.6, 57.9)} opacity={1 - lin(t, 58.2, 58.5)} /></svg>
      {/* the american model, a slice is taken */}
      <Abs x={1180} y={520} s={sp(t, 58.5, 12, 150)}>
        <svg width={420} height={420} viewBox="-110 -110 220 220">
          <path d={`M 0 0 L 0 -100 A 100 100 0 1 1 ${100 * Math.sin(-0.13 * 2 * Math.PI)} ${-100 * Math.cos(-0.13 * 2 * Math.PI)} Z`} fill={INK} transform="rotate(0)" />
          <g transform={`translate(${cut * -40}, ${-cut * 60})`}><path d={`M 0 0 L ${100 * Math.sin(-0.13 * 2 * Math.PI)} ${-100 * Math.cos(-0.13 * 2 * Math.PI)} A 100 100 0 0 1 0 -100 Z`} fill={WHITE} opacity={1 - lin(t, 60.4, 60.7)} transform={`translate(${cut * 2.6 * 160}, ${cut * 40}) scale(${1 - cut * 0.5})`} /></g>
          <text y={14} textAnchor="middle" fill={WHITE} style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 34}}>OpenAI</text>
        </svg>
      </Abs>
      {/* japan's shopping bag */}
      <Abs x={1600} y={600} s={sp(t, 59.2, 12, 150) * (1 + 0.18 * bag * (1 - lin(t, 61.0, 61.5)))}>
        <div style={{width: 230, height: 230, borderRadius: 54, background: WHITE, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 40px 80px rgba(80,0,0,.3)', position: 'relative'}}>
          <Icon n="bag" size={140} c={INK} sw={1.8} />
          <div style={{position: 'absolute', top: 110, width: 40, height: 40, borderRadius: '50%', background: RED, transform: `scale(${bag})`}} />
        </div>
      </Abs>
      <Abs x={1600} y={790} o={lin(t, 61.0, 61.3)}><div style={fa(50, WHITE, 800)}>خریده!</div></Abs>
    </AbsoluteFill>
  );
};

/* =====================================================================
   the one-take: each world is entered through a detail of the previous
   ===================================================================== */
type Portal = {x: number; y: number};
const Zoom: React.FC<{t: number; at: number; dur?: number; portal: Portal; outer: React.ReactNode; outerBg: string; inner: React.ReactNode; innerBg: string}> = ({t, at, dur = 0.55, portal, outer, outerBg, inner, innerBg}) => {
  const e = lin(t, at - dur, at, Easing.bezier(0.55, 0, 0.9, 0.4));
  const k = Math.pow(70, e);
  const fx = mix(CX, portal.x, Math.min(1, e * 1.6)), fy = mix(CY, portal.y, Math.min(1, e * 1.6));
  const e2 = lin(t, at - dur * 0.45, at, ease);
  return (
    <AbsoluteFill>
      <Cam k={k} fx={fx} fy={fy} bg={outerBg}>{outer}</Cam>
      {e > 0.55 && (
        <AbsoluteFill style={{opacity: cl((e - 0.55) / 0.25)}}>
          <Cam k={mix(0.25, 1, e2)} fx={CX} fy={CY} bg={innerBg}>{inner}</Cam>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const OneTake: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ai = useDots('AI', '800 620px Inter', 1100, 640, 13);
  const q = useDots('؟', '900 640px Vazirmatn', 700, 760, 15);
  const money = useDots('$64.6B', '800 300px Inter', 1500, 380, 10);

  const b1 = ball1(3.9);
  let view: React.ReactNode;
  if (t < 4.45) view = t > 3.9 ? <Zoom t={t} at={4.45} portal={{x: b1.x, y: b1.y}} outer={<World1 t={t} />} outerBg={CREAM} inner={<World2 t={t} />} innerBg={RED} /> : <World1 t={t} />;
  else if (t < 8.65) view = t > 8.1 ? <Zoom t={t} at={8.65} portal={DIAL} outer={<World2 t={t} />} outerBg={RED} inner={<World3 t={t} dots={ai} />} innerBg={BLACK} /> : <World2 t={t} />;
  else if (t < 14.85) view = t > 14.3 ? <Zoom t={t} at={14.85} portal={PORTAL3} outer={<World3 t={t} dots={ai} />} outerBg={BLACK} inner={<World4 t={t} />} innerBg={COBALT} /> : <World3 t={t} dots={ai} />;
  else if (t < 19.9) view = t > 19.35 ? <Zoom t={t} at={19.9} portal={PORTAL4} outer={<World4 t={t} />} outerBg={COBALT} inner={<World5 t={t} />} innerBg={CNRED} /> : <World4 t={t} />;
  else if (t < 25.6) view = <World5 t={t} />;
  else if (t < 35.4) {
    // zoom OUT of world 5 into its bento tile
    const e = lin(t, 25.6, 26.35, Easing.bezier(0.33, 0, 0.1, 1));
    const k0 = W / TA.w;
    const w6 = <World6 t={t} />;
    view = t > 34.85 ? <Zoom t={t} at={35.4} portal={{x: TF.x + TF.w / 2, y: TF.y + TF.h / 2}} outer={w6} outerBg={BONE} inner={<World7 t={t} q={q} money={money} />} innerBg={INKBG} />
      : <Cam k={mix(k0, 1, e)} fx={mix(TA.x + TA.w / 2, CX, e)} fy={mix(TA.y + TA.h / 2, CY, e)} bg={BONE}>{w6}</Cam>;
  } else if (t < 45.45) view = t > 44.9 ? <Zoom t={t} at={45.45} portal={PORTAL7} outer={<World7 t={t} q={q} money={money} />} outerBg={INKBG} inner={<World8 t={t} />} innerBg={GOLD} /> : <World7 t={t} q={q} money={money} />;
  else if (t < 54.45) view = t > 53.9 ? <Zoom t={t} at={54.45} portal={BALL8} outer={<World8 t={t} />} outerBg={GOLD} inner={<World9 t={t} />} innerBg={RED} /> : <World8 t={t} />;
  else view = <World9 t={t} />;

  const S = (at: number, n: string, v = 0.3) => <Sequence from={F(at)} durationInFrames={F(2.5)} layout="none"><Audio src={staticFile(`reelcn/sfx/${n}.mp3`)} volume={v} /></Sequence>;
  return (
    <AbsoluteFill style={{background: CREAM}}>
      {view}
      {/* film grain for texture */}
      <AbsoluteFill style={{opacity: 0.05, backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' seed='${f % 7}'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`, mixBlendMode: 'overlay'}} />
      <Audio src={staticFile('jp_voice.wav')} />
      <Audio src={staticFile('reel_bed.wav')} volume={0.04} />
      {S(0.55, 'pop', 0.3)}{S(1.0, 'whoosh-soft', 0.15)}
      {[3.9, 8.1, 14.3, 19.35, 34.85, 44.9, 53.9].map((a) => <React.Fragment key={a}>{S(a + 0.1, 'whoosh', 0.22)}</React.Fragment>)}
      {S(25.6, 'swoosh', 0.22)}
      {[4.83, 5.45, 5.87].map((a) => <React.Fragment key={a}>{S(a, 'pop', 0.22)}</React.Fragment>)}
      {S(6.85, 'tick', 0.2)}{S(10.8, 'sparkle', 0.22)}{S(12.6, 'swish', 0.2)}
      {[14.93, 16.63, 18.29].map((a) => <React.Fragment key={a}>{S(a, 'pop-high', 0.2)}</React.Fragment>)}
      {S(24.0, 'impact', 0.3)}{S(25.95, 'pop', 0.25)}{S(33.0, 'click-soft', 0.25)}
      {S(38.1, 'typing', 0.2)}{S(40.35, 'click-soft', 0.3)}{S(42.55, 'riser-short', 0.25)}{S(43.4, 'coin', 0.3)}
      {S(48.95, 'swoosh', 0.25)}{S(50.3, 'pop', 0.3)}{S(53.4, 'ding', 0.2)}
      {S(57.7, 'impact', 0.25)}{S(60.85, 'coin', 0.3)}
    </AbsoluteFill>
  );
};

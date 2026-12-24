// trans3.tsx · editorial hand-offs: halftone-dot dive, paper tear, press roller, type mask, inversion slice,
// shredder strips, ink bleed, misregistration, page peel, page flip (to the back), pull-to-print.
import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import {W, H, CX, CY, lin, mix, cl, ease, inout, fa} from './kit';
import {INK, PAPER, ACC, R, tornPath} from './mono';

export type Kind = 'dot' | 'tear' | 'press' | 'typemask' | 'invert' | 'shred' | 'bleed' | 'misreg' | 'peel' | 'flip' | 'pull' | 'cut';
type TP = {t: number; at: number; a: React.ReactNode; b: React.ReactNode; px: number; py: number; bg: string; word?: string};
export const WIN: Record<Kind, [number, number]> = {
  dot: [0.6, 0.2], tear: [0.5, 0.25], press: [0.5, 0.15], typemask: [0.55, 0.3], invert: [0.2, 0.2], shred: [0.45, 0.25],
  bleed: [0.45, 0.15], misreg: [0.3, 0.25], peel: [0.55, 0.1], flip: [0.4, 0.35], pull: [0.2, 0.6], cut: [0, 0],
};

/* dive into one halftone dot: the dot grows into a disc that holds the next world */
const Dot: React.FC<TP> = ({t, at, a, b, px, py}) => {
  const e = lin(t, at - 0.6, at, Easing.bezier(0.55, 0, 0.9, 0.4));
  const k = Math.pow(30, e);
  const fx = mix(CX, px, Math.min(1, e * 1.6)), fy = mix(CY, py, Math.min(1, e * 1.6));
  const d = lin(t, at - 0.32, at + 0.2, Easing.bezier(0.3, 0, 0.2, 1));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <div style={{position: 'absolute', width: W, height: H, transformOrigin: '0 0', transform: `translate(${CX - fx * k}px, ${CY - fy * k}px) scale(${k})`}}>{a}</div>
      {d > 0 && <AbsoluteFill style={{clipPath: `circle(${d * 1150}px at ${CX}px ${CY}px)`}}>{b}</AbsoluteFill>}
      {d > 0 && d < 1 && <AbsoluteFill style={{pointerEvents: 'none'}}><div style={{position: 'absolute', left: CX - d * 1150, top: CY - d * 1150, width: d * 2300, height: d * 2300, borderRadius: '50%', border: `${14 * (1 - d)}px solid ${ACC}`}} /></AbsoluteFill>}
    </AbsoluteFill>
  );
};
/* paper tear: the top sheet rips along a jagged line and both halves fly apart */
const Tear: React.FC<TP> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.5, at + 0.25, Easing.bezier(0.5, 0, 0.3, 1));
  const y = H * 0.48;
  const top = tornPath('tr', y, 30, 46, 'bottom'), bot = tornPath('tr', y, 30, 46, 'top');
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {b}
      <AbsoluteFill style={{clipPath: top, transform: `translateY(${-e * 1150}px) rotate(${-e * 9}deg)`, filter: `drop-shadow(0 20px 30px rgba(0,0,0,0.4))`}}>
        {a}
        <AbsoluteFill style={{background: `linear-gradient(transparent ${y - 26}px, ${PAPER} ${y - 6}px)`, opacity: cl(e * 6)}} />
      </AbsoluteFill>
      <AbsoluteFill style={{clipPath: bot, transform: `translateY(${e * 1250}px) rotate(${e * 7}deg)`}}>
        {a}
        <AbsoluteFill style={{background: `linear-gradient(${PAPER} ${y + 6}px, transparent ${y + 30}px)`, opacity: cl(e * 6)}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* press roller: a black cylinder rolls down the page and prints the next world behind it */
const Press: React.FC<TP> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.5, at + 0.15, inout);
  const y = mix(-160, H + 160, e);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {a}
      <AbsoluteFill style={{clipPath: `inset(0 0 ${Math.max(0, H - y)}px 0)`}}>{b}</AbsoluteFill>
      <div style={{position: 'absolute', left: -20, top: y - 110, width: W + 40, height: 220, borderRadius: 110, background: 'linear-gradient(#000, #3a3a3a 30%, #111 55%, #000)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
        {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: ((i * 90 + t * 900) % (W + 120)) - 60, top: 20, width: 6, height: 180, background: 'rgba(255,255,255,0.12)'}} />)}
      </div>
    </AbsoluteFill>
  );
};
/* type mask: the next world lives inside a giant word that grows until it is the frame */
const TypeM: React.FC<TP> = ({t, at, a, b, word = 'ازدواج'}) => {
  const e = lin(t, at - 0.55, at + 0.3, Easing.bezier(0.7, 0, 0.84, 0));
  const s = mix(0.35, 34, e);
  return (
    <AbsoluteFill>
      {a}
      <AbsoluteFill style={{isolation: 'isolate', opacity: cl((t - (at - 0.55)) / 0.08)}}>
        {b}
        <AbsoluteFill style={{background: INK, mixBlendMode: 'multiply'}}>
          <div style={{position: 'absolute', left: CX + 0, top: CY - 40, transform: `translate(-50%,-50%) scale(${s})`, transformOrigin: '50% 58%', ...fa(330, '#fff', 900)}}>{word}</div>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* inversion slice: 4 frames of negative and offset bands, then the new world */
const Invert: React.FC<TP> = ({t, at, a, b}) => {
  const f = Math.floor((t - (at - 0.2)) * 30);
  const showB = t >= at;
  const N = 7;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      {Array.from({length: N}, (_, i) => {
        const off = ((R('iv' + i + f) - 0.5) * 260) * (f % 2 ? 1 : -1) * (Math.abs(t - at) < 0.17 ? 1 : 0);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: (i * H) / N, width: W, height: H / N + 1, overflow: 'hidden', transform: `translateX(${off}px)`, filter: f % 3 === 1 ? 'invert(1) hue-rotate(180deg)' : 'none'}}>
            <div style={{position: 'absolute', left: 0, top: -(i * H) / N, width: W, height: H}}>{showB ? b : a}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
/* shredder: vertical strips of the old page fall away, alternating, revealing the new */
const Shred: React.FC<TP> = ({t, at, a, b}) => {
  const N = 12, sw = W / N;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {b}
      {Array.from({length: N}, (_, i) => {
        const st = at - 0.45 + R('sh' + i) * 0.22;
        const e = lin(t, st, st + 0.42, Easing.in(Easing.quad));
        return (
          <div key={i} style={{position: 'absolute', left: i * sw, top: 0, width: sw + 1, height: H, overflow: 'hidden', transform: `translateY(${(i % 2 ? 1 : -1) * e * (H + 200)}px) rotate(${(i % 2 ? 1 : -1) * e * 6}deg)`, boxShadow: e > 0 ? '0 0 30px rgba(0,0,0,0.35)' : 'none'}}>
            <div style={{position: 'absolute', left: -i * sw, top: 0, width: W, height: H}}>{a}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
/* ink bleed: black ink spreads with ragged edges from a point, the next world surfaces inside it */
const blob = (px: number, py: number, r: number, t: number, seed: string) => {
  const pts: string[] = [];
  for (let i = 0; i < 64; i++) {
    const g = (i / 64) * Math.PI * 2;
    const rr = r * (1 + 0.16 * Math.sin(g * 7 + t * 3) + 0.1 * Math.sin(g * 13 - t * 5) + (R(seed + i) - 0.5) * 0.12);
    pts.push(`${px + Math.cos(g) * rr}px ${py + Math.sin(g) * rr}px`);
  }
  return `polygon(${pts.join(',')})`;
};
const Bleed: React.FC<TP> = ({t, at, a, b, px, py}) => {
  const e = lin(t, at - 0.45, at + 0.05, Easing.bezier(0.4, 0, 0.2, 1));
  const e2 = lin(t, at - 0.3, at + 0.15, Easing.bezier(0.4, 0, 0.2, 1));
  return (
    <AbsoluteFill>
      {a}
      <AbsoluteFill style={{clipPath: blob(px, py, e * 2400, t, 'bl'), background: INK}} />
      <AbsoluteFill style={{clipPath: blob(px, py, e2 * 2400, t, 'bm')}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};
/* misregistration: the page splits into an ink plate and an accent plate that slide apart and re-register */
const Misreg: React.FC<TP> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.3, at + 0.25, (x) => x);
  const amp = Math.sin(e * Math.PI) * 70;
  const node = t < at ? a : b;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PAPER}}>
      <AbsoluteFill style={{transform: `translate(${-amp}px, ${amp * 0.4}px)`}}>{node}</AbsoluteFill>
      <AbsoluteFill style={{transform: `translate(${amp}px, ${-amp * 0.4}px)`, mixBlendMode: 'multiply', opacity: cl(amp / 30) * 0.9}}>
        <AbsoluteFill style={{filter: 'grayscale(1) contrast(3)'}}>{node}</AbsoluteFill>
        <AbsoluteFill style={{background: ACC, mixBlendMode: 'lighten'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* page peel: the corner curls up along a 45° fold and the sheet is pulled away diagonally */
type P2 = [number, number];
const clipHalf = (poly: P2[], f: (p: P2) => number): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const A = poly[i], B = poly[(i + 1) % poly.length], fa_ = f(A), fb = f(B);
    if (fa_ >= 0) out.push(A);
    if ((fa_ >= 0) !== (fb >= 0)) { const u = fa_ / (fa_ - fb); out.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); }
  }
  return out;
};
const polyCss = (p: P2[]) => (p.length < 3 ? 'polygon(0 0,0 0,0 0)' : `polygon(${p.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`);
const Peel: React.FC<TP> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.55, at + 0.1, Easing.bezier(0.5, 0, 0.5, 1));
  const d = e * (W + H) * 1.02;
  const c = d - H; // fold line: x - y = c
  const frame: P2[] = [[0, 0], [W, 0], [W, H], [0, H]];
  const keep = clipHalf(frame, ([x, y]) => x - y - c);
  const removed = clipHalf(frame, ([x, y]) => -(x - y - c));
  const flap = clipHalf(removed.map(([x, y]) => [y + c, x - c] as P2), ([x, y]) => x - y - c + 0.01);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      {b}
      <AbsoluteFill style={{clipPath: polyCss(keep)}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{filter: 'drop-shadow(-24px 24px 30px rgba(0,0,0,0.4))'}}>
        <AbsoluteFill style={{clipPath: polyCss(flap), background: `linear-gradient(135deg, #fff, ${PAPER} 45%, #bdb9b2)`}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* page flip on the vertical axis — we turn the sheet over and read its back */
const Flip: React.FC<TP> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.4, at + 0.35, inout);
  const first = e < 0.5;
  const ang = first ? e * 180 : -180 + e * 180;
  return (
    <AbsoluteFill style={{background: INK, perspective: 2400}}>
      <AbsoluteFill style={{transform: `rotateY(${ang}deg) scale(${1 - Math.sin(e * Math.PI) * 0.3})`, overflow: 'hidden', boxShadow: '0 40px 90px rgba(0,0,0,0.6)'}}>
        {first ? a : b}
        <AbsoluteFill style={{background: '#000', opacity: Math.sin(e * Math.PI) * 0.45}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/* pull: the old world shrinks into a print pinned in the new one */
const Pull: React.FC<TP> = ({t, at, a, b, px, py}) => {
  const e = lin(t, at - 0.2, at + 0.6, inout);
  const s = mix(1, 0.22, e);
  return (
    <AbsoluteFill>
      {b}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${mix(0, px - (W * s) / 2, e)}px, ${mix(0, py - (H * s) / 2, e)}px) scale(${s}) rotate(${e * -6}deg)`, overflow: 'hidden', border: `${e * 40}px solid #fff`, boxShadow: `0 ${e * 60}px ${e * 120}px rgba(0,0,0,0.35)`, opacity: 1 - lin(t, at + 0.4, at + 0.6, (x) => x)}}>{a}</div>
    </AbsoluteFill>
  );
};

export const Trans: React.FC<TP & {kind: Kind}> = (p) => {
  switch (p.kind) {
    case 'dot': return <Dot {...p} />;
    case 'tear': return <Tear {...p} />;
    case 'press': return <Press {...p} />;
    case 'typemask': return <TypeM {...p} />;
    case 'invert': return <Invert {...p} />;
    case 'shred': return <Shred {...p} />;
    case 'bleed': return <Bleed {...p} />;
    case 'misreg': return <Misreg {...p} />;
    case 'peel': return <Peel {...p} />;
    case 'flip': return <Flip {...p} />;
    case 'pull': return <Pull {...p} />;
    default: return <>{p.t < p.at ? p.a : p.b}</>;
  }
};

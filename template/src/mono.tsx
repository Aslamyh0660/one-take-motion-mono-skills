// mono.tsx · "monochrome editorial" style kit: paper, ink, halftone, print marks, ONE accent.
import React from 'react';
import {AbsoluteFill, Img, staticFile, random} from 'remotion';
import {W, H, lin, mix, cl, ease, fa, en, mono, Abs} from './kit';
// NEVER add registration/crop marks, corner crosshairs, frame lines or colour swatch strips (STYLE_MONO.md § 8).

export const PAPER = '#F4F2EE';
export const INK = '#0E0E0E';
export const G1 = '#D9D6D0', G2 = '#A9A6A0', G3 = '#5E5C58';
import {ACCENT} from './style';
export const ACC = ACCENT; // the film's ONE accent colour: set it in style.ts only
export const R = (s: string) => random(s);

/* paper fibre texture + grain (static per frame seed) */
export const Paper: React.FC<{c?: string; t: number; dark?: boolean; children?: React.ReactNode; grid?: boolean}> = ({c, t, dark, children, grid}) => {
  const bg = c || (dark ? INK : PAPER);
  const seed = Math.floor(t * 12) % 9;
  const line = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
  return (
    <AbsoluteFill style={{background: bg, overflow: 'hidden'}}>
      {/* paper fibres */}
      <AbsoluteFill style={{opacity: dark ? 0.12 : 0.18, mixBlendMode: dark ? 'screen' : 'multiply', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.012 0.04' numOctaves='4' seed='3'/><feColorMatrix values='0 0 0 0 ${dark ? 1 : 0.3}  0 0 0 0 ${dark ? 1 : 0.28}  0 0 0 0 ${dark ? 1 : 0.25}  0 0 0 0.55 0'/></filter><rect width='600' height='600' filter='url(%23p)'/></svg>")`}} />
      {grid && <AbsoluteFill style={{backgroundImage: `linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: `${W / 6}px 100%`}} />}
      {children}
      {/* film grain, alive */}
      <AbsoluteFill style={{pointerEvents: 'none', opacity: dark ? 0.16 : 0.12, mixBlendMode: dark ? 'screen' : 'multiply', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.1' seed='${seed}'/><feColorMatrix values='0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")`}} />
    </AbsoluteFill>
  );
};

/* real photo as true halftone (contrast-threshold trick). dot = cell px; tone shifts brightness */
export const Halftone: React.FC<{src: string; w: number; h: number; dot?: number; pos?: string; tone?: number; ink?: string; paper?: string; angle?: number; thumb?: boolean}> = ({src, w, h, dot = 12, pos = 'center', tone = 1, ink = INK, paper = PAPER, angle = 45, thumb}) => (
  <div style={{position: 'relative', width: w, height: h, overflow: 'hidden', background: paper}}>
    <div style={{position: 'absolute', inset: 0, background: '#fff', filter: 'contrast(30)', overflow: 'hidden'}}>
      <Img src={staticFile(thumb ? src : `images/${src}`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, filter: `grayscale(1) brightness(${tone}) contrast(1.15) blur(${dot * 0.22}px)`}} />
      <div style={{position: 'absolute', inset: -w, transform: `rotate(${angle}deg)`, backgroundImage: `radial-gradient(circle at center, #000 0, #fff ${dot * 1.02}px)`, backgroundSize: `${dot}px ${dot}px`, mixBlendMode: 'screen'}} />
    </div>
    {/* recolour: black -> ink, white -> paper */}
    <div style={{position: 'absolute', inset: 0, background: paper, mixBlendMode: 'multiply'}} />
    {ink !== INK && <div style={{position: 'absolute', inset: 0, background: ink, mixBlendMode: 'lighten'}} />}
  </div>
);

/* typographic knock-out: b shows through big letters (white cover, black letters, screen blend) */
export const TypeMask: React.FC<{children: React.ReactNode; text: string; size: number; s?: number; latin?: boolean; x?: number; y?: number; cover?: string}> = ({children, text, size, s = 1, latin, x = W / 2, y = H / 2, cover = '#fff'}) => (
  <AbsoluteFill style={{isolation: 'isolate'}}>
    {children}
    <AbsoluteFill style={{background: cover, mixBlendMode: cover === '#fff' ? 'screen' : 'multiply'}}>
      <Abs x={x} y={y} s={s}><div style={latin ? en(size, cover === '#fff' ? '#000' : '#fff', 900) : fa(size, cover === '#fff' ? '#000' : '#fff', 900)}>{text}</div></Abs>
    </AbsoluteFill>
  </AbsoluteFill>
);

/* torn-paper edge polygon (horizontal edge at y with jag) */
export const tornPath = (seed: string, y: number, amp = 26, n = 40, side: 'top' | 'bottom' = 'bottom') => {
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * W;
    const yy = y + (R(seed + i) - 0.5) * amp * 2 + Math.sin(i * 0.7) * amp * 0.4;
    pts.push(`${x.toFixed(1)}px ${yy.toFixed(1)}px`);
  }
  return side === 'bottom' ? `polygon(0 0, ${W}px 0, ${pts.reverse().join(',')})` : `polygon(${pts.join(',')}, ${W}px ${H}px, 0 ${H}px)`;
};

/* label strip (editorial tag). accent=true uses the one accent colour */
export const Tag: React.FC<{children: React.ReactNode; size?: number; accent?: boolean; dark?: boolean; latin?: boolean; style?: React.CSSProperties}> = ({children, size = 56, accent, dark, latin, style}) => {
  const bg = accent ? ACC : dark ? '#fff' : INK, c = accent ? '#fff' : dark ? INK : '#fff';
  return <div style={{...(latin ? en(size, c, 900) : fa(size, c, 900)), background: bg, padding: `${size * 0.16}px ${size * 0.5}px`, ...style}}>{children}</div>;
};
/* rubber stamp (one accent) */
export const Stamp: React.FC<{t: number; at: number; text: string; size?: number; r?: number; c?: string; latin?: boolean}> = ({t, at, text, size = 90, r = -10, c = ACC, latin}) => {
  if (t < at - 0.06) return null;
  const e = lin(t, at - 0.06, at + 0.06, (x) => x);
  return (
    <div style={{transform: `rotate(${r}deg) scale(${mix(2.6, 1, e)})`, opacity: e * 0.92, border: `${size * 0.08}px solid ${c}`, padding: `${size * 0.06}px ${size * 0.36}px`, ...(latin ? en(size, c, 900) : fa(size, c, 900)), mixBlendMode: 'multiply', WebkitMaskImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='s'><feTurbulence type='fractalNoise' baseFrequency='0.08' seed='5'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.4'/></filter><rect width='200' height='200' filter='url(%23s)'/></svg>")`}}>{text}</div>
  );
};
/* camera punch-shake on hits */
export const shake = (t: number, hits: number[], amp = 9) => {
  let x = 0, y = 0, r = 0, s = 1;
  for (const h of hits) {
    const d = t - h;
    if (d >= 0 && d < 0.35) { const k = Math.pow(1 - d / 0.35, 2); x += Math.sin(d * 95) * amp * k; y += Math.cos(d * 81) * amp * k; r += Math.sin(d * 60) * 0.8 * k; s += 0.05 * k; }
  }
  return `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
};
/* inversion flash on beats: wrap a world, invert for ~3 frames at each hit */
export const Inv: React.FC<{t: number; hits: number[]; dur?: number; children: React.ReactNode; zoom?: number; amp?: number}> = ({t, hits, dur = 0.1, children, zoom = 1, amp}) => {
  const on = hits.some((h) => t >= h && t < h + dur);
  return <AbsoluteFill style={{transform: `${shake(t, hits, amp)} scale(${zoom})`, filter: on ? 'invert(1) hue-rotate(180deg)' : 'none'}}>{children}</AbsoluteFill>;
};
export {lin, mix, cl, ease, fa, en, mono, Abs, W, H};

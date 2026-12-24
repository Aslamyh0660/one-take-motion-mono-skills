// kit.tsx · the small toolkit every approved film was built with.
// Everything is a pure function of time t = frame / FPS: no CSS animations, no Math.random (use remotion's random(seed)),
// so every render is identical and any frame can be rendered alone.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, spring, Easing, delayRender, continueRender} from 'remotion';

export const FPS = 30;
export const W = 1920, H = 1080, CX = 960, CY = 540;
export const F = (t: number) => Math.round(t * FPS);

export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const inout = Easing.bezier(0.65, 0, 0.35, 1);
export const cl = (x: number) => Math.max(0, Math.min(1, x));
export const lin = (t: number, a: number, b: number, e: (x: number) => number = ease) => e(cl((t - a) / (b - a)));
export const sp = (t: number, at: number, damping = 12, stiffness = 160) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.7}}));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export const fa = (size: number, color: string, w = 700): React.CSSProperties => ({fontFamily: 'Vazirmatn', fontSize: size, fontWeight: w, color, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.25});
export const en = (size: number, color: string, w = 800): React.CSSProperties => ({fontFamily: 'Inter', fontSize: size, fontWeight: w, color, letterSpacing: '-0.03em', whiteSpace: 'nowrap', direction: 'ltr', lineHeight: 1});
export const mono = (size: number, color: string): React.CSSProperties => ({fontFamily: 'JetBrains Mono', fontSize: size, color, whiteSpace: 'pre', direction: 'ltr', lineHeight: 1.5});
export const Abs: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode; z?: number; style?: React.CSSProperties}> = ({x, y, s = 1, r = 0, o = 1, children, z, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, opacity: o, zIndex: z, ...style}}>{children}</div>
);
export const Logo: React.FC<{slug: string; size: number; c: string}> = ({slug, size, c}) => (
  <div style={{width: size, height: size, background: c, WebkitMaskImage: `url(${staticFile(`logos/${slug}.svg`)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
);
export const Fill: React.FC<{bg: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({bg, children, style}) => <AbsoluteFill style={{background: bg, overflow: 'hidden', ...style}}>{children}</AbsoluteFill>;
export const shadow = '0 30px 80px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.10)';


/* ---- transitions: each one a different kind ---- */
export const Flip: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.35, at + 0.35, inout);
  const first = e < 0.5;
  const ang = first ? e * 2 * 90 : -90 + (e - 0.5) * 2 * 90;
  return <AbsoluteFill style={{background: '#0B0B0F', perspective: 1800}}><AbsoluteFill style={{transform: `rotateY(${ang}deg) scale(${1 - Math.sin(e * Math.PI) * 0.2})`}}>{first ? a : b}</AbsoluteFill></AbsoluteFill>;
};
export const Roll: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.4, at + 0.4, inout);
  return (
    <AbsoluteFill style={{background: '#0B0B0F', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `rotate(${e * 90}deg) scale(${mix(1, 0.5, e)})`, opacity: 1 - lin(e, 0.5, 0.7, (x) => x)}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{transform: `rotate(${(e - 1) * 90}deg) scale(${mix(1.6, 1, e)})`, opacity: lin(e, 0.35, 0.6, (x) => x)}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Whip: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.25, at + 0.25, Easing.bezier(0.7, 0, 0.3, 1));
  const blur = Math.sin(e * Math.PI) * 40;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transform: `translateX(${-e * W}px)`, filter: `blur(${blur}px)`}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${(1 - e) * W}px)`, filter: `blur(${blur}px)`}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};
export const Tiles: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const C = 12, R = 7;
  const tw = W / C, th = H / R;
  const masks = [] as string[];
  return (
    <AbsoluteFill>
      {a}
      {Array.from({length: C * R}, (_, i) => {
        const cx = i % C, cy = Math.floor(i / C);
        const d = Math.hypot(cx - C / 2, cy - R / 2) / 7;
        const e = lin(t, at - 0.45 + d * 0.35, at - 0.1 + d * 0.35, ease);
        if (e <= 0) return null;
        masks.push('');
        return (
          <div key={i} style={{position: 'absolute', left: cx * tw, top: cy * th, width: tw, height: th, overflow: 'hidden', transform: `scale(${e}) rotate(${(1 - e) * 40}deg)`, borderRadius: (1 - e) * 30}}>
            <div style={{position: 'absolute', left: -cx * tw, top: -cy * th, width: W, height: H}}>{b}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
// dive through the model core (portal zoom)
export const Dive: React.FC<{t: number; at: number; px: number; py: number; a: React.ReactNode; b: React.ReactNode; bBg: string}> = ({t, at, px, py, a, b, bBg}) => {
  const e = lin(t, at - 0.5, at, Easing.bezier(0.55, 0, 0.9, 0.4));
  const k = Math.pow(40, e);
  const e2 = lin(t, at - 0.2, at + 0.35, ease);
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transformOrigin: '0 0', transform: `translate(${CX - mix(CX, px, Math.min(1, e * 1.5)) * k}px, ${CY - mix(CY, py, Math.min(1, e * 1.5)) * k}px) scale(${k})`}}>{a}</div>
      {e > 0.6 && <AbsoluteFill style={{background: bBg, opacity: cl((e - 0.6) / 0.3), transform: `scale(${mix(0.3, 1, e2)})`, borderRadius: mix(540, 0, e2), overflow: 'hidden'}}>{b}</AbsoluteFill>}
    </AbsoluteFill>
  );
};
export const Cross: React.FC<{t: number; at: number; d?: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, d = 0.25, a, b}) => {
  const e = lin(t, at - d, at + d, inout);
  return <AbsoluteFill>{a}<AbsoluteFill style={{opacity: e}}>{b}</AbsoluteFill></AbsoluteFill>;
};
// needle → line: meter shrinks into the corner of the chart while the paper rises
export const Morph: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.4, at + 0.2, inout);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#F6F1E6'}}>
      <AbsoluteFill style={{transformOrigin: '330px 560px', transform: `translate(${-30 * e}px, ${320 * e}px) scale(${mix(1, 0.35, e)})`, opacity: 1 - lin(e, 0.6, 1, (x) => x)}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${e * 140}% at 300px 880px)`}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};


/* ---- dot-matrix text: sample any text into points, then fly particles into them (great for numbers) ---- */
export function useDots(text: string, font: string, w: number, h: number, step: number) {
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


/* ---- SFX helper: place a sound on the exact second of an action ---- */
export const S = (at: number, name: string, vol = 0.25) => (
  <Sequence key={name + at} from={F(at)} durationInFrames={F(2.5)} layout="none"><Audio src={staticFile(`sfx/${name}.mp3`)} volume={vol} /></Sequence>
);

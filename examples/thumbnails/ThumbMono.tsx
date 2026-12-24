import React from 'react';
import {AbsoluteFill} from 'remotion';
import {fa, en, Logo} from '../../template/src/kit';
import {Agent} from '../mono-short/src/short3';
import {Stamp, PAPER, INK, G1, G2, G3, ACC} from '../mono-short/src/mono';

const A: React.FC<{x: number; y: number; r?: number; children: React.ReactNode}> = ({x, y, r = 0, children}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg)`}}>{children}</div>
);
export const Thumb: React.FC = () => {
  const t = 1.3;
  return (
    <AbsoluteFill style={{background: PAPER, overflow: 'hidden'}}>
      {/* paper fibre */}
      <AbsoluteFill style={{opacity: 0.2, mixBlendMode: 'multiply', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='p'><feTurbulence type='fractalNoise' baseFrequency='0.012 0.04' numOctaves='4' seed='3'/><feColorMatrix values='0 0 0 0 0.3  0 0 0 0 0.28  0 0 0 0 0.25  0 0 0 0.55 0'/></filter><rect width='600' height='600' filter='url(%23p)'/></svg>")`}} />
      {/* left panel: ink block with halftone fade, the couple */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 560, height: 720, background: INK, overflow: 'hidden'}}>
        <AbsoluteFill style={{backgroundImage: `radial-gradient(${G3} 32%, transparent 36%)`, backgroundSize: '22px 22px', WebkitMaskImage: 'radial-gradient(circle at 50% 55%, #000 30%, transparent 75%)'}} />
        {/* spotlight disc */}
        <div style={{position: 'absolute', left: 280 - 230, top: 400 - 230, width: 460, height: 460, borderRadius: '50%', background: PAPER}} />
        <A x={190} y={430} r={-6}><Agent t={t} size={190} seed={2} hat="veil" mood="love" jit={false} /></A>
        <A x={380} y={430} r={6}><Agent t={t} size={190} seed={5} hat="top" mood="love" jit={false} /></A>
        <A x={285} y={250}><svg width={200} height={110} viewBox="0 0 200 120"><circle cx={75} cy={60} r={42} stroke={INK} strokeWidth={12} fill="none" /><circle cx={125} cy={60} r={42} stroke={ACC} strokeWidth={12} fill="none" /></svg></A>
        <div style={{position: 'absolute', left: 36, top: 34, display: 'flex', alignItems: 'center', gap: 14}}>
          <Logo slug="openai" size={58} c="#fff" />
          <div style={en(40, '#fff', 800)}>OpenAI</div>
        </div>
        <div style={{position: 'absolute', left: 36, bottom: 34, ...en(26, 'rgba(255,255,255,0.7)', 700), letterSpacing: '0.3em'}}>LAB-01 · CLASSIFIED</div>
      </div>
      {/* right: editorial headline */}
      <div style={{position: 'absolute', left: 560, top: 0, width: 720, height: 720}}>
        <div style={{position: 'absolute', left: 44, right: 44, top: 46, display: 'flex', justifyContent: 'space-between', ...en(24, INK, 700), letterSpacing: '0.3em'}}><span>THE AGENT TIMES</span><span>EXTRA</span></div>
        <div style={{position: 'absolute', left: 44, right: 44, top: 84, height: 6, background: INK}} />
        <div style={{position: 'absolute', right: 44, top: 120, ...fa(150, INK, 900), lineHeight: 1.05}}>دو ایجنت</div>
        <div style={{position: 'absolute', right: 44, top: 300, ...fa(132, '#fff', 900), background: ACC, padding: '0 28px', lineHeight: 1.25}}>عروسی کردن!</div>
        <div style={{position: 'absolute', left: 44, right: 44, top: 510, height: 2, background: INK}} />
        <div style={{position: 'absolute', right: 44, top: 535, display: 'flex', alignItems: 'center', gap: 16, direction: 'rtl'}}>
          <div style={fa(52, INK, 900)}>پیام</div>
          <div style={{...en(64, INK, 900), background: G1, padding: '2px 16px'}}>15,000</div>
        </div>
        <div style={{position: 'absolute', left: 70, top: 560}}><Stamp t={2} at={1} text="محرمانه" size={58} r={-10} /></div>
      </div>
      {/* grain */}
      <AbsoluteFill style={{opacity: 0.13, mixBlendMode: 'multiply', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.1' seed='2'/><feColorMatrix values='0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.4 -0.2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")`}} />
    </AbsoluteFill>
  );
};

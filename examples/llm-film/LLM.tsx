import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, spring, Easing, random, Img} from 'remotion';

export const LLM_FPS = 30;
export const LLM_DUR = 68.3;
const FPS = LLM_FPS;
const F = (t: number) => Math.round(t * FPS);
const W = 1920, H = 1080, CX = 960, CY = 540;

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const inout = Easing.bezier(0.65, 0, 0.35, 1);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const lin = (t: number, a: number, b: number, e: (x: number) => number = ease) => e(cl((t - a) / (b - a)));
const sp = (t: number, at: number, damping = 12, stiffness = 160) => (t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness, mass: 0.7}}));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const fa = (size: number, color: string, w = 700): React.CSSProperties => ({fontFamily: 'Vazirmatn', fontSize: size, fontWeight: w, color, direction: 'rtl', whiteSpace: 'nowrap', lineHeight: 1.25});
const en = (size: number, color: string, w = 800): React.CSSProperties => ({fontFamily: 'Inter', fontSize: size, fontWeight: w, color, letterSpacing: '-0.03em', whiteSpace: 'nowrap', direction: 'ltr', lineHeight: 1});
const mono = (size: number, color: string): React.CSSProperties => ({fontFamily: 'JetBrains Mono', fontSize: size, color, whiteSpace: 'pre', direction: 'ltr', lineHeight: 1.5});
const Abs: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode; z?: number; style?: React.CSSProperties}> = ({x, y, s = 1, r = 0, o = 1, children, z, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${r}deg) scale(${s})`, opacity: o, zIndex: z, ...style}}>{children}</div>
);
const Logo: React.FC<{slug: string; size: number; c: string}> = ({slug, size, c}) => (
  <div style={{width: size, height: size, background: c, WebkitMaskImage: `url(${staticFile(`logos/${slug}.svg`)})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center'}} />
);
const Fill: React.FC<{bg: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({bg, children, style}) => <AbsoluteFill style={{background: bg, overflow: 'hidden', ...style}}>{children}</AbsoluteFill>;
const shadow = '0 30px 80px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.10)';

/* ============ W1 · ChatGPT, white · 0 – 6.9 ============ */
const Q1 = 'چرا ساختن مدلی در سطح ChatGPT اینقدر سخت و گرونه؟';
const RECEIPT = ['داده‌های آموزشی', 'تراشه‌های گرافیکی', 'برق دیتاسنتر', 'مهندس‌ها و محقق‌ها'];
const W1: React.FC<{t: number}> = ({t}) => {
  const typed = Math.floor(Q1.length * lin(t, 0.5, 4.6, (x) => x));
  const heavy = sp(t, 5.31, 8, 220); // «سخت»: the composer gets heavy
  const sent = t > 5.67;
  const rec = lin(t, 5.75, 6.55, inout); // receipt prints out
  const dive = lin(t, 6.45, 6.9, Easing.bezier(0.7, 0, 0.84, 0));
  const k = mix(1, 7, dive);
  const fy = mix(CY, 760, dive);
  const sink = Math.sin(heavy * Math.PI) * 26;
  return (
    <Fill bg="#FFFFFF">
      <div style={{position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${CX - CX * k}px, ${CY - fy * k}px) scale(${k})`}}>
        {/* sidebar like chatgpt.com */}
        <div style={{position: 'absolute', left: 0, top: 0, width: 300, height: H, background: '#F9F9F9', borderRight: '1px solid #ECECEC'}}>
          <div style={{position: 'absolute', left: 28, top: 30}}><Logo slug="openai" size={38} c="#0D0D0D" /></div>
          {['New chat', 'Search chats', 'Library', 'Sora', 'GPTs'].map((s, i) => (
            <div key={s} style={{position: 'absolute', left: 28, top: 110 + i * 52, ...en(22, '#0D0D0D', 500), letterSpacing: 0}}>{s}</div>
          ))}
          <div style={{position: 'absolute', left: 28, top: 420, ...en(17, '#8F8F8F', 500), letterSpacing: 0}}>Chats</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 28, top: 460 + i * 46, width: 220 - (i % 3) * 30, height: 14, borderRadius: 7, background: '#E6E6E6'}} />)}
        </div>
        <div style={{position: 'absolute', left: 340, top: 34, ...en(26, '#0D0D0D', 600), letterSpacing: 0}}>ChatGPT <span style={{color: '#8F8F8F'}}>⌄</span></div>
        <Abs x={1110} y={sent ? 300 : 380} o={sent ? 0 : 1}><div style={{...en(40, '#0D0D0D', 600), letterSpacing: '-0.01em'}}>What can I help with?</div></Abs>
        {/* user bubble once sent */}
        {sent && (
          <Abs x={mix(1110, 1290, sp(t, 5.67))} y={mix(560, 170, sp(t, 5.67))}>
            <div style={{background: '#F4F4F4', borderRadius: 28, padding: '18px 28px', ...fa(30, '#0D0D0D', 500)}}>{Q1}</div>
          </Abs>
        )}
        {/* composer */}
        <Abs x={1110} y={(sent ? 900 : 540) + sink}>
          <div style={{width: 1060, height: 132, borderRadius: 34, background: '#FFFFFF', border: '1px solid #E3E3E3', boxShadow: '0 4px 18px rgba(0,0,0,0.06)', position: 'relative'}}>
            <div style={{position: 'absolute', right: 40, top: 22, ...fa(30, sent ? '#8F8F8F' : '#0D0D0D', 500)}}>{sent ? 'Ask anything' : Q1.slice(0, typed)}{!sent && t % 1 < 0.5 && <span style={{color: '#0D0D0D'}}>|</span>}</div>
            <div style={{position: 'absolute', left: 30, bottom: 20, ...en(34, '#5D5D5D', 400)}}>+</div>
            <div style={{position: 'absolute', right: 24, bottom: 16, width: 50, height: 50, borderRadius: 25, background: typed > 0 && !sent ? '#0D0D0D' : '#D7D7D7', transform: `scale(${t > 5.55 && t < 5.75 ? 0.82 : 1})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width={24} height={24} viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </Abs>
        {/* the answer comes out as a bill */}
        {rec > 0 && (
          <div style={{position: 'absolute', left: 1110 - 260, top: 330, width: 520, height: 40 + rec * 470, overflow: 'hidden'}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: 520, height: 510, background: '#FFFDF7', boxShadow: shadow, borderRadius: '6px 6px 0 0', padding: '34px 40px', boxSizing: 'border-box'}}>
              <div style={{...fa(30, '#0D0D0D', 800), textAlign: 'center'}}>صورت‌حساب ساخت مدل</div>
              <div style={{borderTop: '3px dashed #CFCFCF', margin: '18px 0'}} />
              {RECEIPT.map((r, i) => (
                <div key={r} style={{display: 'flex', justifyContent: 'space-between', margin: '16px 0', opacity: lin(t, 5.9 + i * 0.12, 6.05 + i * 0.12)}}>
                  <span style={{...en(28, '#0D0D0D', 800)}}>$$$</span><span style={fa(28, '#333', 600)}>{r}</span>
                </div>
              ))}
              <div style={{borderTop: '3px dashed #CFCFCF', margin: '18px 0'}} />
              <div style={{display: 'flex', justifyContent: 'space-between'}}><span style={en(40, '#E5484D', 900)}>???</span><span style={fa(32, '#0D0D0D', 800)}>جمع کل</span></div>
            </div>
          </div>
        )}
      </div>
    </Fill>
  );
};

/* ============ W2 · indigo · text river into the model · 6.9 – 13.6 ============ */
const SNIPS = ['The mitochondria is the powerhouse of the cell', 'def train(model, data):', 'در یک روز بارانی پاییزی…', 'Article 1. All human beings are born free', 'SELECT * FROM users WHERE', '東京は日本の首都です', 'Once upon a time, there was', 'E = mc²  ·  F = ma', 'Il était une fois…', 'How do I fix this error?', 'import numpy as np', 'Chapter 3: The Industrial Revolution', 'لطفاً این متن رو خلاصه کن', 'Der schnelle braune Fuchs', 'The quick brown fox jumps', '<div class="post">', 'Q: What is the capital of', 'محمد بن زکریای رازی پزشک'];
const CORE = {x: 1420, y: 560};
const W2: React.FC<{t: number}> = ({t}) => {
  const u = t - 6.9;
  const white = 1 - lin(t, 6.9, 7.35);
  const title = 'Large Language Model';
  const typed = Math.floor(title.length * lin(t, 8.8, 9.9, (x) => x));
  const fold = lin(t, 10.1, 10.6, inout); // the long name folds into LLM
  const river = lin(t, 10.8, 11.4);
  const pulse = sp(t, 12.49, 6, 200);
  const coreR = 120 + river * 40 + pulse * 30 + Math.sin(u * 6) * 4;
  return (
    <Fill bg="#2A1B6E">
      {/* faint grid */}
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
      {/* text river: each line flies towards the core and gets swallowed */}
      {SNIPS.concat(SNIPS).map((s, i) => {
        const start = 10.6 + i * 0.09;
        const p = lin(t, start, start + 1.6, (x) => x * x);
        if (t < start) return null;
        const y0 = 120 + random('y' + i) * 840;
        const x = mix(-250, CORE.x, p), y = mix(y0, CORE.y, p * p);
        const s1 = mix(1, 0.15, p);
        return <Abs key={i} x={x} y={y} s={s1} o={(1 - p) * 0.95 + 0.05}><div style={{...(/[a-zA-Z<]/.test(s[0]) ? mono(30, '#CFC4FF') : fa(30, '#CFC4FF', 500)), background: 'rgba(255,255,255,0.08)', padding: '6px 16px', borderRadius: 10}}>{s}</div></Abs>;
      })}
      {/* the model core */}
      <Abs x={CORE.x} y={CORE.y} s={sp(t, 7.2, 14)}>
        <div style={{width: coreR * 2, height: coreR * 2, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%, #FFFFFF 0%, #B9A8FF 25%, #6B4CFF 60%, #2A1B6E 100%)', boxShadow: `0 0 ${80 + pulse * 120}px rgba(160,140,255,${0.6 + pulse * 0.3})`}} />
      </Abs>
      {/* orbiting tokens */}
      {Array.from({length: 14}, (_, i) => {
        const a = u * 1.2 + (i / 14) * Math.PI * 2;
        const rr = coreR + 40 + (i % 3) * 18;
        return <Abs key={i} x={CORE.x + Math.cos(a) * rr} y={CORE.y + Math.sin(a) * rr * 0.55} o={lin(t, 7.4, 8)}><div style={{width: 14, height: 14, borderRadius: 4, background: '#FFD84D'}} /></Abs>;
      })}
      {/* the name */}
      <Abs x={620} y={mix(470, 420, fold)}>
        <div style={{...fa(44, '#B9A8FF', 600), textAlign: 'center', opacity: lin(t, 7.0, 7.5)}}>مدل زبانی بزرگ</div>
      </Abs>
      {title.slice(0, typed).split('').map((ch, i) => {
        const CW = 43, x0 = 620 - (title.length * CW) / 2 + i * CW + CW / 2;
        const capIdx = i === 0 ? 0 : i === 6 ? 1 : i === 15 ? 2 : -1;
        if (capIdx >= 0) {
          const tx = 620 + (capIdx - 1) * 118;
          return <Abs key={i} x={mix(x0, tx, fold)} y={560}><div style={{...mono(mix(72, 196, fold), '#FFFFFF'), fontWeight: 800}}>{ch}</div></Abs>;
        }
        const st = 10.15 + i * 0.025;
        const p = lin(t, st, st + 0.7, (x) => x * x);
        return <Abs key={i} x={mix(x0, CORE.x, p)} y={mix(560, CORE.y, p) - Math.sin(p * Math.PI) * 120} s={mix(1, 0.2, p)} o={1 - p * 0.8}><div style={{...mono(72, '#FFFFFF'), fontWeight: 800}}>{ch}</div></Abs>;
      })}
      <AbsoluteFill style={{background: '#FFFDF7', opacity: white}} />
    </Fill>
  );
};

/* ============ W3 · tangerine · the diet of a model · 13.6 – 19.4 ============ */
const FUN = {x: 960, y: 1010};
const Book: React.FC<{open: number}> = ({open}) => (
  <div style={{position: 'relative', width: 300, height: 220, perspective: 800}}>
    <div style={{position: 'absolute', left: 150, top: 0, width: 150, height: 220, background: '#FFF8E8', borderRadius: '0 8px 8px 0', boxShadow: shadow, padding: 18, boxSizing: 'border-box'}}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{height: 8, margin: '10px 0', background: '#E3D7BD', borderRadius: 4, width: `${90 - (i % 3) * 15}%`}} />)}</div>
    <div style={{position: 'absolute', left: 150, top: 0, width: 150, height: 220, transformOrigin: '0 50%', transform: `rotateY(${-180 * open}deg)`, background: '#C2410C', borderRadius: '0 8px 8px 0', backfaceVisibility: 'hidden'}}><div style={{...fa(26, '#FFF', 800), marginTop: 80, textAlign: 'center'}}>کتاب</div></div>
    <div style={{position: 'absolute', left: 0, top: 0, width: 150, height: 220, background: '#FFF8E8', borderRadius: '8px 0 0 8px', opacity: open > 0.5 ? 1 : 0, padding: 18, boxSizing: 'border-box'}}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{height: 8, margin: '10px 0', background: '#E3D7BD', borderRadius: 4, width: `${85 - (i % 2) * 20}%`}} />)}</div>
  </div>
);
const Paper: React.FC = () => (
  <div style={{width: 250, height: 330, background: '#FFF', boxShadow: shadow, borderRadius: 6, padding: '26px 22px', boxSizing: 'border-box'}}>
    <div style={{...en(17, '#111', 800), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.2}}>Attention Is All You Need</div>
    <div style={{...en(10, '#666', 500), textAlign: 'center', marginTop: 8, letterSpacing: 0}}>Vaswani et al. · 2017</div>
    <div style={{...en(11, '#111', 800), marginTop: 16, letterSpacing: 0}}>Abstract</div>
    {Array.from({length: 11}, (_, i) => <div key={i} style={{height: 5, margin: '8px 0', background: '#D9D9D9', borderRadius: 3, width: `${100 - (i % 4) * 7}%`}} />)}
  </div>
);
const Browser: React.FC = () => (
  <div style={{width: 380, height: 260, background: '#FFF', boxShadow: shadow, borderRadius: 14, overflow: 'hidden'}}>
    <div style={{height: 38, background: '#ECECEC', display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px'}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 12, height: 12, borderRadius: 6, background: c}} />)}<div style={{marginLeft: 12, height: 20, flex: 1, borderRadius: 10, background: '#FFF', ...en(12, '#777', 500), letterSpacing: 0, padding: '3px 12px', boxSizing: 'border-box'}}>wikipedia.org/wiki/Tokyo</div></div>
    <div style={{padding: 18}}><div style={{...en(26, '#111', 700), letterSpacing: 0, fontFamily: 'Georgia, serif'}}>Tokyo</div><div style={{height: 1, background: '#DDD', margin: '8px 0 12px'}} />{Array.from({length: 7}, (_, i) => <div key={i} style={{height: 7, margin: '9px 0', background: '#E1E1E1', borderRadius: 3, width: `${96 - (i % 3) * 12}%`}} />)}</div>
  </div>
);
const CODE = [['def', ' train(model, data):'], ['    for', ' batch in data:'], ['        loss', ' = model(batch)'], ['        loss', '.backward()'], ['    return', ' model']];
const Code: React.FC = () => (
  <div style={{width: 400, height: 250, background: '#1E1E2E', boxShadow: shadow, borderRadius: 14, padding: '22px 24px', boxSizing: 'border-box'}}>
    {CODE.map(([a, b], i) => <div key={i} style={mono(19, '#CDD6F4')}><span style={{color: '#CBA6F7'}}>{a}</span>{b}</div>)}
  </div>
);
const Bubble: React.FC<{me: boolean; w: number}> = ({me, w}) => <div style={{width: w, height: 26, borderRadius: 13, background: me ? '#2563EB' : '#FFFFFF'}} />;
const ITEMS = [{at: 13.79, x: 330, y: 330, r: -8}, {at: 14.43, x: 760, y: 300, r: 6}, {at: 15.23, x: 1200, y: 330, r: -4}, {at: 15.91, x: 1600, y: 340, r: 7}];
const W3: React.FC<{t: number}> = ({t}) => {
  const suck = lin(t, 18.17, 19.1, (x) => x * x * x);
  const toTok = lin(t, 18.0, 18.5);
  return (
    <Fill bg="#FF8A3D">
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#F47A2B 3px, transparent 3px)', backgroundSize: '40px 40px'}} />
      {/* the model's mouth */}
      <Abs x={FUN.x} y={FUN.y + 120 - sp(t, 13.7) * 120}>
        <div style={{width: 520, height: 260, borderRadius: '260px 260px 0 0', background: 'radial-gradient(circle at 50% 100%, #FFFFFF 0%, #B9A8FF 30%, #6B4CFF 70%)', boxShadow: '0 0 80px rgba(107,76,255,0.6)'}} />
      </Abs>
      <Abs x={FUN.x} y={FUN.y - 30} o={sp(t, 13.9)}><div style={{...en(40, '#FFFFFF', 900)}}>LLM</div></Abs>
      {ITEMS.map((it, i) => {
        const s = sp(t, it.at, 10, 180);
        const x = mix(it.x, FUN.x, suck), y = mix(it.y, FUN.y, suck);
        const node = [<Book key="b" open={lin(t, it.at + 0.1, it.at + 0.6, inout)} />, <Paper key="p" />, <Browser key="w" />, <Code key="c" />][i];
        return <Abs key={i} x={x} y={y + (1 - s) * 300} s={s * mix(1, 0.05, suck)} r={it.r + suck * 180}>{node}</Abs>;
      })}
      {/* «میلیون‌ها گفتگو»: one chat, then a swarm */}
      {Array.from({length: 120}, (_, i) => {
        const at = 16.95 + (i === 0 ? 0 : 0.12 + random('c' + i) * 0.7);
        const s = sp(t, at, 11, 200);
        if (s <= 0) return null;
        const x0 = i === 0 ? 960 : 100 + random('cx' + i) * 1720, y0 = i === 0 ? 640 : 520 + random('cy' + i) * 360;
        const x = mix(x0, FUN.x, suck), y = mix(y0, FUN.y, suck);
        const big = i === 0 ? 1.6 : 0.5 + random('cs' + i) * 0.5;
        return <Abs key={i} x={x} y={y} s={s * big * mix(1, 0.1, suck)} r={(random('cr' + i) - 0.5) * 20}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6, alignItems: random('m' + i) > 0.5 ? 'flex-end' : 'flex-start'}}><Bubble me={false} w={90} /><Bubble me w={64} /></div>
        </Abs>;
      })}
      <Abs x={960} y={540} z={5} o={lin(t, 17.09, 17.4) * (1 - toTok)} s={sp(t, 17.09, 10, 160)}>
        <div style={{...fa(86, '#FFFFFF', 900), background: '#2563EB', padding: '6px 44px 14px', borderRadius: 30, boxShadow: shadow}}>میلیون‌ها گفتگو</div>
      </Abs>
    </Fill>
  );
};

/* ============ W4 · mint · next-word prediction · 19.4 – 28.6 ============ */
const SENT = ['آسمانِ', 'امروز', 'خیلی'];
const CAND = [{w: 'آبیه', p: 62}, {w: 'ابریه', p: 21}, {w: 'قشنگه', p: 11}, {w: 'سبزه', p: 1}];
const W4: React.FC<{t: number}> = ({t}) => {
  const spin = lin(t, 21.3, 22.75, Easing.bezier(0.2, 0.6, 0.2, 1));
  const reelPos = spin * (CAND.length * 3); // spins three loops, stops on CAND[0]
  const landed = t > 22.75;
  const arcs = lin(t, 23.8, 25.4);
  const answer = lin(t, 26.6, 28.2, (x) => x);
  const words = [...SENT, landed ? CAND[0].w : ''];
  const WX = [1460, 1180, 930, 640];
  return (
    <Fill bg="#C9F4DD">
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(0,80,40,0.06) 2px, transparent 2px)', backgroundSize: '100% 80px'}} />
      <Abs x={960} y={150} o={lin(t, 19.5, 19.9)}><div style={{...fa(40, '#0F5132', 700)}}>کلمه‌ی بعدی چیه؟</div></Abs>
      {/* attention arcs between words */}
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        {[[0, 3], [1, 3], [2, 3], [0, 2], [1, 2]].map(([a, b], i) => {
          const x1 = WX[a], x2 = WX[b], h = 90 + Math.abs(x1 - x2) * 0.25;
          const d = `M${x1} 440 C ${x1} ${440 - h}, ${x2} ${440 - h}, ${x2} 440`;
          const k = cl(arcs * 2 - i * 0.2);
          return <path key={i} d={d} fill="none" stroke="#10B981" strokeWidth={4 + (b === 3 ? 4 : 0) * (3 - a) / 3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} strokeLinecap="round" opacity={0.85} />;
        })}
      </svg>
      {words.map((w, i) => (
        <Abs key={i} x={WX[i]} y={500} s={i < 3 ? sp(t, 19.5 + i * 0.15) : 1}>
          <div style={{...fa(80, '#0F2E1F', 800), padding: '6px 26px', borderRadius: 22, background: i === 3 && landed ? '#10B981' : 'rgba(255,255,255,0.7)', color: i === 3 && landed ? '#FFF' : '#0F2E1F', boxShadow: shadow, transform: i === 3 && landed ? `scale(${1 + 0.15 * Math.sin(sp(t, 22.75, 6) * Math.PI)})` : undefined}}>{w || '\u00A0\u00A0\u00A0\u00A0'}</div>
        </Abs>
      ))}
      {/* the slot reel */}
      {!landed && t > 20.6 && (
        <Abs x={WX[3]} y={500} s={sp(t, 20.6)}>
          <div style={{width: 300, height: 130, borderRadius: 26, background: '#0F2E1F', overflow: 'hidden', position: 'relative', boxShadow: shadow}}>
            {Array.from({length: CAND.length * 4}, (_, i) => {
              const y = (i - reelPos) * 130;
              return <div key={i} style={{position: 'absolute', left: 0, right: 0, top: y, height: 130, display: 'flex', alignItems: 'center', justifyContent: 'center', ...fa(64, '#C9F4DD', 800), lineHeight: '130px', filter: `blur(${spin < 0.85 ? 3 : 0}px)`}}>{CAND[i % CAND.length].w}</div>;
            })}
          </div>
        </Abs>
      )}
      {/* probabilities */}
      {CAND.map((c, i) => {
        const s = sp(t, 21.4 + i * 0.12);
        const win = landed && i === 0;
        return (
          <Abs key={c.w} x={640} y={680 + i * 78} s={s} o={landed && i > 0 ? 0.45 : 1}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, width: 520, direction: 'rtl'}}>
              <div style={{...fa(34, '#0F2E1F', 700), width: 110}}>{c.w}</div>
              <div style={{flex: 1, height: 28, borderRadius: 14, background: 'rgba(15,46,31,0.12)', overflow: 'hidden'}}><div style={{width: `${c.p * lin(t, 21.6, 22.6)}%`, height: '100%', borderRadius: 14, background: win ? '#10B981' : '#0F2E1F', marginRight: 0, marginLeft: 'auto'}} /></div>
              <div style={{...en(30, '#0F2E1F', 800), width: 70}}>{Math.round(c.p * lin(t, 21.6, 22.6))}%</div>
            </div>
          </Abs>
        );
      })}
      {/* «و در نهایت جواب بده» */}
      {t > 26.4 && (
        <Abs x={1320} y={800} s={sp(t, 26.4)}>
          <div style={{width: 760, background: '#FFFFFF', borderRadius: 30, padding: '24px 34px', boxSizing: 'border-box', boxShadow: shadow, display: 'flex', gap: 20, alignItems: 'flex-start', direction: 'rtl'}}>
            <div style={{width: 52, height: 52, borderRadius: 26, background: '#0D0D0D', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}><Logo slug="openai" size={32} c="#FFF" /></div>
            <div style={{...fa(32, '#0D0D0D', 500), whiteSpace: 'normal'}}>{'آسمان امروز آبیه و احتمال بارون خیلی کمه.'.slice(0, Math.floor(41 * answer))}<span style={{display: 'inline-block', width: 14, height: 14, borderRadius: 7, background: '#0D0D0D', marginRight: 6, opacity: answer < 1 ? 1 : 0}} /></div>
          </div>
        </Abs>
      )}
    </Fill>
  );
};

/* ============ W5 · slate + gold · the Scaling Law · 28.6 – 35.0 ============ */
const W5: React.FC<{t: number}> = ({t}) => {
  const stamp = lin(t, 29.0, 29.25, Easing.bezier(0.7, 0, 1, 0.5));
  const hit = t > 29.25;
  const shake = hit ? Math.sin((t - 29.25) * 70) * 14 * Math.exp(-(t - 29.25) * 7) : 0;
  const letters = 'SCALING LAW'.split('');
  return (
    <Fill bg="#1C2233">
      <div style={{position: 'absolute', inset: 0, transform: `translate(${shake}px, ${shake * 0.6}px)`}}>
        {/* the seal */}
        <Abs x={960} y={mix(-300, 330, stamp)} s={hit ? mix(1, 0.62, lin(t, 30.6, 31.3)) : 1} o={1 - lin(t, 31.2, 31.6)}>
          <div style={{width: 300, height: 300, borderRadius: '50%', border: '14px solid #F2C14E', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: hit ? '0 0 0 30px rgba(242,193,78,0.12)' : undefined}}>
            <div style={{...fa(72, '#F2C14E', 900)}}>قانون</div>
          </div>
        </Abs>
        {hit && Array.from({length: 16}, (_, i) => {
          const a = (i / 16) * Math.PI * 2, d = lin(t, 29.25, 29.8) * 260;
          return <Abs key={i} x={960 + Math.cos(a) * (170 + d)} y={330 + Math.sin(a) * (170 + d)} o={1 - lin(t, 29.4, 29.9)}><div style={{width: 10, height: 34, borderRadius: 5, background: '#F2C14E', transform: `rotate(${(a * 180) / Math.PI + 90}deg)`}} /></Abs>;
        })}
        <Abs x={960} y={560} o={lin(t, 29.39, 29.8) * (1 - lin(t, 31.2, 31.5))}><div style={fa(54, '#E8E2D0', 600)}>یک قانون مهم</div></Abs>
        {/* the title scales itself: every letter one step larger */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 470, height: 260, display: 'flex', justifyContent: 'center', alignItems: 'flex-end'}}>
          {letters.map((ch, i) => {
            const at = 32.4 + i * 0.07;
            const s = sp(t, at, 10, 200);
            const size = 70 + i * 13;
            return <span key={i} style={{...en(size, '#F2C14E', 900), display: 'inline-block', transform: `translateY(${(1 - s) * 120}px) scale(${s})`, transformOrigin: '50% 100%', marginRight: ch === ' ' ? 30 : 4}}>{ch === ' ' ? '' : ch}</span>;
          })}
        </div>
        {/* step bars under the letters (the "scale") */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, display: 'flex', justifyContent: 'center', gap: 10, alignItems: 'flex-end', height: 80}}>
          {letters.map((_, i) => <div key={i} style={{width: 48 + i * 5, height: (12 + i * 6) * lin(t, 32.5 + i * 0.07, 32.9 + i * 0.07), background: 'rgba(242,193,78,0.35)', borderRadius: 6}} />)}
        </div>
        <Abs x={960} y={920} o={lin(t, 33.77, 34.1)} s={sp(t, 33.77)}><div style={fa(70, '#FFFFFF', 800)}>قانون مقیاس</div></Abs>
      </div>
    </Fill>
  );
};

/* ============ W6 · sky · the three faders · 35.0 – 44.6 ============ */
const FAD = [{l: 'اندازه‌ی مدل', at: 37.33, x: 1500, c: '#7C3AED'}, {l: 'داده', at: 38.39, x: 1160, c: '#F97316'}, {l: 'قدرت محاسبه', at: 39.65, x: 820, c: '#0EA5E9'}];
const Neuron: React.FC<{n: number; c: string}> = ({n, c}) => {
  const cols = 3 + Math.round(n * 3), rows = 2 + Math.round(n * 4);
  return (
    <svg width={260} height={260} viewBox="0 0 260 260">
      {Array.from({length: cols - 1}, (_, a) => Array.from({length: rows}, (_, i) => Array.from({length: rows}, (_, j) => <line key={`${a}${i}${j}`} x1={20 + (a * 220) / (cols - 1)} y1={20 + (i * 220) / Math.max(1, rows - 1)} x2={20 + ((a + 1) * 220) / (cols - 1)} y2={20 + (j * 220) / Math.max(1, rows - 1)} stroke={c} strokeOpacity={0.25} strokeWidth={1.4} />)))}
      {Array.from({length: cols}, (_, a) => Array.from({length: rows}, (_, i) => <circle key={`n${a}${i}`} cx={20 + (a * 220) / (cols - 1)} cy={20 + (i * 220) / Math.max(1, rows - 1)} r={7} fill={c} />))}
    </svg>
  );
};
const W6: React.FC<{t: number}> = ({t}) => {
  const meter = lin(t, 42.95, 44.0, Easing.bezier(0.3, 1.5, 0.5, 1));
  return (
    <Fill bg="#9ED8FF">
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#8BCBF5 3px, transparent 3px)', backgroundSize: '40px 40px'}} />
      <Abs x={330} y={250} o={lin(t, 35.2, 35.6)}><div style={fa(48, '#0B2A4A', 800)}>هرچه بیشتر ← بهتر</div></Abs>
      {/* console */}
      <Abs x={1160} y={700} s={sp(t, 35.1)}><div style={{width: 1080, height: 620, borderRadius: 44, background: '#F4F8FC', boxShadow: shadow}} /></Abs>
      {FAD.map((f, i) => {
        const v = lin(t, f.at - 0.25, f.at + 0.45, Easing.bezier(0.3, 1.4, 0.5, 1));
        const ky = mix(820, 470, v);
        return (
          <React.Fragment key={i}>
            <Abs x={f.x} y={645}><div style={{width: 18, height: 380, borderRadius: 9, background: '#D5E1EC'}} /></Abs>
            <Abs x={f.x} y={645 + (380 * (1 - v)) / 2} ><div style={{width: 18, height: 380 * v, borderRadius: 9, background: f.c}} /></Abs>
            <Abs x={f.x} y={ky}><div style={{width: 120, height: 54, borderRadius: 16, background: '#FFFFFF', border: `5px solid ${f.c}`, boxShadow: '0 10px 20px rgba(0,0,0,0.15)'}} /></Abs>
            <Abs x={f.x} y={900}><div style={fa(34, '#0B2A4A', 800)}>{f.l}</div></Abs>
            {/* what each fader builds */}
            <Abs x={f.x} y={250 - v * 10} s={0.45 + v * 0.45} o={lin(t, f.at - 0.2, f.at + 0.1)}>
              {i === 0 && <Neuron n={v} c={f.c} />}
              {i === 1 && <div style={{position: 'relative', width: 220, height: 220}}>{Array.from({length: 3 + Math.round(v * 9)}, (_, k) => <div key={k} style={{position: 'absolute', left: 30 + (k % 3) * 8, bottom: k * 16, width: 160, height: 26, borderRadius: 4, background: k % 2 ? '#FFFFFF' : '#FFE7D3', border: '2px solid #F97316', transform: `rotate(${(random('d' + k) - 0.5) * 8}deg)`}} />)}</div>}
              {i === 2 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 48px)', gap: 8}}>{Array.from({length: 4 + Math.round(v * 12)}, (_, k) => <div key={k} style={{width: 48, height: 32, borderRadius: 6, background: '#0B2A4A', border: '3px solid #0EA5E9', boxShadow: '0 0 10px rgba(14,165,233,0.6)'}} />)}</div>}
            </Abs>
          </React.Fragment>
        );
      })}
      {/* performance meter */}
      <Abs x={330} y={560} s={sp(t, 42.7)}>
        <div style={{width: 420, height: 420, borderRadius: 40, background: '#FFFFFF', boxShadow: shadow, position: 'relative'}}>
          <svg width={420} height={300} viewBox="0 0 420 300" style={{position: 'absolute', top: 40}}>
            <path d="M60 240 A150 150 0 0 1 360 240" fill="none" stroke="#E2E8F0" strokeWidth={34} strokeLinecap="round" />
            <path d="M60 240 A150 150 0 0 1 360 240" fill="none" stroke="#22C55E" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - meter * 0.92} />
            <line x1={210} y1={240} x2={210 + Math.cos(Math.PI - meter * Math.PI * 0.92) * 120} y2={240 - Math.sin(Math.PI - meter * Math.PI * 0.92) * 120} stroke="#0B2A4A" strokeWidth={10} strokeLinecap="round" />
            <circle cx={210} cy={240} r={16} fill="#0B2A4A" />
          </svg>
          <div style={{position: 'absolute', bottom: 34, width: '100%', textAlign: 'center', ...fa(46, '#16A34A', 900)}}>عملکرد ↑</div>
        </div>
      </Abs>
    </Fill>
  );
};

/* ============ W7 · paper · predictable, not luck · 44.6 – 48.9 ============ */
const LINE = (x: number) => 820 - (x - 300) * 0.42; // performance rises on a straight line (log scale)
const W7: React.FC<{t: number}> = ({t}) => {
  const draw = lin(t, 44.65, 45.4);
  const dice = lin(t, 45.3, 45.9, Easing.bezier(0.3, 0, 0.7, 1));
  const crush = sp(t, 46.25, 9, 220);
  const ext = lin(t, 47.5, 48.4);
  return (
    <Fill bg="#F6F1E6">
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)', backgroundSize: '96px 96px'}} />
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <line x1={300} y1={880} x2={1700} y2={880} stroke="#1A1A1A" strokeWidth={5} />
        <line x1={300} y1={880} x2={300} y2={180} stroke="#1A1A1A" strokeWidth={5} />
        <line x1={300} y1={LINE(300)} x2={mix(300, 1200, draw)} y2={LINE(mix(300, 1200, draw))} stroke="#1A1A1A" strokeWidth={6} />
        <line x1={1200} y1={LINE(1200)} x2={mix(1200, 1680, ext)} y2={LINE(mix(1200, 1680, ext))} stroke="#2563EB" strokeWidth={6} strokeDasharray="18 14" />
      </svg>
      <Abs x={1000} y={940}><div style={fa(34, '#1A1A1A', 700)}>محاسبه، داده و اندازه‌ی مدل →</div></Abs>
      <Abs x={210} y={520} r={-90}><div style={fa(34, '#1A1A1A', 700)}>عملکرد →</div></Abs>
      {/* dots fall exactly onto the line */}
      {[420, 560, 700, 840, 980, 1120].map((x, i) => {
        const at = 44.75 + i * 0.16;
        const p = lin(t, at, at + 0.35, (u) => u * u);
        const y = mix(-40, LINE(x), p);
        return <Abs key={x} x={x} y={y} s={t > at + 0.35 ? 1 + 0.4 * Math.exp(-(t - at - 0.35) * 10) : 1}><div style={{width: 34, height: 34, borderRadius: 17, background: '#E5484D', border: '4px solid #FFF', boxShadow: '0 6px 12px rgba(0,0,0,0.2)'}} /></Abs>;
      })}
      {/* «تصادفی نیست»: the dice gets crushed by a ruler */}
      <Abs x={mix(1900, 1450, dice)} y={mix(200, 380, dice) + crush * 40} r={mix(0, 340, dice)} s={1} style={{transform: `translate(-50%,-50%) rotate(${mix(0, 340, dice)}deg) scaleY(${1 - crush * 0.75})`}}>
        <div style={{width: 120, height: 120, borderRadius: 22, background: '#FFFFFF', boxShadow: shadow, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', padding: 18, boxSizing: 'border-box', gap: 6}}>{[1, 0, 1, 0, 1, 0, 1, 0, 1].map((d, i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: d ? '#1A1A1A' : 'transparent', margin: 'auto'}} />)}</div>
      </Abs>
      <Abs x={1450} y={mix(-120, 280, crush)}><div style={{width: 520, height: 70, background: '#FACC15', borderRadius: 10, boxShadow: shadow, display: 'flex', alignItems: 'flex-end', gap: 22, padding: '0 20px', boxSizing: 'border-box'}}>{Array.from({length: 18}, (_, i) => <div key={i} style={{width: 3, height: i % 3 ? 18 : 34, background: '#1A1A1A'}} />)}</div></Abs>
      <Abs x={1450} y={560} o={lin(t, 46.25, 46.5)} s={sp(t, 46.25)}><div style={fa(56, '#1A1A1A', 900)}>تصادفی نیست</div></Abs>
      <Abs x={1480} y={LINE(1600) - 80} o={ext}><div style={{...fa(40, '#2563EB', 800), background: '#FFFFFF', padding: '6px 18px', borderRadius: 14}}>قابل پیش‌بینی</div></Abs>
      {/* crosshair on the prediction */}
      <Abs x={mix(1200, 1680, ext)} y={LINE(mix(1200, 1680, ext))} o={ext}><div style={{width: 60, height: 60, borderRadius: 30, border: '5px solid #2563EB'}} /></Abs>
    </Fill>
  );
};

/* ============ W8 · money green · the staircase of spending · 48.9 – 56.1 ============ */
const STEPS = [{x: 380, h: 120}, {x: 720, h: 230}, {x: 1060, h: 380}, {x: 1400, h: 580}];
const LABS = [{slug: 'openai', c: '#0D0D0D'}, {slug: 'google', c: '#4285F4'}, {slug: 'anthropic', c: '#D97757'}, {slug: 'meta', c: '#0866FF'}];
const Cash: React.FC<{w: number; h: number}> = ({w, h}) => (
  <div style={{width: w, height: h, position: 'relative'}}>
    {Array.from({length: Math.max(1, Math.floor(h / 22))}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: (i % 2) * 6, bottom: i * 22, width: w - 6, height: 20, borderRadius: 4, background: i % 2 ? '#8BD3A4' : '#A7E3BB', border: '2px solid #2E8B57'}}><div style={{position: 'absolute', left: '42%', top: 2, width: 26, height: 12, borderRadius: 6, background: '#2E8B57', opacity: 0.6}} /></div>
    ))}
  </div>
);
const W8: React.FC<{t: number}> = ({t}) => {
  const rain = lin(t, 54.3, 56.1, (x) => x);
  return (
    <Fill bg="#1F8A55">
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#1B7B4B 3px, transparent 3px)', backgroundSize: '40px 40px'}} />
      <Abs x={960} y={110} o={lin(t, 49.2, 49.6)}><div style={fa(50, '#FFFFFF', 800)}>مدل بهتر = پول خیلی بیشتر</div></Abs>
      {/* logos of big labs */}
      {LABS.map((l, i) => {
        const s = sp(t, 49.57 + i * 0.12);
        // they climb: one step per beat of «هر بار پول خیلی بیشتری»
        const beats = [53.07, 53.45, 53.83, 54.33];
        let step = 0; beats.forEach((b) => { if (t > b) step++; });
        const st = Math.min(3, step);
        const prev = Math.max(0, st - 1);
        const bt = st > 0 ? beats[st - 1] : 0;
        const hop = st > 0 ? lin(t, bt, bt + 0.3, inout) : 1;
        const sx = mix(st > 0 ? STEPS[prev].x : 140, STEPS[st].x, st > 0 ? hop : 0) + (i - 1.5) * 84;
        const top = (k: number) => 960 - STEPS[k].h;
        const baseY = st > 0 ? mix(top(prev), top(st), hop) - Math.sin(hop * Math.PI) * 90 : top(0);
        return <Abs key={l.slug} x={sx} y={baseY - 46 - (1 - s) * 200} s={s}><div style={{width: 76, height: 76, borderRadius: 20, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 24px rgba(0,0,0,0.25)'}}><Logo slug={l.slug} size={48} c={l.c} /></div></Abs>;
      })}
      {STEPS.map((s, i) => {
        const g = sp(t, 50.3 + i * 0.35, 13, 130);
        return <Abs key={i} x={s.x} y={960 - (s.h * g) / 2}><div style={{transform: `scaleY(${g})`, transformOrigin: '50% 100%'}}><Cash w={330} h={s.h} /></div></Abs>;
      })}
      {/* bills rain on «پول خیلی بیشتری خرج کنن» */}
      {Array.from({length: 40}, (_, i) => {
        const st = 54.3 + random('r' + i) * 1.3;
        if (t < st) return null;
        const p = (t - st) * 900;
        return <Abs key={i} x={80 + random('rx' + i) * 1760} y={-60 + p} r={(t - st) * 300 * (random('rr' + i) - 0.5)} o={1 - rain * 0.3}><div style={{width: 110, height: 50, borderRadius: 6, background: '#A7E3BB', border: '3px solid #2E8B57'}} /></Abs>;
      })}
    </Fill>
  );
};

/* ============ W9 · violet · Epoch AI and ×5 a year · 56.1 – 68.3 ============ */
const W9: React.FC<{t: number}> = ({t}) => {
  const card = sp(t, 56.4, 13, 140);
  const cardOut = lin(t, 63.6, 64.2, inout);
  const yf = Math.max(0, (t - 64.37) / 0.55); // one year every 0.55 s: 2020 → 2024
  const yrIdx = Math.min(4, Math.floor(yf));
  const n = Math.pow(5, yrIdx);
  const colsOf = (k: number) => Math.ceil(Math.sqrt(Math.pow(5, k)));
  const fr = cl((yf - yrIdx) / 0.35);
  const zk = (k: number) => Math.min(2.2, 760 / (colsOf(k) * 124));
  const zoom = yrIdx === 0 ? mix(zk(0), zk(0), 1) : mix(zk(yrIdx - 1), zk(yrIdx), ease(fr));
  const x5 = sp(t, 66.77, 9, 200);
  const cols = colsOf(yrIdx);
  return (
    <Fill bg="#6D3BFF">
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#6332F0 3px, transparent 3px)', backgroundSize: '40px 40px'}} />
      {/* Epoch AI source card */}
      <Abs x={960} y={mix(470, -500, cardOut)} s={card}>
        <div style={{width: 1040, background: '#FFFFFF', borderRadius: 34, boxShadow: shadow, padding: '46px 60px', boxSizing: 'border-box'}}>
          <Img src={staticFile('logos/epoch.svg')} style={{height: 58}} />
          <div style={{...fa(46, '#1A1033', 800), marginTop: 30}}>طبق برآوردهای Epoch AI</div>
          <div style={{display: 'flex', gap: 24, marginTop: 30, alignItems: 'center', direction: 'rtl', opacity: lin(t, 59.0, 59.4)}}>
            <div style={{...fa(40, '#6D3BFF', 800)}}>قدرت محاسبه‌ی آموزش</div>
            <div style={{display: 'flex', gap: 10}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 60, height: 40, borderRadius: 8, background: '#1A1033', border: '4px solid #6D3BFF', transform: `scale(${sp(t, 59.3 + i * 0.1)})`}} />)}</div>
          </div>
          <div style={{...fa(40, '#1A1033', 700), marginTop: 22, opacity: lin(t, 61.8, 62.2)}}>برای مدل‌های مرزی</div>
        </div>
      </Abs>
      {/* exponential blocks: ×5 every year */}
      {t > 64.0 && (
        <div style={{position: 'absolute', left: CX - 120, top: 620, transform: `translate(-50%,-50%) scale(${zoom * 1.0})`, transformOrigin: '50% 50%'}}>
          <div style={{display: 'grid', gridTemplateColumns: `repeat(${cols}, 110px)`, gap: 14, width: cols * 124}}>
            {Array.from({length: n}, (_, i) => {
              const born = i < Math.pow(5, Math.max(0, yrIdx - 1)) ? 1 : sp(t, 64.37 + yrIdx * 0.55 + (i % 40) * 0.005, 12, 220);
              return <div key={i} style={{width: 110, height: 110, borderRadius: 22, background: i === 0 ? '#FFD84D' : '#FFFFFF', boxShadow: '0 10px 20px rgba(0,0,0,0.2)', border: '10px solid ' + (i === 0 ? '#E0B22E' : '#E4DBFF'), boxSizing: 'border-box', transform: `scale(${born})`}} />;
            })}
          </div>
        </div>
      )}
      {/* year odometer */}
      {t > 64.1 && (
        <Abs x={960} y={150} s={sp(t, 64.1)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30, background: '#1A1033', borderRadius: 30, padding: '14px 40px'}}>
            <div style={{height: 110, overflow: 'hidden', position: 'relative', width: 270}}>
              <div style={{position: 'absolute', top: 0, transform: `translateY(${-mix(Math.max(0, yrIdx - 1), yrIdx, yrIdx === 0 ? 1 : ease(fr)) * 110}px)`}}>
                {[2020, 2021, 2022, 2023, 2024].map((y) => <div key={y} style={{height: 110, ...en(96, '#FFD84D', 900), lineHeight: '110px'}}>{y}</div>)}
              </div>
            </div>
          </div>
        </Abs>
      )}
      {/* ×5 stamp */}
      {t > 66.7 && (
        <Abs x={1560} y={620} s={x5} r={-8}>
          <div style={{background: '#FFD84D', borderRadius: 40, padding: '10px 50px', boxShadow: '0 20px 50px rgba(0,0,0,0.3)', textAlign: 'center'}}>
            <div style={en(220, '#1A1033', 900)}>×5</div>
            <div style={{...fa(44, '#1A1033', 800), marginTop: -10}}>هر سال</div>
          </div>
        </Abs>
      )}
    </Fill>
  );
};

/* ============ transitions (eight, each a different kind) ============ */
const Flip: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.35, at + 0.35, inout);
  const first = e < 0.5;
  const ang = first ? e * 2 * 90 : -90 + (e - 0.5) * 2 * 90;
  return <AbsoluteFill style={{background: '#0B0B0F', perspective: 1800}}><AbsoluteFill style={{transform: `rotateY(${ang}deg) scale(${1 - Math.sin(e * Math.PI) * 0.2})`}}>{first ? a : b}</AbsoluteFill></AbsoluteFill>;
};
const Roll: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.4, at + 0.4, inout);
  return (
    <AbsoluteFill style={{background: '#0B0B0F', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `rotate(${e * 90}deg) scale(${mix(1, 0.5, e)})`, opacity: 1 - lin(e, 0.5, 0.7, (x) => x)}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{transform: `rotate(${(e - 1) * 90}deg) scale(${mix(1.6, 1, e)})`, opacity: lin(e, 0.35, 0.6, (x) => x)}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};
const Whip: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.25, at + 0.25, Easing.bezier(0.7, 0, 0.3, 1));
  const blur = Math.sin(e * Math.PI) * 40;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transform: `translateX(${-e * W}px)`, filter: `blur(${blur}px)`}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${(1 - e) * W}px)`, filter: `blur(${blur}px)`}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};
const Tiles: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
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
const Dive: React.FC<{t: number; at: number; px: number; py: number; a: React.ReactNode; b: React.ReactNode; bBg: string}> = ({t, at, px, py, a, b, bBg}) => {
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
const Cross: React.FC<{t: number; at: number; d?: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, d = 0.25, a, b}) => {
  const e = lin(t, at - d, at + d, inout);
  return <AbsoluteFill>{a}<AbsoluteFill style={{opacity: e}}>{b}</AbsoluteFill></AbsoluteFill>;
};
// needle → line: meter shrinks into the corner of the chart while the paper rises
const Morph: React.FC<{t: number; at: number; a: React.ReactNode; b: React.ReactNode}> = ({t, at, a, b}) => {
  const e = lin(t, at - 0.4, at + 0.2, inout);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#F6F1E6'}}>
      <AbsoluteFill style={{transformOrigin: '330px 560px', transform: `translate(${-30 * e}px, ${320 * e}px) scale(${mix(1, 0.35, e)})`, opacity: 1 - lin(e, 0.6, 1, (x) => x)}}>{a}</AbsoluteFill>
      <AbsoluteFill style={{clipPath: `circle(${e * 140}% at 300px 880px)`}}>{b}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const LLMFilm: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  let v: React.ReactNode;
  if (t < 6.9) v = <W1 t={t} />;
  else if (t < 13.25) v = <W2 t={t} />;
  else if (t < 13.95) v = <Dive t={t} at={13.75} px={CORE.x} py={CORE.y} a={<W2 t={t} />} b={<W3 t={t} />} bBg="#FF8A3D" />;
  else if (t < 19.2) v = <W3 t={t} />;
  else if (t < 19.65) v = <Cross t={t} at={19.42} d={0.2} a={<W3 t={t} />} b={<W4 t={t} />} />;
  else if (t < 28.25) v = <W4 t={t} />;
  else if (t < 28.95) v = <Flip t={t} at={28.6} a={<W4 t={t} />} b={<W5 t={t} />} />;
  else if (t < 34.6) v = <W5 t={t} />;
  else if (t < 35.4) v = <Roll t={t} at={35.0} a={<W5 t={t} />} b={<W6 t={t} />} />;
  else if (t < 44.2) v = <W6 t={t} />;
  else if (t < 44.8) v = <Morph t={t} at={44.6} a={<W6 t={t} />} b={<W7 t={t} />} />;
  else if (t < 48.65) v = <W7 t={t} />;
  else if (t < 49.15) v = <Whip t={t} at={48.9} a={<W7 t={t} />} b={<W8 t={t} />} />;
  else if (t < 55.6) v = <W8 t={t} />;
  else if (t < 56.6) v = <Tiles t={t} at={56.1} a={<W8 t={t} />} b={<W9 t={t} />} />;
  else v = <W9 t={t} />;

  const S = (at: number, n: string, vol = 0.3) => <Sequence from={F(at)} durationInFrames={F(2.5)} layout="none"><Audio src={staticFile(`sfx/${n}.mp3`)} volume={vol} /></Sequence>;
  return (
    <AbsoluteFill style={{background: '#FFF'}}>
      {v}
      <AbsoluteFill style={{opacity: 0.045, backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' seed='${f % 7}'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>")`, mixBlendMode: 'overlay'}} />
      <Audio src={staticFile('llm_voice.wav')} />
      <Audio src={staticFile('llm_bed.wav')} volume={0.9} />
      {S(0.5, 'typing', 0.18)}{S(5.6, 'click-soft', 0.3)}{S(5.8, 'tick', 0.2)}{S(6.45, 'whoosh-soft', 0.2)}
      {S(8.8, 'typing-alt', 0.15)}{S(10.1, 'swish', 0.2)}{S(12.45, 'sparkle', 0.2)}{S(13.3, 'whoosh', 0.22)}
      {[13.79, 14.43, 15.23, 15.91].map((a) => <React.Fragment key={a}>{S(a, 'pop', 0.25)}</React.Fragment>)}
      {S(17.09, 'pop-high', 0.22)}{S(18.17, 'riser-short', 0.2)}{S(19.3, 'swish-alt', 0.18)}
      {S(21.3, 'tick', 0.15)}{S(21.7, 'tick-alt', 0.15)}{S(22.1, 'tick', 0.15)}{S(22.75, 'ding', 0.25)}{S(23.8, 'sparkle-alt', 0.18)}{S(26.6, 'typing', 0.15)}
      {S(28.35, 'swoosh', 0.22)}{S(29.25, 'impact', 0.32)}{S(32.4, 'rise', 0.2)}{S(33.77, 'pop', 0.22)}
      {S(34.7, 'whoosh-soft-alt', 0.2)}{[37.1, 38.15, 39.4].map((a) => <React.Fragment key={a}>{S(a, 'click-soft-alt', 0.28)}</React.Fragment>)}{S(42.95, 'chime', 0.22)}
      {S(44.3, 'swish', 0.18)}{[44.75, 45.07, 45.39].map((a) => <React.Fragment key={a}>{S(a + 0.35, 'pop-high-alt', 0.15)}</React.Fragment>)}{S(46.25, 'impact-alt', 0.28)}
      {S(48.7, 'whoosh', 0.25)}{[53.07, 53.45, 53.83, 54.33].map((a) => <React.Fragment key={a}>{S(a, 'coin', 0.2)}</React.Fragment>)}
      {S(55.7, 'transition-hit', 0.22)}{S(56.4, 'pop', 0.22)}{S(64.37, 'riser-short-alt', 0.2)}{S(66.77, 'impact', 0.3)}
    </AbsoluteFill>
  );
};

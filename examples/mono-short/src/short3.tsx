// short3.tsx · v3 "monochrome editorial": paper white, ink black, greys, ONE accent (signal orange).
import React from 'react';
import {AbsoluteFill, Img, staticFile, Easing} from 'remotion';
import {lin, sp, mix, cl, ease, inout, fa, en, mono, Abs, Logo, useDots} from './kit';
import {Paper, Halftone, Tag, Stamp, Inv, shake, PAPER, INK, G1, G2, G3, ACC, R} from './mono';
import {WDef} from './types';
import {T} from './times';

export const DUR = 38;

/* paper cut-out agent: white card body, ink screen face, outline. a little stop-motion jitter */
export const Agent: React.FC<{t: number; size?: number; seed?: number; mood?: 'work' | 'love' | 'alert' | 'sleep'; hat?: 'none' | 'veil' | 'top'; dark?: boolean; jit?: boolean}> = ({t, size = 200, seed = 0, mood = 'work', hat = 'none', dark, jit = true}) => {
  const s = size;
  const f = Math.floor(t * 12); // stop-motion on twos
  const jr = jit ? (R('aj' + seed + f) - 0.5) * 1.2 : 0;
  const blink = ((t + seed * 0.37) % 2.7) < 0.12;
  const body = dark ? INK : '#fff', line = dark ? '#fff' : INK;
  const eye = (dx: number) =>
    mood === 'love' ? <div style={{position: 'absolute', left: s * 0.5 + dx - s * 0.08, top: s * 0.28, fontSize: s * 0.2, color: ACC, lineHeight: 1}}>♥</div>
    : mood === 'sleep' ? <div style={{position: 'absolute', left: s * 0.5 + dx - s * 0.07, top: s * 0.4, width: s * 0.14, height: s * 0.03, background: '#fff'}} />
    : <div style={{position: 'absolute', left: s * 0.5 + dx - s * 0.05, top: s * 0.32 + (blink ? s * 0.05 : 0), width: s * 0.1, height: blink ? s * 0.02 : s * 0.13, background: mood === 'alert' ? ACC : '#fff', borderRadius: s * 0.02}} />;
  return (
    <div style={{position: 'relative', width: s, height: s * 1.2, transform: `rotate(${jr}deg)`}}>
      <div style={{position: 'absolute', left: s * 0.5 - 2, top: -s * 0.13, width: 4, height: s * 0.15, background: line}} />
      <div style={{position: 'absolute', left: s * 0.5 - s * 0.055, top: -s * 0.2, width: s * 0.11, height: s * 0.11, borderRadius: s, background: mood === 'love' ? ACC : line}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: s, height: s * 0.78, background: body, border: `${s * 0.025}px solid ${line}`, boxShadow: `${s * 0.04}px ${s * 0.05}px 0 rgba(0,0,0,0.25)`}} />
      <div style={{position: 'absolute', left: s * 0.12, top: s * 0.14, width: s * 0.76, height: s * 0.5, background: dark ? '#fff' : INK}} />
      {dark ? null : <>{eye(-s * 0.15)}{eye(s * 0.15)}</>}
      {dark && <>{[-1, 1].map((d) => <div key={d} style={{position: 'absolute', left: s * 0.5 + d * s * 0.15 - s * 0.05, top: s * 0.32, width: s * 0.1, height: s * 0.13, background: INK}} />)}</>}
      <div style={{position: 'absolute', left: s * 0.42, top: s * 0.53, width: s * 0.16, height: s * 0.03, background: dark ? INK : '#fff'}} />
      <div style={{position: 'absolute', left: s * 0.22, top: s * 0.82, width: s * 0.56, height: s * 0.36, background: body, border: `${s * 0.025}px solid ${line}`, boxShadow: `${s * 0.04}px ${s * 0.05}px 0 rgba(0,0,0,0.25)`}} />
      {hat === 'veil' && <div style={{position: 'absolute', left: -s * 0.12, top: -s * 0.06, width: s * 1.24, height: s * 1.15, borderRadius: `${s * 0.62}px ${s * 0.62}px ${s * 0.1}px ${s * 0.1}px`, backgroundImage: `radial-gradient(${G3} 22%, transparent 26%)`, backgroundSize: `${s * 0.07}px ${s * 0.07}px`, border: `${s * 0.015}px solid ${INK}`, opacity: 0.7}} />}
      {hat === 'top' && <div style={{position: 'absolute', left: s * 0.25, top: -s * 0.44, width: s * 0.5, height: s * 0.4, background: INK}}><div style={{position: 'absolute', left: -s * 0.12, bottom: -4, width: s * 0.74, height: s * 0.07, background: INK}} /><div style={{position: 'absolute', left: 0, bottom: s * 0.06, width: s * 0.5, height: s * 0.06, background: ACC}} /></div>}
    </div>
  );
};
/* grey "type" bars that print in, a column of fake body text */
const Lines: React.FC<{t: number; at: number; n: number; w: number; gap?: number; h?: number; c?: string; seed?: string; step?: number}> = ({t, at, n, w, gap = 26, h = 12, c = G2, seed = 'l', step = 0.04}) => (
  <div style={{display: 'flex', flexDirection: 'column', gap: gap - h}}>
    {Array.from({length: n}, (_, i) => <div key={i} style={{height: h, width: w * (0.55 + R(seed + i) * 0.45) * lin(t, at + i * step, at + i * step + 0.25), background: c}} />)}
  </div>
);
const Rule: React.FC<{w: number; k: number; c?: string; h?: number}> = ({w, k, c = INK, h = 4}) => <div style={{width: w * k, height: h, background: c}} />;
const Cam: React.FC<{t: number; hits: number[]; zoom?: number; amp?: number; inv?: number[]; children: React.ReactNode}> = ({t, hits, zoom = 1, amp, inv = [], children}) => <Inv t={t} hits={hits} amp={amp} zoom={zoom}>{inv.some((h) => t >= h && t < h + 0.1) ? <AbsoluteFill style={{filter: 'invert(1) hue-rotate(180deg)'}}>{children}</AbsoluteFill> : children}</Inv>;

/* 1 · a newspaper front page slaps down; the date line spins to "a few days ago" */
const W1: React.FC<{t: number}> = ({t}) => {
  const page = sp(t, 0, 13, 190);
  const day = Math.min(17, Math.floor(mix(1, 17.99, lin(t, 0.05, 0.8, Easing.out(Easing.cubic)))));
  return (
    <Paper t={t} c={G1}>
      <Cam t={t} hits={[0.84]} zoom={mix(1, 1.08, lin(t, 0.2, 1.4, inout))}>
        <Abs x={540} y={mix(1500, 930, page)} r={mix(14, -1.5, page)}>
          <div style={{position: 'relative', width: 900, height: 1300, background: PAPER, boxShadow: '0 40px 80px rgba(0,0,0,0.25)', padding: '50px 56px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
            <div style={{...en(30, INK, 700), letterSpacing: '0.3em'}}>THE AGENT TIMES</div>
            <Rule w={788} k={lin(t, 0.1, 0.4)} h={6} />
            <div style={{display: 'flex', width: 788, justifyContent: 'space-between', alignItems: 'center'}}>
              <div style={en(30, INK, 800)}>VOL. 01</div>
              <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
                <div style={en(34, INK, 900)}>DEC</div>
                <div style={{...en(34, '#fff', 900), background: INK, padding: '2px 12px', minWidth: 60, textAlign: 'center'}}>{String(day).padStart(2, '0')}</div>
                <div style={en(34, INK, 900)}>2026</div>
              </div>
              <div style={en(30, INK, 800)}>NO. 17</div>
            </div>
            <Rule w={788} k={lin(t, 0.2, 0.5)} h={2} />
            <div style={{width: 788, height: 150, display: 'flex', flexDirection: 'column', gap: 14, marginTop: 10}}>
              <div style={{height: 56, width: 788 * lin(t, 0.25, 0.55), background: INK}} />
              <div style={{height: 56, width: 560 * lin(t, 0.35, 0.65), background: INK}} />
            </div>
            {/* the photo slot: a halftone mystery — a single dot we will dive into */}
            <div style={{position: 'relative', width: 788, height: 560, background: INK, overflow: 'hidden'}}>
              <AbsoluteFill style={{backgroundImage: `radial-gradient(${G3} 30%, transparent 34%)`, backgroundSize: '22px 22px', opacity: lin(t, 0.4, 0.7)}} />
              <Abs x={394} y={280} s={sp(t, 0.45, 9, 200)}><div style={en(300, '#fff', 900)}>?</div></Abs>
              <Abs x={394 + 60} y={280 + 110}><div style={{width: 34, height: 34, borderRadius: 40, background: ACC, transform: `scale(${sp(t, 0.9, 8, 200)})`}} /></Abs>
            </div>
          </div>
        </Abs>
        <Abs x={540} y={1560} r={-3}><div style={{transform: `scale(${sp(t, 0.6, 9, 220)})`}}><Tag accent size={86}>چند روز پیش</Tag></div></Abs>
      </Cam>
    </Paper>
  );
};

/* 2 · inverted: a classified dossier. redaction bars slide over a secret model; OpenAI's mark is real */
const W2: React.FC<{t: number}> = ({t}) => {
  const bars = [1.5, 1.62, 1.74, 1.86, 2.3, 2.42, 2.54, 2.9, 3.02];
  return (
    <Paper t={t} dark>
      <Cam t={t} hits={[T.openai, 1.75]} zoom={mix(1.05, 1, lin(t, 1.3, 3.5))}>
        <Abs x={540} y={950}>
          <div style={{position: 'relative', width: 880, height: 1300, border: '3px solid #fff', padding: 54}}>
            <div style={{display: 'flex', justifyContent: 'space-between', ...en(30, '#fff', 800), letterSpacing: '0.2em'}}><span>FILE 0x0EIM</span><span>CLASSIFIED</span></div>
            <div style={{height: 3, background: '#fff', margin: '24px 0', width: `${lin(t, 1.4, 1.7) * 100}%`}} />
            {/* the model in a halftone window */}
            <div style={{position: 'absolute', left: 54, top: 190, width: 420, height: 520, background: '#fff', overflow: 'hidden'}}>
              <AbsoluteFill style={{backgroundImage: `radial-gradient(${G2} 26%, transparent 30%)`, backgroundSize: '18px 18px'}} />
              <Abs x={210} y={mix(700, 290, sp(t, T.model, 11, 170))}><Agent t={t} size={240} seed={1} /></Abs>
              {/* the eyes get a redaction bar */}
              <div style={{position: 'absolute', left: 0, top: 255, height: 70, width: 420 * lin(t, 1.72, 1.86, Easing.out(Easing.quad)), background: INK}} />
            </div>
            {/* real OpenAI logo, white on ink, framed with crop marks */}
            <div style={{position: 'absolute', right: 54, top: 190, width: 300, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(t, T.openai - 0.08, 10, 220)})`}}>
              <Logo slug="openai" size={220} c="#fff" />
            </div>
            <div style={{position: 'absolute', right: 54, top: 530, ...en(40, '#fff', 900), opacity: lin(t, T.openai, T.openai + 0.2)}}>OpenAI</div>
          </div>
        </Abs>
        <Abs x={330} y={560} r={-12}><Stamp t={t} at={1.75} text="مخفی" size={120} /></Abs>
      </Cam>
    </Paper>
  );
};

/* 3 · technical drawing of the closed lab: lines draw, dimension arrows, the door slams, an orange lock */
const W3: React.FC<{t: number}> = ({t}) => {
  const dr = (a: number, b: number) => 1 - lin(t, a, b, inout);
  const door = lin(t, T.baste - 0.12, T.baste + 0.02, Easing.in(Easing.quad));
  return (
    <Paper t={t} grid>
      <Cam t={t} hits={[T.baste]} zoom={mix(0.94, 1.06, lin(t, 3.5, 5.2))}>
        <Abs x={540} y={900}>
          <svg width={900} height={1000} viewBox="0 0 900 1000" style={{overflow: 'visible'}}>
            {/* isometric box */}
            <g stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round">
              <path d="M450 150 L780 320 L780 720 L450 890 L120 720 L120 320 Z" strokeDasharray={2400} strokeDashoffset={2400 * dr(3.55, 4.0)} />
              <path d="M450 150 L450 550 M120 320 L450 490 L780 320 M450 490 L450 890" strokeDasharray={1400} strokeDashoffset={1400 * dr(3.7, 4.1)} />
            </g>
            {/* hatching on the left wall */}
            {/* dimension line */}
            <g stroke={INK} strokeWidth={2.5} opacity={lin(t, 3.9, 4.1)}><path d="M120 950 H780 M120 935 V965 M780 935 V965" /></g>
            <text x={450} y={990} textAnchor="middle" style={{...en(30, INK, 700)} as any} fill={INK} opacity={lin(t, 3.95, 4.15)}>LAB-01 · CLOSED SYSTEM</text>
            {/* door on the right wall: open, then slams */}
            <g transform={`translate(560 560)`}>
              <path d="M0 0 L120 -62 L120 128 L0 190 Z" fill={INK} />
              <path d={`M0 0 L${mix(150, 120, door)} ${mix(-20, -62, door)} L${mix(150, 120, door)} ${mix(170, 128, door)} L0 190 Z`} fill="#fff" stroke={INK} strokeWidth={5} />
            </g>
          </svg>
        </Abs>
        {/* the agent inside, small, looking out */}
        <Abs x={500} y={mix(1100, 860, sp(t, 3.8, 11, 170))}><Agent t={t} size={150} seed={3} mood={t > T.baste ? 'sleep' : 'work'} /></Abs>
        {/* orange padlock */}
        <Abs x={700} y={720} s={sp(t, T.baste, 8, 260)} r={mix(-25, 0, sp(t, T.baste, 8, 260))}>
          <svg width={140} height={170} viewBox="0 0 100 120"><path d="M25 50 V32 a25 25 0 0 1 50 0 V50" stroke={ACC} strokeWidth={12} fill="none" /><rect x={10} y={48} width={80} height={66} fill={ACC} /><rect x={45} y={70} width={10} height={24} fill="#fff" /></svg>
        </Abs>
        <Abs x={540} y={260} s={sp(t, T.baste + 0.1, 10, 200)}><Tag size={72}>آزمایشگاه بسته</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 4 · the press won't print it: a sheet feeds, the lever stops short, BANNED stamp */
const W4: React.FC<{t: number}> = ({t}) => {
  const feed = lin(t, 5.15, 5.9, Easing.out(Easing.cubic));
  const lever = t < 6.0 ? 0 : t < 6.25 ? lin(t, 6.0, 6.25, Easing.in(Easing.quad)) * 0.7 : 0.7 - Math.sin((t - 6.25) * 30) * 0.06 * (1 - lin(t, 6.25, 6.7));
  return (
    <Paper t={t} c={G1}>
      <Cam t={t} hits={[T.montashar, 6.0]} amp={13}>
        {/* roller housing */}
        <Abs x={540} y={400}><div style={{width: 1000, height: 200, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{...en(34, '#fff', 800), letterSpacing: '0.4em'}}>PRESS NO. 3</div></div></Abs>
        {[0, 1].map((i) => <Abs key={i} x={540} y={540 + i * 0}><div style={{width: 960, height: 70, borderRadius: 40, background: 'linear-gradient(#222,#555 40%,#111)'}} /></Abs>)}
        {/* the sheet */}
        <Abs x={540} y={mix(260, 1080, feed)}>
          <div style={{position: 'relative', width: 760, height: 900, background: PAPER, boxShadow: '0 30px 60px rgba(0,0,0,0.25)', padding: 50, display: 'flex', flexDirection: 'column', gap: 26}}>
            <div style={{...en(84, INK, 900), letterSpacing: '-0.04em'}}>PUBLISH</div>
            <Rule w={660} k={1} h={5} />
            <Abs x={380} y={720} r={-8}><Stamp t={t} at={T.montashar} text="ممنوع الانتشار" size={104} /></Abs>
          </div>
        </Abs>
        {/* lever + a chain that stops it */}
        <Abs x={900} y={760}><div style={{width: 40, height: 420, background: INK, transformOrigin: '50% 0%', transform: `rotate(${lever * 70}deg)`}}><div style={{position: 'absolute', left: -30, bottom: -50, width: 100, height: 100, borderRadius: 60, background: INK}} /></div></Abs>
        <Abs x={540} y={1650} s={sp(t, 5.2, 10, 200)}><div style={{display: 'flex', gap: 16, alignItems: 'center'}}><Tag size={64}>هیچ‌وقت</Tag><div style={fa(64, INK, 900)}>منتشر نشه</div></div></Abs>
      </Cam>
    </Paper>
  );
};

/* 5 · the classifieds: a wedding announcement… then a birth notice (the joke: 3.2 GB) */
const W5: React.FC<{t: number}> = ({t}) => {
  const L = sp(t, T.ezdevaj, 12, 160), Rr = sp(t, T.ezdevaj + 0.12, 12, 160);
  const ring = lin(t, 7.6, 7.95, ease);
  const baby = sp(t, T.bache, 9, 220);
  return (
    <Paper t={t}>
      <Cam t={t} hits={[T.bache]} zoom={mix(1, 1.06, lin(t, 7.2, 8.9))}>
        {/* classified grid */}
        <Abs x={540} y={950}>
          <div style={{position: 'relative', width: 960, height: 1380, borderTop: `8px solid ${INK}`, borderBottom: `2px solid ${INK}`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', padding: '14px 0', ...en(28, INK, 800), letterSpacing: '0.3em', borderBottom: `2px solid ${INK}`}}><span>ANNOUNCEMENTS</span><span>آگهی‌ها</span></div>
            {/* the wedding box */}
            <div style={{position: 'absolute', left: 24, top: 100, width: 912, height: 560, border: `4px solid ${INK}`, background: PAPER}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', ...fa(60, INK, 900)}}>ازدواج کرد</div>
              <Abs x={mix(-200, 300, L)} y={330} r={mix(-30, 6, L)}><Agent t={t} size={190} seed={2} hat="veil" mood="love" /></Abs>
              <Abs x={mix(1100, 612, Rr)} y={330} r={mix(30, -6, Rr)}><Agent t={t} size={190} seed={5} hat="top" mood="love" /></Abs>
              {/* two rings link */}
              <Abs x={456} y={210} o={lin(t, 7.5, 7.6)}>
                <svg width={200} height={120} viewBox="0 0 200 120"><circle cx={mix(30, 75, ring)} cy={60} r={42} stroke={INK} strokeWidth={10} fill="none" /><circle cx={mix(170, 125, ring)} cy={60} r={42} stroke={ACC} strokeWidth={10} fill="none" /></svg>
              </Abs>
            </div>
            {/* the birth notice drops in */}
            <div style={{position: 'absolute', left: 344, top: 690, width: 592, height: 280, border: `4px solid ${INK}`, background: '#fff', transformOrigin: '50% 0%', transform: `scale(${baby}) rotate(${mix(-8, -1.5, baby)}deg)`}}>
              <div style={{position: 'absolute', right: 22, top: 14, ...fa(54, INK, 900)}}>تولد</div>
              <Abs x={110} y={150}><Agent t={t} size={110} seed={8} mood="sleep" /></Abs>
              {/* pacifier */}
              <Abs x={110} y={150} s={sp(t, T.shod, 8, 260)}><div style={{width: 46, height: 46, borderRadius: 30, background: ACC, border: `6px solid ${INK}`}} /></Abs>
              <div style={{position: 'absolute', right: 22, top: 120, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, opacity: lin(t, T.shod - 0.2, T.shod)}}>
                <div style={fa(36, G3, 700)}>وزن هنگام تولد</div>
                <div style={en(64, INK, 900)}>3.2 GB</div>
              </div>
            </div>
          </div>
        </Abs>
        <Abs x={540} y={1690} s={sp(t, T.bache + 0.05, 9, 220)}><Tag accent size={72}>و بچه‌دار شد</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 6 · black page: THE END prints… and is slashed — "it didn't end here" */
const W6: React.FC<{t: number}> = ({t}) => {
  const split = lin(t, T.nashod, T.nashod + 0.3, Easing.out(Easing.cubic));
  const end = sp(t, T.vali, 12, 180);
  return (
    <Paper t={t} dark>
      <Cam t={t} hits={[T.nashod]} inv={[T.vali, T.nashod]} amp={15}>
        {/* upper half / lower half of the word, sliding apart along a cut */}
        {[0, 1].map((h) => (
          <AbsoluteFill key={h} style={{clipPath: h === 0 ? 'polygon(0 0,100% 0,100% 46%,0 54%)' : 'polygon(0 54%,100% 46%,100% 100%,0 100%)', transform: `translate(${(h ? 1 : -1) * split * 90}px, ${(h ? 1 : -1) * split * 40}px) rotate(${(h ? 1 : -1) * split * 3}deg)`}}>
            <Abs x={540} y={960} s={mix(1.6, 1, end)} o={cl(end * 2)}><div style={fa(380, '#fff', 900)}>پایان</div></Abs>
          </AbsoluteFill>
        ))}
        {split > 0 && <Abs x={540} y={960} r={-4}><div style={{width: 1300 * split, height: 14, background: ACC}} /></Abs>}
        <Abs x={540} y={1380} s={sp(t, T.nashod, 8, 240)} r={-6}><Tag accent size={120}>نشد</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 7 · a typewriter types a poem; its lines turn into a stave and notes drop like ink dots */
const W7: React.FC<{t: number}> = ({t}) => {
  const poem = 'عشق ما از جنس کد است';
  const nch = Math.floor(lin(t, 10.5, 11.0, (x) => x) * poem.length);
  const stave = lin(t, T.ahang - 0.1, T.ahang + 0.25, inout);
  const notes = [0, 1, 2, 3, 4, 5, 6];
  const carriage = mix(0, -260, lin(t, 10.5, 11.0, (x) => x));
  return (
    <Paper t={t} c={G1}>
      <Cam t={t} hits={[T.ahang]} zoom={mix(1.04, 1, lin(t, 10.4, 11.9))}>
        <Abs x={540 + carriage * 0.2} y={760}>
          <div style={{position: 'relative', width: 880, height: 900, background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.2)', padding: '70px 60px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between'}}><div style={{...en(28, INK, 800), letterSpacing: '0.3em'}}>POEM NO. 1</div><Tag size={44}>شعر</Tag></div>
            <div style={{marginTop: 60, ...fa(64, INK, 700), fontFamily: 'Vazirmatn', textAlign: 'right'}}>{poem.slice(0, nch)}<span style={{opacity: Math.floor(t * 4) % 2 ? 1 : 0}}>|</span></div>
            {/* stave: five lines that the type lines become */}
            <div style={{position: 'absolute', left: 60, right: 60, top: 400}}>
              {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 0, top: i * mix(46, 34, stave), height: mix(14, 4, stave), width: mix(300 + R('s' + i) * 400, 760, stave), background: stave > 0 ? INK : G2}} />)}
              <div style={{position: 'absolute', left: -6, top: -20, width: 14, height: 180, background: INK, opacity: stave}} />
              {notes.map((n) => {
                const at = T.ahang + 0.05 + n * 0.11;
                const y = mix(-600, (n * 37) % 5 * 17 + 10, lin(t, at, at + 0.22, Easing.in(Easing.quad)));
                return t > at ? <div key={n} style={{position: 'absolute', left: 170 + n * 82, top: y, width: 40, height: 30, borderRadius: '50%', background: n === 3 ? ACC : INK, transform: 'rotate(-20deg)'}}><div style={{position: 'absolute', right: 0, bottom: 14, width: 5, height: 110, background: n === 3 ? ACC : INK}} /></div> : null;
              })}
            </div>
          </div>
        </Abs>
        {/* typewriter body */}
        <Abs x={540} y={1340}><div style={{width: 1000, height: 300, background: INK, borderRadius: '40px 40px 0 0', display: 'flex', flexWrap: 'wrap', gap: 14, padding: 40, justifyContent: 'center'}}>
          {Array.from({length: 22}, (_, i) => <div key={i} style={{width: 64, height: 64, borderRadius: 40, background: '#fff', border: `5px solid ${G3}`, transform: 'none'}} />)}
        </div></Abs>
        <Abs x={540} y={1650} s={sp(t, T.ahang, 9, 220)}><Tag accent size={72}>آهنگ ساخت</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 8 · SIGNATURE: the dress is a grey swatch book; a loupe decodes its halftone into a hidden word */
const W8: React.FC<{t: number}> = ({t}) => {
  const tones = [INK, G3, G2, G1, '#fff', G2, G3, G1];
  const dots = useDots('پیام', '900 230px Vazirmatn', 520, 300, 14);
  const lens = sp(t, 13.0, 12, 150);
  const lx = mix(1300, 560, lens), ly = mix(1500, 1020, lens);
  const dec = lin(t, T.payam, T.payam + 0.55, inout);
  return (
    <Paper t={t}>
      <Cam t={t} hits={[T.payam, T.qayem]} zoom={mix(1, 1.08, lin(t, 11.9, 14.9))}>
        <Abs x={540} y={330} s={sp(t, 11.7, 11, 170)}><Agent t={t} size={210} seed={2} hat="veil" mood="love" /></Abs>
        {/* the dress: a grid of swatch chips (a swatch book) clipped to a gown */}
        <Abs x={540} y={1060}>
          <div style={{position: 'relative', width: 780, height: 1000, clipPath: 'polygon(40% 0,60% 0,64% 20%,57% 34%,100% 100%,0 100%,43% 34%,36% 20%)'}}>
            {Array.from({length: 10 * 8}, (_, i) => {
              const x = i % 8, y = Math.floor(i / 8), k = lin(t, 11.6 + y * 0.06, 11.95 + y * 0.06);
              const acc = i === 52 && t > T.lebas;
              return <div key={i} style={{position: 'absolute', left: x * 98, top: y * 100, width: 94, height: 96, background: acc ? ACC : tones[(i * 5 + y) % 8], border: `2px solid ${INK}`, opacity: k, transform: `scale(${k})`}}></div>;
            })}
          </div>
        </Abs>
        {/* the loupe */}
        {lens > 0.01 && (
          <Abs x={lx} y={ly}>
            <div style={{position: 'relative', width: 560, height: 560, borderRadius: 300, border: `20px solid ${INK}`, background: '#fff', overflow: 'hidden', boxShadow: '20px 30px 0 rgba(0,0,0,0.2)'}}>
              {/* magnified halftone: random dots that re-sort themselves into the word */}
              {dots && dots.map(([px, py], i) => {
                const rx = (R('dx' + i) - 0.5) * 520, ry = (R('dy' + i) - 0.5) * 520;
                const k = cl((dec - R('dk' + i) * 0.35) / 0.65);
                const e = Easing.inOut(Easing.cubic)(k);
                const sz = mix(5 + R('ds' + i) * 9, 12, e);
                return <div key={i} style={{position: 'absolute', left: 260 + mix(rx, px, e) - sz / 2, top: 260 + mix(ry, py, e) - sz / 2, width: sz, height: sz, borderRadius: sz, background: e > 0.9 ? ACC : INK}} />;
              })}
              <AbsoluteFill style={{background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.6), transparent 40%)'}} />
            </div>
            <div style={{position: 'absolute', right: -80, bottom: -170, width: 56, height: 240, background: INK, transform: 'rotate(-40deg)'}} />
          </Abs>
        )}
        <Abs x={540} y={1700} s={sp(t, T.qayem, 9, 220)}><Tag size={68}>پیام رمزی قایم کرد</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 9 · warning: one word in ink, its accent plate out of register, warning tape running */
const W9: React.FC<{t: number}> = ({t}) => {
  const off = 10 + (t > T.asla ? 30 * (1 - lin(t, T.asla, T.asla + 0.6)) : 0);
  const big = mix(0.7, 1.15, lin(t, T.kari, T.asla + 0.15, Easing.out(Easing.back(1.4))));
  return (
    <Paper t={t}>
      <Cam t={t} hits={[T.asla, T.asla + 0.45]} inv={[T.asla]} amp={17}>
        {[-1, 1].map((d) => <Abs key={d} x={540} y={960 + d * 650} r={d * 5}><div style={{width: 1800, height: 120, background: `repeating-linear-gradient(45deg, ${INK} 0 60px, #fff 60px 120px)`, border: `4px solid ${INK}`}} /></Abs>)}
        <Abs x={540 + off} y={930 - off * 0.5} s={big}><div style={{...fa(330, ACC, 900), mixBlendMode: 'multiply'}}>نباید</div></Abs>
        <Abs x={540} y={930} s={big}><div style={{...fa(330, INK, 900), mixBlendMode: 'multiply'}}>نباید</div></Abs>
        <Abs x={540} y={560} s={sp(t, T.asla, 8, 240)}><div style={{width: 170, height: 170, borderRadius: 100, background: ACC, display: 'flex', alignItems: 'center', justifyContent: 'center', ...en(130, '#fff', 900)}}>!</div></Abs>
      </Cam>
    </Paper>
  );
};

/* 10 · the permit form: signature line stays empty… scissors cut a hole, and the internet is behind the paper */
const W10: React.FC<{t: number}> = ({t}) => {
  const form = sp(t, 16.75, 12, 170);
  const cut = lin(t, 17.9, T.rah + 0.3, (x) => x); // scissors travel round
  const hole = lin(t, T.internet - 0.1, T.baz + 0.25, Easing.out(Easing.cubic));
  const R0 = mix(230, 1300, lin(t, T.baz, 20.1, Easing.in(Easing.cubic)));
  const cx = 540, cy = 1100;
  const ang = cut * Math.PI * 2 - Math.PI / 2;
  return (
    <AbsoluteFill>
      {/* behind the paper: the internet as a dot-matrix globe on ink */}
      <Paper t={t} dark>
        <Abs x={cx} y={cy}>
          <svg width={900} height={900} viewBox="-450 -450 900 900">
            {Array.from({length: 9}, (_, i) => <ellipse key={'m' + i} cx={0} cy={0} rx={Math.abs(Math.cos((i / 9) * Math.PI + t * 0.8)) * 380} ry={380} stroke="rgba(255,255,255,0.55)" strokeWidth={3} fill="none" />)}
            {Array.from({length: 7}, (_, i) => { const y = -380 + (i + 1) * 95; const rx = Math.sqrt(Math.max(0, 380 * 380 - y * y)); return <ellipse key={'p' + i} cx={0} cy={y} rx={rx} ry={rx * 0.12} stroke="rgba(255,255,255,0.4)" strokeWidth={3} fill="none" />; })}
            {Array.from({length: 26}, (_, i) => { const a = R('g' + i) * Math.PI * 2, r = R('gr' + i) * 360; return <circle key={i} cx={Math.cos(a + t * 0.5) * r} cy={Math.sin(a) * r * 0.9} r={7} fill={i % 7 === 0 ? ACC : '#fff'} />; })}
          </svg>
        </Abs>
        <Abs x={540} y={1650} s={sp(t, T.internet, 9, 220)}><Tag accent size={76}>اینترنت</Tag></Abs>
      </Paper>
      {/* the paper form with a hole cut in it */}
      <AbsoluteFill style={{clipPath: hole > 0 ? `path(evenodd, "M0 0 H1080 V1920 H0 Z M ${cx - R0 * hole} ${cy} a ${R0 * hole} ${R0 * hole} 0 1 0 ${2 * R0 * hole} 0 a ${R0 * hole} ${R0 * hole} 0 1 0 ${-2 * R0 * hole} 0 Z")` : 'none'}}>
        <Paper t={t} c={G1}>
          <Cam t={t} hits={[T.mojavez, T.baz]}>
            <Abs x={540} y={mix(1700, 980, form)} r={mix(6, 0, form)}>
              <div style={{position: 'relative', width: 880, height: 1320, background: '#fff', padding: 60, boxShadow: '0 30px 60px rgba(0,0,0,0.2)'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><div style={{...en(30, INK, 800), letterSpacing: '0.25em'}}>FORM 27-B</div><div style={fa(56, INK, 900)}>درخواست مجوز</div></div>
                <Rule w={760} k={1} h={5} />
                {['دسترسی به اینترنت', 'هدف', 'تأیید مسئول'].map((f, i) => (
                  <div key={i} style={{marginTop: 46, display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: 20}}>
                    <div style={{width: 54, height: 54, border: `5px solid ${INK}`}} />
                    <div style={fa(44, INK, 700)}>{f}</div>
                    <div style={{flex: 1, height: 3, background: G2}} />
                  </div>
                ))}
                <div style={{position: 'absolute', left: 60, top: 820, width: 400}}>
                  <div style={{...en(26, G3, 700), letterSpacing: '0.2em'}}>SIGNATURE</div>
                  <div style={{marginTop: 70, height: 4, background: INK}} />
                  <div style={{position: 'absolute', left: 10, top: 60, width: 6, height: 60, background: ACC, opacity: Math.floor(t * 4) % 2}} />
                </div>
                <Abs x={640} y={940} r={-10}><Stamp t={t} at={T.mojavez} text="بدون مجوز" size={88} /></Abs>
              </div>
            </Abs>
            {/* dashed cut line + scissors */}
            {t > 17.85 && hole <= 0 && (
              <>
                <Abs x={cx} y={cy}><svg width={500} height={500} viewBox="-250 -250 500 500" style={{overflow: 'visible'}}><circle r={230} stroke={INK} strokeWidth={5} strokeDasharray="22 14" fill="none" transform="rotate(-90)" pathLength={1000} strokeDashoffset={0} style={{clipPath: 'none'}} /></svg></Abs>
                <Abs x={cx + Math.cos(ang) * 230} y={cy + Math.sin(ang) * 230} r={(ang * 180) / Math.PI + 90}>
                  <svg width={160} height={160} viewBox="0 0 100 100"><circle cx={25} cy={78} r={14} stroke={INK} strokeWidth={7} fill="#fff" /><circle cx={75} cy={78} r={14} stroke={INK} strokeWidth={7} fill="#fff" /><path d={`M32 66 L${50 + Math.sin(t * 40) * 8} 4 M68 66 L${50 - Math.sin(t * 40) * 8} 4`} stroke={INK} strokeWidth={9} strokeLinecap="round" /></svg>
                </Abs>
              </>
            )}
          </Cam>
        </Paper>
      </AbsoluteFill>
      {/* the paper edge of the hole */}
      {hole > 0 && <Abs x={cx} y={cy}><div style={{width: 2 * R0 * hole, height: 2 * R0 * hole, borderRadius: '50%', boxShadow: 'inset 0 0 0 10px #fff, inset 0 0 40px rgba(0,0,0,0.6)'}} /></Abs>}
    </AbsoluteFill>
  );
};

/* 11 · the back of the page: a collage of the ideas, real people in halftone, pinned with tape, a timeline to 2026 */
const W11: React.FC<{t: number}> = ({t}) => {
  const people = [
    {src: 'weizenbaum.jpg', name: 'Joseph Weizenbaum', y: '1966', at: T.chand, x: 270, yy: 640, r: -5, tone: 0.78},
    {src: 'omohundro.jpg', name: 'Steve Omohundro', y: '2008', at: T.ide, x: 810, yy: 600, r: 4, tone: 1.0},
    {src: 'goodhart.jpg', name: 'Charles Goodhart', y: '1975', at: T.elmi, x: 540, yy: 1000, r: -2, tone: 1.3},
  ];
  const line = lin(t, T.pish - 0.2, T.pishbini + 0.2, inout);
  const yrs = [1966, 1975, 2008, 2026];
  const xOf = (y: number) => mix(120, 960, (y - 1960) / 70);
  return (
    <Paper t={t} c={G1}>
      <Cam t={t} hits={[T.chand, T.ide, T.elmi, T.pishbini]} amp={5} zoom={mix(1, 1.07, lin(t, 20, 25))}>
        <Abs x={540} y={240} s={sp(t, 20.1, 10, 200)}><Tag size={66}>پشت ماجرا</Tag></Abs>
        {people.map((p, i) => {
          const e = sp(t, p.at - 0.05, 11, 200);
          return (
            <Abs key={i} x={p.x} y={mix(p.yy - 500, p.yy, e)} r={mix(p.r * 6, p.r, e)} o={cl(e * 3)}>
              <div style={{position: 'relative', background: '#fff', padding: 16, paddingBottom: 70, boxShadow: '14px 18px 0 rgba(0,0,0,0.18)'}}>
                <Halftone src={p.src} w={380} h={430} dot={11} pos="center 25%" tone={p.tone} />
                <div style={{position: 'absolute', left: 16, bottom: 18, ...en(26, INK, 800)}}>{p.name}</div>
                <div style={{position: 'absolute', right: 16, bottom: 14, ...en(36, i === 0 ? INK : INK, 900)}}>{p.y}</div>
                {/* tape */}
                <div style={{position: 'absolute', left: '50%', top: -26, width: 170, height: 52, transform: `translateX(-50%) rotate(${-p.r * 2}deg)`, background: 'rgba(230,226,218,0.85)', borderLeft: '3px dashed rgba(0,0,0,0.1)', borderRight: '3px dashed rgba(0,0,0,0.1)'}} />
              </div>
            </Abs>
          );
        })}
        {/* the timeline */}
        <Abs x={540} y={1470}>
          <div style={{position: 'relative', width: 1080, height: 200}}>
            <div style={{position: 'absolute', left: 120, top: 80, width: 840 * line, height: 6, background: INK}} />
            {yrs.map((y, i) => {
              const k = lin(line, (xOf(y) - 120) / 840 - 0.02, (xOf(y) - 120) / 840 + 0.05);
              const last = y === 2026;
              return <div key={y} style={{position: 'absolute', left: xOf(y), top: 83, transform: `translate(-50%,-50%) scale(${k})`}}>
                <div style={{width: last ? 56 : 30, height: last ? 56 : 30, borderRadius: 40, background: last ? ACC : INK, margin: '0 auto'}} />
                <div style={{...en(last ? 44 : 34, last ? ACC : INK, 900), marginTop: 16, textAlign: 'center'}}>{y}</div>
              </div>;
            })}
          </div>
        </Abs>
        {/* "predicted": an orange thread from each pin to 2026 */}
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {people.map((p, i) => <path key={i} d={`M ${p.x} ${p.yy + 280} Q ${p.x} 1350 ${xOf(2026)} 1453`} stroke={ACC} strokeWidth={5} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(t, T.pishbini + i * 0.12, T.pishbini + 0.5 + i * 0.12)} />)}
        </svg>
        <Abs x={540} y={1700} s={sp(t, T.pishbini, 9, 220)}><Tag accent size={66}>سال‌ها پیش پیش‌بینی شده بود</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 12 · STOP THE PRESS: a spinning front page lands — SHOCK — then the official report gets highlighted */
const W12: React.FC<{t: number}> = ({t}) => {
  const spin = lin(t, T.shok - 0.45, T.shok, Easing.out(Easing.cubic));
  const rep = sp(t, T.gozaresh - 0.25, 12, 170);
  const crack = lin(t, T.oai2, T.oai2 + 0.25);
  return (
    <Paper t={t} dark>
      <Cam t={t} hits={[T.shok, T.oai2, T.vared]} inv={[T.shok, T.shok + 0.2]} amp={20}>
        {/* the classic spinning newspaper */}
        <Abs x={540} y={mix(900, 820, rep)} r={mix(720, -3, spin)} s={mix(0.05, 1, spin) * mix(1, 0.7, rep)}>
          <div style={{position: 'relative', width: 900, height: 1200, background: PAPER, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
            <div style={{...en(30, INK, 700), letterSpacing: '0.3em'}}>THE AGENT TIMES · EXTRA</div>
            <Rule w={804} k={1} h={6} />
            <div style={{...fa(270, INK, 900), lineHeight: 1.05, marginTop: 10}}>شوک!</div>
            <div style={{position: 'relative', width: 804, height: 420, background: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
              <AbsoluteFill style={{backgroundImage: `radial-gradient(${G3} 28%, transparent 32%)`, backgroundSize: '20px 20px'}} />
              <div style={{transform: `scale(${1 + crack * 0.05})`}}><Logo slug="openai" size={300} c="#fff" /></div>
              {crack > 0 && <svg width={804} height={420} style={{position: 'absolute', left: 0, top: 0}}><path d="M402 0 L370 120 L440 210 L380 300 L420 420" stroke={ACC} strokeWidth={12} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} /></svg>}
            </div>
          </div>
        </Abs>
        {/* the official report slides over */}
        <Abs x={540} y={mix(2500, 1180, rep)} r={mix(10, 2, rep)}>
          <div style={{position: 'relative', width: 760, height: 820, background: '#fff', padding: 54, boxShadow: '0 -20px 80px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column', gap: 24}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}><Logo slug="openai" size={56} c={INK} /><div style={en(42, INK, 800)}>OpenAI</div></div>
            <div style={{...fa(60, INK, 900), textAlign: 'right'}}>گزارش رسمی</div>
            {Array.from({length: 10}, (_, i) => {
              const hi = i === 2 || i === 5 || i === 7;
              const o = i === 2 ? 0 : i === 5 ? 0.45 : 0.9; const k = lin(t, T.rasmi + o, T.rasmi + o + 0.4);
              return <div key={i} style={{position: 'relative', height: 20, width: `${[94, 80, 90, 72, 88, 82, 66, 86, 60, 76][i]}%`, background: G1}}>
                {hi && <div style={{position: 'absolute', left: -8, top: -10, height: 40, width: `${k * 104}%`, background: ACC, mixBlendMode: 'multiply', opacity: 0.85}} />}
              </div>;
            })}
          </div>
        </Abs>
        <Abs x={540} y={1700} s={sp(t, T.vared, 9, 220)}><Tag dark size={66}>مجبور شد حرف بزنه</Tag></Abs>
      </Cam>
    </Paper>
  );
};

/* 13 · end card: the long video's real thumbnail, printed first as orange halftone, then the real colour bleeds in */
const W13: React.FC<{t: number}> = ({t}) => {
  const card = sp(t, T.age, 12, 150);
  const colour = lin(t, T.video - 0.15, T.video + 0.5, Easing.bezier(0.4, 0, 0.2, 1));
  const arrow = lin(t, T.kamel, T.kamel + 0.6, inout);
  const pulse = t > T.bebin ? 1 + Math.max(0, Math.sin((t - T.bebin) * 5)) * 0.04 : 1;
  const blobPts = Array.from({length: 48}, (_, i) => { const g = (i / 48) * Math.PI * 2; const r = colour * 760 * (1 + 0.12 * Math.sin(g * 6 + t * 3)); return `${470 + Math.cos(g) * r}px ${265 + Math.sin(g) * r}px`; }).join(',');
  return (
    <Paper t={t} grid>
      <Cam t={t} hits={[T.video]} zoom={mix(1, 1.05, lin(t, 30.6, 38))}>
        <Abs x={540} y={260} s={sp(t, T.age + 0.1, 10, 200)}><div style={fa(78, INK, 900)}>روایت کامل ماجرا</div></Abs>
        <Abs x={540} y={330} o={lin(t, T.revayat, T.revayat + 0.3)}><div style={{width: 600 * lin(t, T.revayat, T.kamel), height: 8, background: ACC, marginTop: 40}} /></Abs>
        <Abs x={540} y={mix(1500, 780, card)} s={mix(0.6, 1, card) * pulse} r={mix(-12, -2, card)}>
          <div style={{position: 'relative', background: '#fff', padding: 22, paddingBottom: 90, boxShadow: '18px 24px 0 rgba(0,0,0,0.2)'}}>
            <div style={{position: 'relative', width: 940, height: 529, overflow: 'hidden'}}>
              <Halftone src="thumb.jpg" thumb w={940} h={529} dot={12} ink={ACC} />
              <AbsoluteFill style={{clipPath: colour > 0 ? `polygon(${blobPts})` : 'circle(0 at 0 0)'}}><Img src={staticFile('thumb.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill>
              <Abs x={470} y={264} s={sp(t, T.video, 8, 220)}><div style={{width: 170, height: 120, borderRadius: 34, background: '#FF0000', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={60} height={60} viewBox="0 0 10 10"><path d="M2 1 L9 5 L2 9 Z" fill="#fff" /></svg></div></Abs>
            </div>
            <div style={{position: 'absolute', left: 22, bottom: 26, ...fa(40, INK, 800), direction: 'rtl', right: 22, textAlign: 'right'}}>ماجرای ایجنت‌های OpenAI که با هم عروسی کردن</div>
          </div>
        </Abs>
        <Abs x={540} y={1300}>
          <svg width={600} height={420} viewBox="0 0 600 420">
            <path d="M140 400 C 180 260, 420 300, 330 70" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - arrow} />
            {arrow > 0.92 && <path d="M262 110 L330 50 L384 128" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
        </Abs>
        <Abs x={540} y={1640} s={sp(t, T.video - 0.05, 9, 200)}><Tag size={66}>همین الان توی کانال ببین</Tag></Abs>
      </Cam>
    </Paper>
  );
};

export const WORLDS: WDef[] = [
  {at: 0, C: W1, k: 'cut', px: 540, py: 900},
  {at: T.model - 0.05, C: W2, k: 'dot', px: 605, py: 1077},
  {at: T.lab, C: W3, k: 'tear', px: 540, py: 960},
  {at: T.haq, C: W4, k: 'press', px: 540, py: 960},
  {at: T.ezdevaj - 0.1, C: W5, k: 'typemask', px: 540, py: 960},
  {at: T.vali, C: W6, k: 'invert', px: 540, py: 960},
  {at: T.sher - 0.05, C: W7, k: 'shred', px: 540, py: 960},
  {at: T.rang - 0.25, C: W8, k: 'bleed', px: 540 + 3 * 82 - 380 + 170 + 20, py: 1100},
  {at: T.kari, C: W9, k: 'misreg', px: 540, py: 960},
  {at: T.bedun - 0.1, C: W10, k: 'peel', px: 540, py: 960},
  {at: T.posht, C: W11, k: 'flip', px: 540, py: 960},
  {at: T.akharesh - 0.05, C: W12, k: 'dot', px: 938, py: 1487},
  {at: T.age - 0.1, C: W13, k: 'pull', px: 540, py: 780},
];
function xOf2026() { return mix(120, 960, (2026 - 1960) / 70); }

// Film.tsx · skeleton: two worlds + one transition + voice, bed and SFX. Replace the worlds with your own inventions.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {FPS as KFPS, Fill, Abs, fa, en, lin, sp, Flip, S} from './kit';

export const FPS = KFPS;
export const DUR = 8; // seconds = length of public/voice.wav

// Each world is a pure function of global time t. Put every event on the second of its stress word.
const World1: React.FC<{t: number}> = ({t}) => (
  <Fill bg="#FF8A3D">
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(#F47A2B 3px, transparent 3px)', backgroundSize: '40px 40px'}} />
    <Abs x={960} y={540} s={sp(t, 0.4)}><div style={fa(120, '#FFFFFF', 900)}>دنیای اول</div></Abs>
  </Fill>
);
const World2: React.FC<{t: number}> = ({t}) => (
  <Fill bg="#2A1B6E">
    <Abs x={960} y={540} s={sp(t, 4.3)} o={lin(t, 4.2, 4.5)}><div style={en(160, '#FFD84D', 900)}>×5</div></Abs>
  </Fill>
);

export const Film: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let v: React.ReactNode;
  if (t < 3.65) v = <World1 t={t} />;
  else if (t < 4.35) v = <Flip t={t} at={4.0} a={<World1 t={t} />} b={<World2 t={t} />} />;
  else v = <World2 t={t} />;
  return (
    <AbsoluteFill>
      {v}
      <Audio src={staticFile('voice.wav')} />
      <Audio src={staticFile('bed.wav')} volume={0.9} />
      {S(0.4, 'pop', 0.25)}{S(3.7, 'swoosh', 0.2)}{S(4.3, 'impact', 0.3)}
    </AbsoluteFill>
  );
};

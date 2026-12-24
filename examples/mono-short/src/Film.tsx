import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {FPS as KFPS} from './kit';
import {Trans, WIN} from './trans3';
import {WDef} from './types';
import {WORLDS as WS, DUR as VD} from './short3';
import {SFX} from './sfx3';

export const FPS = KFPS;
export const DUR = VD;
export const WORLDS: WDef[] = [...WS].sort((a, b) => a.at - b.at);

export const Film: React.FC<{from?: number}> = ({from = 0}) => {
  const t = useCurrentFrame() / FPS + from;
  let i = 0;
  for (let k = 0; k < WORLDS.length; k++) if (WORLDS[k].at <= t + WIN[WORLDS[k].k][0]) i = k;
  const cur = WORLDS[i];
  let v: React.ReactNode;
  const [pre, post] = WIN[cur.k];
  if (i > 0 && t >= cur.at - pre && t < cur.at + post && cur.k !== 'cut') {
    const P = WORLDS[i - 1].C, C = cur.C;
    v = <Trans kind={cur.k} t={t} at={cur.at} px={cur.px} py={cur.py} bg="#0E0E0E" a={<P t={t} />} b={<C t={t} />} />;
  } else {
    // a world keeps running in its own time before its official start (e.g. during a long post window)
    const C = (t < cur.at && i > 0) ? WORLDS[i - 1].C : cur.C;
    v = <C t={t} />;
  }
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {v}
    </AbsoluteFill>
  );
};

export const FilmWithAudio: React.FC = () => (
  <AbsoluteFill>
    <Film />
    <Audio src={staticFile('voice.wav')} />
    <Audio src={staticFile('bed.wav')} />
    {SFX}
  </AbsoluteFill>
);

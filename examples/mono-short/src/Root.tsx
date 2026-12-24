import React from 'react';
import {Composition, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {Film, FilmWithAudio, FPS, DUR} from './Film';

[['Vazirmatn-Regular.woff2', '400'], ['Vazirmatn-Medium.woff2', '500'], ['Vazirmatn-Bold.woff2', '700'], ['Vazirmatn-ExtraBold.woff2', '800'], ['Vazirmatn-Black.woff2', '900']]
  .forEach(([f, w]) => loadFont({family: 'Vazirmatn', url: staticFile('fonts/' + f), weight: w}));
loadFont({family: 'Inter', url: staticFile('fonts/Inter.ttf'), weight: '100 900'});
loadFont({family: 'JetBrains Mono', url: staticFile('fonts/JetBrainsMono.ttf'), weight: '100 900'});

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Film" component={FilmWithAudio} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={1080} height={1920} />
    <Composition id="Silent" component={Film} durationInFrames={Math.round(DUR * FPS)} fps={FPS} width={1080} height={1920} />
  </>
);

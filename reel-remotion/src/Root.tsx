import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';
import {PLANS} from './plans';

export const Root: React.FC = () => (
  <>
    {Object.values(PLANS).map((pl) => (
      <Composition key={pl.id} id={pl.id} component={Reel as any} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(pl.dur * 30)} defaultProps={{plan: pl}} />
    ))}
  </>
);

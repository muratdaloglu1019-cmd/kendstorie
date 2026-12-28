import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {Video} from './Video';

const Root = () => (
  <Composition id="Kend" component={Video} durationInFrames={300} fps={30} width={1280} height={720} />
);
registerRoot(Root);

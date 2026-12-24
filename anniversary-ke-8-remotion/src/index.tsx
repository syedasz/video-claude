import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Anniversary } from './Anniversary';

registerRoot(() => <Composition id="Anniversary" component={Anniversary} width={1080} height={1920} fps={30} durationInFrames={450} />);

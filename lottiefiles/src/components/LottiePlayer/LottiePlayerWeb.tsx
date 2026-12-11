import * as React from 'react';
import { IHostAppProps } from '../../interfaces';
import { Player } from '../../player/Player';

export function LottiePlayer({ attributes, setAttributes }: IHostAppProps) {
  const { totalFrames, ...options } = attributes;
  return (
    <Player
      {...options}
      controls={attributes.controls ?? true}
      onLoadFrames={frames => {
        if (frames !== totalFrames) setAttributes({ totalFrames: frames });
      }}
    />
  );
}

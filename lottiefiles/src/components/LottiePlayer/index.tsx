import * as React from 'react';
import { Player } from '../../player/Player';
import './lottieplayer.scss';

interface Props {
  previewFile?: File;
  src: unknown;
  bgColor?: string;
  isPreview?: boolean;
  isSimple?: boolean;
  isLarge?: boolean;
}

export function LottiePlayer({ src, previewFile, bgColor, isPreview, isSimple }: Props) {
  return (
    <Player
      src={src}
      previewFile={previewFile}
      background={bgColor}
      width={isPreview ? 165 : 300}
      height={isPreview ? 160 : 300}
      controls={Boolean(isSimple)}
      autoplay
      loop
    />
  );
}

import * as React from 'react';
import { mountPlayer, PlaybackOptions } from './mount';

interface Props extends PlaybackOptions {
  previewFile?: File;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  onLoadFrames?: (frames: number) => void;
}

export function Player({ style, children, previewFile, onLoadFrames, ...options }: Props) {
  const host = React.useRef<HTMLDivElement>(null);
  const onLoad = React.useRef(onLoadFrames);
  onLoad.current = onLoadFrames;
  // Only remount for a playback setting change, including in the editor iframe.
  const settings = JSON.stringify({
    width: style?.width,
    height: style?.height,
    ...options,
    controls: options.controls ?? Boolean(children),
  });
  React.useEffect(() => {
    const target = host.current;
    const destroy =
      target && mountPlayer(target, JSON.parse(settings), frames => onLoad.current?.(frames), previewFile);
    return () => {
      destroy?.();
    };
  }, [settings, previewFile]);
  return (
    <div style={style}>
      <div ref={host} />
    </div>
  );
}

// The UI kit expresses controls as a child of Player. Player creates the controls.
export function Controls() {
  return null;
}

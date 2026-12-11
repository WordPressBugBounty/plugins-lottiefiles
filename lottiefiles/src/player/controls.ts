/**
 * Copyright 2026 Design Barn Inc.
 */

import type { DotLottie } from '@lottiefiles/dotlottie-web';

// The viewer's Play, Pause and Loop icons, plus a matching Stop. Credits are in readme.txt.
const icons = {
  Play: 'M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z',
  Pause:
    'M144 479H48c-26.5 0-48-21.5-48-48V79c0-26.5 21.5-48 48-48h96c26.5 0 48 21.5 48 48v352c0 26.5-21.5 48-48 48zm304-48V79c0-26.5-21.5-48-48-48h-96c-26.5 0-48 21.5-48 48v352c0 26.5 21.5 48 48 48h96c26.5 0 48-21.5 48-48z',
  Stop: 'M400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48z',
  Loop: 'M2 5h10v3l4-4-4-4v3h-12v6h2zM14 11h-10v-3l-4 4 4 4v-3h12v-6h-2z',
};

type Icon = keyof typeof icons;

export function mountControls(host: HTMLElement, player: DotLottie, signal: AbortSignal) {
  const doc = host.ownerDocument;
  const bar = doc.createElement('div');

  bar.className = 'lottiefiles-player-controls';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Animation controls');

  function button(label: Icon) {
    const control = doc.createElement('button');

    control.type = 'button';
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');

    svg.setAttribute('viewBox', label === 'Loop' ? '0 0 16 16' : '0 0 448 512');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = doc.createElementNS(svg.namespaceURI, 'path');

    svg.appendChild(path);
    control.appendChild(svg);
    bar.appendChild(control);

    const setIcon = (icon: Icon) => {
      path.setAttribute('d', icons[icon]);
      control.setAttribute('aria-label', icon);
      control.title = icon;
    };

    setIcon(label);

    return { control, setIcon };
  }

  const play = button('Play');
  const stop = button('Stop');
  const seek = doc.createElement('input');

  seek.type = 'range';
  seek.min = '0';
  seek.max = '0';
  seek.value = '0';
  seek.setAttribute('aria-label', 'Animation frame');
  bar.appendChild(seek);
  const loop = button('Loop');

  function syncButtons() {
    play.setIcon(player.isPlaying ? 'Pause' : 'Play');
    loop.control.setAttribute('aria-pressed', String(player.loop));
  }
  function syncFrame() {
    seek.valueAsNumber = Math.round(player.currentFrame);
    const lastFrame = Number(seek.max);
    const progress = lastFrame > 0 ? (100 * seek.valueAsNumber) / lastFrame : 0;

    seek.style.setProperty('--lottiefiles-progress', `${progress}%`);
  }
  play.control.addEventListener('click', () => (player.isPlaying ? player.pause() : player.play()), { signal });
  stop.control.addEventListener('click', () => player.stop(), { signal });
  loop.control.addEventListener(
    'click',
    () => {
      player.setLoop(!player.loop);
      syncButtons();
    },
    { signal },
  );
  player.addEventListener('load', () => {
    seek.max = String(Math.max(0, player.totalFrames - 1));
    syncFrame();
    syncButtons();
  });
  player.addEventListener('play', syncButtons);
  player.addEventListener('pause', syncButtons);
  player.addEventListener('stop', syncButtons);
  player.addEventListener('complete', syncButtons);
  player.addEventListener('frame', syncFrame);
  seek.addEventListener(
    'input',
    () => {
      const frame = seek.valueAsNumber;

      player.pause();
      player.setFrame(frame);
    },
    { signal },
  );
  syncButtons();
  host.appendChild(bar);
}

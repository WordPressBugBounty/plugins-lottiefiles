import { DotLottie } from '@lottiefiles/dotlottie-web';
import wasmUrl from '../vendor/dotlottie/dotlottie-player.wasm';
import { mountControls } from './controls';

DotLottie.setWasmUrl(wasmUrl);

export interface PlaybackOptions {
  autoplay?: unknown;
  background?: unknown;
  contentAlign?: unknown;
  controls?: unknown;
  direction?: unknown;
  forceflag?: unknown;
  framesend?: unknown;
  framesstart?: unknown;
  height?: unknown;
  interactivitymode?: unknown;
  interactivitytype?: unknown;
  jsonSrc?: unknown;
  loop?: unknown;
  loopHack?: unknown;
  mode?: unknown;
  speed?: unknown;
  src?: unknown;
  visibilityend?: unknown;
  visibilitystart?: unknown;
  width?: unknown;
}

export function playbackFlags(options: PlaybackOptions) {
  let flags = options;
  if (typeof options.loopHack === 'string') {
    try {
      flags = { ...options, ...JSON.parse(options.loopHack) };
    } catch {
      // Old or incomplete blocks can still use the individual boolean attributes.
    }
  }
  return {
    controls: flags.controls !== false && flags.controls !== null,
    loop: flags.loop !== false && flags.loop !== null,
    autoplay: flags.autoplay !== false && flags.autoplay !== null,
  };
}

function source(value: unknown, base: string) {
  if (value && typeof value === 'object' && 'layers' in value) return { data: JSON.stringify(value) };
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const text = value.trim();
    if (text.startsWith('{')) {
      const animation = JSON.parse(text);
      return Array.isArray(animation?.layers) ? { data: text } : null;
    }
    const url = new window.URL(text, base);
    return ['https:', 'http:'].includes(url.protocol) ? { src: url.href } : null;
  } catch {
    return null;
  }
}

function dimension(value: unknown) {
  const size = String(value ?? '300px');
  return /^\d+(\.\d+)?$/u.test(size) ? size + 'px' : size;
}

function playbackMode({ mode, direction }: PlaybackOptions) {
  const reverse = Number(direction) === -1;
  if (mode === 'bounce') return reverse ? 'reverse-bounce' : 'bounce';
  return reverse ? 'reverse' : 'forward';
}

export function mountPlayer(
  host: HTMLElement,
  options: PlaybackOptions,
  onLoad?: (frames: number) => void,
  previewFile?: File,
) {
  const doc = host.ownerDocument;
  const view = doc.defaultView ?? window;
  const previewUrl = previewFile ? window.URL.createObjectURL(previewFile) : null;
  const input = previewUrl
    ? { src: previewUrl }
    : source(options.jsonSrc, doc.baseURI) ?? source(options.src, doc.baseURI);
  const message = () => {
    const status = doc.createElement('span');
    status.setAttribute('role', 'status');
    status.textContent = 'Animation could not be loaded.';
    host.replaceChildren(status);
  };
  if (!input) {
    message();
    return () => host.replaceChildren();
  }

  host.style.width = dimension(options.width);
  host.style.maxWidth = '100%';
  host.style.backgroundColor = String(options.background ?? 'transparent');
  host.style.marginLeft = options.contentAlign === 'left' ? '0' : 'auto';
  host.style.marginRight = options.contentAlign === 'right' ? '0' : 'auto';

  // The renderer checks the constructor from its own window. WordPress may adopt
  // this canvas into the block editor iframe when we append it to the host.
  const canvas = document.createElement('canvas');
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = dimension(options.height);
  host.replaceChildren(canvas);
  const flags = playbackFlags(options);
  const mode = options.interactivitymode ?? 'none';
  const action = options.interactivitytype;
  // Pass playback settings explicitly. Block animations must not start archive state machines or their actions.
  const player = new DotLottie({
    canvas,
    ...input,
    loop: flags.loop,
    autoplay: mode === 'none' ? flags.autoplay : options.forceflag === true,
    speed: Math.max(0, Number(options.speed ?? 1)),
    mode: playbackMode(options),
  });
  const listeners = new view.AbortController();
  const listen = (target: EventTarget, name: string, handler: EventListener) =>
    target.addEventListener(name, handler, { signal: listeners.signal });
  const toggle = () => (player.isPlaying ? player.pause() : player.play());
  if (mode === 'cursor') {
    if (action === 'click' || action === 'toggle') {
      canvas.tabIndex = 0;
      canvas.setAttribute('role', 'button');
      canvas.setAttribute('aria-label', action === 'click' ? 'Play animation' : 'Toggle animation playback');
      const activate = () => {
        if (action === 'toggle') toggle();
        else {
          player.stop();
          player.play();
        }
      };
      listen(canvas, 'click', activate);
      listen(canvas, 'keydown', event => {
        const key = (event as KeyboardEvent).key;
        if (key === 'Enter' || key === ' ') {
          event.preventDefault();
          activate();
        }
      });
    } else if (action === 'hold' || action === 'pauseHold') {
      listen(canvas, 'pointerenter', () => player.play());
      listen(canvas, 'pointerleave', () => (action === 'hold' ? player.stop() : player.pause()));
    }
  }
  if (mode === 'scroll' && action !== 'none') {
    let inRange = false;
    const update = () => {
      if (!player.totalFrames) return;
      const rect = canvas.getBoundingClientRect();
      const position = (view.innerHeight - rect.top) / (view.innerHeight + rect.height);
      const start = Number(options.visibilitystart ?? 0);
      const end = Number(options.visibilityend ?? 1);
      const first = Math.max(0, Number(options.framesstart ?? 0));
      const last = Math.min(player.totalFrames - 1, Number(options.framesend ?? player.totalFrames - 1));
      const progress = Math.max(0, Math.min(1, (position - start) / (end - start || 1)));
      const visible = position >= start && position <= end;
      if (action === 'seek') player.setFrame(first + Math.round(progress * (last - first)));
      else if (visible && !inRange) {
        if (action === 'stop') {
          player.pause();
          player.setFrame(first);
        } else {
          player.setSegment(first, last);
          player.setLoop(action === 'loop');
          player.play();
        }
      } else if (!visible && inRange) player.pause();
      inRange = visible;
    };
    listen(view, 'scroll', update);
    listen(view, 'resize', update);
    player.addEventListener('load', update);
  }
  if (flags.controls) mountControls(host, player, listeners.signal);
  player.addEventListener('load', () => onLoad?.(player.totalFrames));
  player.addEventListener('loadError', message);
  return () => {
    listeners.abort();
    player.destroy();
    if (previewUrl) window.URL.revokeObjectURL(previewUrl);
    host.replaceChildren();
  };
}

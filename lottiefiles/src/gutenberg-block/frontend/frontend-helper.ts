import { mountPlayer } from '../../player/mount';

declare global {
  interface Window {
    lottieFilesMounts?: string[];
  }
}

// WordPress supplies a unique ID for every rendered block, including duplicates.
function mountBlocks(): void {
  if (!Array.isArray(window.lottieFilesMounts)) return;
  window.lottieFilesMounts.splice(0).forEach(id => {
    const host = document.getElementById(id);
    if (host?.dataset.lottiefiles) {
      const options = JSON.parse(host.dataset.lottiefiles);
      if (host.parentElement) host.parentElement.style.backgroundColor = options.background ?? '';
      mountPlayer(host, options);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountBlocks, { once: true });
} else {
  mountBlocks();
}

(() => {
  const match = /^\/invite\/([A-Za-z0-9_-]{43})$/u.exec(window.location.pathname);
  const open = document.getElementById('open-invitation');
  const handoff = document.getElementById('invitation-handoff');
  if (!match || !open || !handoff) return;

  // Desktop and unrecognized browsers keep both downloads and no native action.
  const android = /Android/i.test(navigator.userAgent) || navigator.userAgentData?.platform === 'Android';
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(navigator.platform) && navigator.maxTouchPoints > 1);
  if (!android && !ios) return;

  const store = android ? 'android' : 'ios';
  for (const badge of document.querySelectorAll('[data-store]')) {
    badge.hidden = badge.dataset.store !== store;
  }
  open.href = `exp+mt-client://invite/${match[1]}`;
  handoff.hidden = false;
})();

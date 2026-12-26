(() => {
  const match = /^\/invite\/([A-Za-z0-9_-]{43})$/u.exec(window.location.pathname);
  const open = document.getElementById('open-invitation');
  if (!match || !open) return;
  open.href = `exp+mt-client://invite/${match[1]}`;
  open.hidden = false;
})();

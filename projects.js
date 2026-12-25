const tiles = document.querySelectorAll('[data-project]');
function openProject(tile) {
  const dialog = document.getElementById(tile.dataset.project);
  if (dialog && !dialog.open) { dialog.showModal(); dialog.scrollTop = 0; }
}
for (const tile of tiles) {
  const dialog = document.getElementById(tile.dataset.project);
  tile.addEventListener('click', () => openProject(tile));
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => tile.focus({preventScroll:true}));
}
const selected = document.getElementById(location.hash.slice(1));
if (selected?.matches('[data-project]')) openProject(selected);

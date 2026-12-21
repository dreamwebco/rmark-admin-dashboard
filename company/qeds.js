/* Company QED pages — local form feedback and page navigation only. */
(() => {
  const toast = document.getElementById('toast');
  let toastTimer;
  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  const editMorgan = document.getElementById('editMorgan');
  if (editMorgan) editMorgan.addEventListener('click', () => {
    document.getElementById('qedDetails')?.scrollIntoView({behavior:'smooth',block:'start'});
    document.getElementById('editIndicator').textContent = 'Editing active QED';
    notify('Morgan Ellis’ active QED record is ready to edit.');
  });
  document.getElementById('viewCasey')?.addEventListener('click', () => notify('Casey Morgan’s ended QED is retained in company history.'));
  document.getElementById('saveQed')?.addEventListener('click', () => notify('QED changes saved. This is a prototype preview.'));
  document.getElementById('manageQedForm')?.addEventListener('submit', event => {
    event.preventDefault();
    notify('QED submitted for review. This is a prototype preview.');
  });
  document.getElementById('saveNewQed')?.addEventListener('click', () => notify('New QED saved. This is a prototype preview.'));
  document.getElementById('addQedForm')?.addEventListener('submit', event => {
    event.preventDefault();
    notify('New QED submitted for review. This is a prototype preview.');
  });
})();
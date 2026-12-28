(() => {
  const accessCode = 'A7F3K9Q2';
  const accessSessionKey = 'albane-theo-access';
  const accessGate = document.querySelector('[data-access-gate]');
  const accessForm = document.querySelector('[data-access-form]');
  const accessInput = document.querySelector('#access-code');
  const accessError = document.querySelector('[data-access-error]');

  if (accessGate && accessForm && accessInput) {
    const unlock = () => {
      document.body.classList.remove('access-locked');
      accessGate.hidden = true;
    };

    let hasAccess = false;
    try {
      hasAccess = window.sessionStorage.getItem(accessSessionKey) === 'granted';
    } catch (error) {
      hasAccess = false;
    }

    if (hasAccess) {
      unlock();
    } else {
      window.requestAnimationFrame(() => accessInput.focus());

      accessForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (accessInput.value.trim().toUpperCase() === accessCode) {
          try {
            window.sessionStorage.setItem(accessSessionKey, 'granted');
          } catch (error) {
            // L’accès reste valide pour la page courante si le stockage est bloqué.
          }
          accessInput.value = '';
          if (accessError) {
            accessError.hidden = true;
          }
          unlock();
        } else {
          if (accessError) {
            accessError.hidden = false;
          }
          accessInput.select();
        }
      });
    }
  }

  const privatePhotos = document.querySelector('[data-private-photos]');
  const params = new URLSearchParams(window.location.search);

  // L’album reste absent de la page visible. Ajoutez ?photos=1 à l’URL
  // pour le rendre accessible, puis remplacez son lien dans index.html.
  if (privatePhotos && params.get('photos') === '1') {
    privatePhotos.hidden = false;

    if (window.location.hash === '#photos-invites') {
      window.requestAnimationFrame(() => {
        privatePhotos.scrollIntoView({ block: 'start' });
      });
    }
  }
})();

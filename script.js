(() => {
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

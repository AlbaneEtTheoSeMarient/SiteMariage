# Albane & Théo — site de mariage

Site statique en une page, adapté aux smartphones et prêt pour GitHub Pages.

## Voir le site

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur local :

```sh
python3 -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

## Personnalisation

- Les textes et les liens sont dans `index.html`.
- Les styles sont dans `styles.css`.
- Remplacer les fichiers SVG dans `assets/images/` par les vraies photos, en conservant leurs noms ou en mettant à jour les chemins dans le HTML. Les placeholders sont explicitement nommés `photo-*-placeholder.svg`.
- Le dress code et les cadeaux sont des zones à compléter dans `index.html`.
- Les cartes utilisent des recherches Google Maps ; les adresses exactes pourront être précisées dans les liens.

### Lien vers les photos privé

La section `photos-invites` reste masquée par défaut. Pour l’afficher, utiliser une URL de la forme :

```text
https://VOTRE-SITE.fr/?photos=1#photos-invites
```

Remplacer ensuite `https://example.com/photos-albane-theo` dans `index.html` par l’adresse de l’album. Ce mécanisme rend le lien discret, mais ne constitue pas une protection d’accès : ne pas y placer d’informations confidentielles.

## GitHub Pages

Le workflow `.github/workflows/pages.yml` publie le dossier à chaque push sur `main`.

1. Pousser le projet sur GitHub.
2. Dans le dépôt GitHub, ouvrir **Settings → Pages**.
3. Sous **Build and deployment**, choisir **GitHub Actions** comme source.
4. Pousser une première fois sur `main` pour lancer la publication.

Le site ne sera pas déployé automatiquement tant que ces étapes de publication ne sont pas réalisées.

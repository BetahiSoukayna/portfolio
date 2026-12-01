# Portfolio de Soukayna Betahi (HTML + assistant IA)

Un site en **HTML / CSS / JavaScript simple**, sans framework ni installation compliquée.
**Tout le contenu se change dans un seul fichier : `public/content.js`.**

## 1. Où modifier quoi

| Je veux changer… | Fichier | Où |
|---|---|---|
| Un texte, un projet, une activité, une compétence | `public/content.js` | le bloc correspondant |
| **Ma photo** | `public/images/` + `content.js` | `profile.photo: "images/Ophoto.jpg"` |
| Une image de projet ou d'activité | `public/images/` + `content.js` | `images: ["images/cri1.png", ...]` |
| Mon CV | `public/cv.pdf` | remplacer le fichier (même nom) |
| Mes liens GitHub / LinkedIn / email | `public/content.js` | bloc `profile` |
| Les couleurs du site | `public/css/style.css` | variables en haut (`--accent`, `--accent-2`…) |
| Les questions proposées dans le chat | `public/content.js` | `chat.suggestions` |

### Changer une image (le cas le plus fréquent)
1. Copie la nouvelle image dans `public/images/` (ou `public/images/events/`).
2. Dans `content.js`, remplace son chemin. Exemple :
   `images: ["images/cri1.png", "images/cri2.png"]`
3. Enregistre. C'est tout. (Respecte les majuscules et l'extension : `1.jpg` n'est pas `1.JPG`.)
4. Garde les images légères (idéalement moins de 500 Ko).

### Ajouter un projet
Copie un bloc `{ id: "...", title: "...", ... }` dans la liste `projects`, change l'`id` (sans espaces), le texte, les images. Mets une virgule entre deux blocs.
- `imageFit` : `"contain"` (capture entière), `"cover"` (image recadrée), `"phones"` (écrans de téléphone côte à côte).
- `video` : colle un lien YouTube pour afficher un bouton « Voir la démo vidéo ».
- `github` : laisse `""` si le dépôt est privé (sinon le bouton mène à une page 404).
- Pour masquer un projet sans le supprimer : ajoute `hidden: true,`.

### Ajouter une activité
Même principe dans la liste `activities`. `type` peut être `hackathon`, `event`, `orientation` ou `formation`.

> **L'assistant IA lit aussi `content.js`** : quand tu modifies un projet ou une activité, il l'apprend automatiquement (après le prochain déploiement).

## 2. Tester sur ton PC
1. Installe Node.js (version 18 ou plus).
2. Copie `.env.example` en `.env.local` et écris ta clé : `GROQ_API_KEY=ta_clé`
3. Dans le dossier du projet : `node server.js`
4. Ouvre http://localhost:3000

(Sans clé, le site fonctionne : seul le chat répondra « indisponible ».)

## 3. Mettre en ligne (Vercel)
1. Envoie le dossier sur GitHub (`git add .`, `git commit`, `git push`). Ton fichier `.env.local` n'est **pas** envoyé (il est ignoré par `.gitignore`).
2. Sur vercel.com : **Add New → Project**, choisis le dépôt. *Framework Preset* : **Other**. Ne change rien d'autre.
3. Avant de cliquer sur Deploy : **Environment Variables** → ajoute `GROQ_API_KEY` (ta clé Groq).
4. **Deploy**. À chaque `git push`, le site se met à jour tout seul.

## 4. Structure
```
public/            → le site (ce qui est visible)
  index.html       → la structure de la page
  content.js       → TON CONTENU  (à modifier)
  css/style.css    → le design
  js/app.js        → affichage du contenu, fiches détaillées, animations
  js/chat.js       → le mini chat
  images/, cv.pdf
api/chat.js        → fonction serveur : appelle Groq avec ta clé secrète
api/_lib.js        → règles de style, sélection des informations pour le chat
server.js          → serveur de test local (inutile sur Vercel)
vercel.json        → configuration Vercel
```

## 5. Limites du chat gratuit
Le plan gratuit de Groq limite le nombre de requêtes et de « tokens » par minute et par jour. Le chat n'envoie au modèle que les informations utiles à chaque question pour rester économe. Si la limite est atteinte, il affiche un message poli avec ton email.

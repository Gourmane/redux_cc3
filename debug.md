# Exercice : Application de Gestion de Vidéos (React + Redux)

## Contexte
Vous devez créer une application React permettant de gérer une liste de vidéos. L'application utilise **React Router** pour la navigation et **Redux** pour la gestion d'état global.

---

## Partie 1 : Configuration de Redux (25 points)

### 1.1 Créer le Store
- Créer un store Redux avec `configureStore` ou `createStore`
- Configurer le middleware Redux DevTools pour le débogage

### 1.2 Créer le Reducer
**State initial :**
```javascript
{
  video: [
    {id: 1, titre: 'lolo', url: 'kkkk', image: 'mfllfoppf'},
    {id: 2, titre: 'lolo', url: 'kkkk', image: 'mfllfoppf'}
  ]
}
```

**Actions à gérer :**
- `ADD_VIDEO` : Ajouter une nouvelle vidéo à la liste
- `DEL_VIDEO` : Supprimer une vidéo par son ID

### 1.3 Créer les Action Creators
Créer deux fonctions :
- `addVideoAction(video)` : Retourne une action avec type `ADD_VIDEO` et la vidéo comme payload
- `delVideoAction(id)` : Retourne une action avec type `DEL_VIDEO` et l'ID comme payload

---

## Partie 2 : Composants React (45 points)

### 2.1 Composant VideoList (15 points)
**Objectif :** Afficher toutes les vidéos sous forme de tableau

**Fonctionnalités requises :**
1. Récupérer la liste des vidéos depuis le store Redux avec `useSelector`
2. Afficher un tableau HTML avec les colonnes : ID, TITRE, URL, IMAGE, ACTION
3. Pour chaque vidéo :
   - L'ID doit être un lien cliquable vers `/videoDetails/:id`
   - Afficher toutes les informations de la vidéo
   - Ajouter un bouton "Supprimer" qui déclenche l'action `DEL_VIDEO`
4. Utiliser `useDispatch` pour supprimer une vidéo

**Compétences évaluées :**
- Utilisation de `useSelector` et `useDispatch`
- Mapping sur un tableau
- Navigation avec React Router (`Link`)
- Gestion des événements

---

### 2.2 Composant VideoForm (15 points)
**Objectif :** Formulaire d'ajout d'une nouvelle vidéo

**Fonctionnalités requises :**
1. Gérer un état local pour le formulaire avec `useState` :
   ```javascript
   {id: '', titre: '', url: '', image: ''}
   ```
2. Créer une fonction `handleChange` qui met à jour le state en fonction du champ modifié (utiliser `e.target.name` et `e.target.value`)
3. Créer une fonction `handleAdd` qui :
   - Récupère la taille actuelle de la liste pour générer un nouvel ID
   - Dispatch l'action `ADD_VIDEO` avec la nouvelle vidéo
   - Redirige vers la page d'accueil (`/`)
   - Réinitialise le formulaire
4. Utiliser `useNavigate` pour la redirection
5. Créer un formulaire avec 3 champs (titre, url, image) et un bouton "Ajouter"

**Compétences évaluées :**
- Gestion des formulaires contrôlés
- Utilisation de `useState` et `useDispatch`
- Navigation programmatique avec `useNavigate`
- Génération d'ID dynamique

---

### 2.3 Composant VideoDetails (15 points)
**Objectif :** Afficher les détails d'une vidéo spécifique

**Fonctionnalités requises :**
1. Récupérer l'ID de la vidéo depuis l'URL avec `useParams`
2. Récupérer la liste des vidéos depuis le store Redux
3. Trouver la vidéo correspondante avec `Array.find()`
4. **Gestion d'erreur IMPORTANTE :** Vérifier si la vidéo existe avant d'afficher ses propriétés
5. Afficher : id, titre, url, image
6. Ajouter un lien "Retour" vers la page d'accueil

**Compétences évaluées :**
- Utilisation de `useParams` pour les paramètres d'URL
- Recherche dans un tableau
- Gestion des cas où la donnée n'existe pas
- Navigation avec `Link`

---

## Partie 3 : Routing (15 points)

### Configurer React Router dans App.js
**Routes à définir :**
1. `/` → Affiche `VideoList`
2. `/add` → Affiche `VideoForm`  
3. `/videoDetails/:id` → Affiche `VideoDetails`

**Navigation :**
- Ajouter deux liens de navigation permanents : "Home" et "ADD VIDEO"
- Utiliser `BrowserRouter`, `Routes`, `Route`, et `Link`

---

## Partie 4 : Gestion des Erreurs Courantes (15 points)

### Erreurs à éviter :

1. **TypeError: Cannot read properties of undefined (reading 'id')**
   - Toujours vérifier si la vidéo existe avant d'accéder à ses propriétés
   - Solution : `if (!video) return <div>Vidéo non trouvée</div>;`

2. **Le bouton ne fonctionne pas**
   - Erreur : `onClick={()=>handlAdd}` (retourne la fonction sans l'appeler)
   - Correction : `onClick={handlAdd}` ou `onClick={()=>handlAdd()}`

3. **Faute de frappe dans les hooks**
   - `navigete` → `navigate`
   - Attention à l'orthographe des noms de variables

4. **Comparaison faible vs stricte**
   - Toujours utiliser `===` et `!==` au lieu de `==` et `!=`

---

## Structure des Fichiers Attendue

```
src/
├── components/
│   ├── VideoList.js
│   ├── VideoForm.js
│   └── VideoDetails.js
├── config/
│   ├── store.js
│   ├── reducer.js
│   └── actionCreatore.js
├── App.js
└── index.js
```

---

## Critères d'Évaluation

| Critère | Points |
|---------|--------|
| Store Redux configuré correctement | 10 |
| Reducer avec actions ADD_VIDEO et DEL_VIDEO | 15 |
| Action Creators fonctionnels | 10 |
| VideoList affiche correctement les données | 15 |
| VideoForm ajoute une vidéo et redirige | 15 |
| VideoDetails gère les paramètres d'URL et les erreurs | 15 |
| Routing configuré correctement | 15 |
| Code propre et sans erreurs évidentes | 5 |
| **Total** | **100** |

---

## Conseils pour Réussir

1. **Commencez par Redux** : Configurez d'abord le store, le reducer et les actions
2. **Testez au fur et à mesure** : Vérifiez que chaque composant fonctionne avant de passer au suivant
3. **Utilisez Redux DevTools** : C'est indispensable pour voir les actions dispatchées
4. **Gérez les cas limites** : Que se passe-t-il si la liste est vide ? Si l'ID n'existe pas ?
5. **Vérifiez la console** : Les erreurs JavaScript y sont affichées

# 🎵 Configuration de l'API Spotify pour MusicMood

Ce guide vous explique comment obtenir vos credentials Spotify et configurer l'application.

---

## 📋 Prérequis

- Un compte Spotify (gratuit ou premium)
- Accès à internet

---

## 🔑 Étape 1 : Créer une Application Spotify

1. **Accédez au Dashboard Spotify for Developers**
   - Ouvrez : https://developer.spotify.com/dashboard
   - Connectez-vous avec votre compte Spotify

2. **Créez une nouvelle application**
   - Cliquez sur le bouton **"Create app"** (ou "Créer une application")

3. **Remplissez le formulaire**
   - **App name** : `MusicMood`
   - **App description** : `Application de recommandation de playlists basée sur l'humeur de l'utilisateur`
   - **Website** : `http://localhost:8080` (ou laissez vide)
   - **Redirect URI** : `http://localhost:8080/callback` (ou laissez vide pour l'instant)
   - **Which API/SDKs are you planning to use?** : Cochez **"Web API"**

4. **Acceptez les conditions**
   - Cochez la case "I understand and agree with Spotify's Developer Terms of Service and Design Guidelines"
   - Cliquez sur **"Save"** ou **"Create"**

5. **Récupérez vos credentials**
   - Une fois l'application créée, cliquez sur **"Settings"**
   - Vous verrez deux informations importantes :
     - **Client ID** : Une chaîne de caractères (ex: `a1b2c3d4e5f6g7h8i9j0`)
     - **Client Secret** : Cliquez sur **"View client secret"** pour l'afficher

---

## ⚙️ Étape 2 : Configurer l'Application Backend

1. **Ouvrez le fichier de configuration**
   ```
   backend/src/main/resources/application.properties
   ```

2. **Remplacez les placeholders par vos credentials**

   Trouvez ces lignes :
   ```properties
   spotify.client.id=YOUR_CLIENT_ID_HERE
   spotify.client.secret=YOUR_CLIENT_SECRET_HERE
   ```

   Remplacez par vos vraies valeurs :
   ```properties
   spotify.client.id=a1b2c3d4e5f6g7h8i9j0
   spotify.client.secret=x1y2z3a4b5c6d7e8f9g0
   ```

3. **Sauvegardez le fichier**

---

## 🚀 Étape 3 : Lancer l'Application

### Démarrer le Backend (Spring Boot)

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Vous devriez voir dans les logs :
```
✅ Spotify API authentifiée avec succès !
Token expire dans : 3600 secondes
```

### Démarrer le Frontend (React)

Dans un autre terminal :
```bash
cd frontend
npm install
npm run dev
```

---

## ✅ Vérifier que tout fonctionne

1. Ouvrez votre navigateur sur `http://localhost:5173`
2. Entrez une humeur (par exemple : "Je me sens joyeux et plein d'énergie")
3. Cliquez sur "Trouver ma playlist"
4. Vous devriez voir une playlist Spotify recommandée

**Dans les logs du backend**, vous devriez voir :
```
✅ Playlist trouvée via API Spotify : Happy Hits!
```

Si vous voyez :
```
🔄 Utilisation de la playlist de fallback : Happy Hits
```

Cela signifie que l'API n'a pas pu se connecter. Vérifiez vos credentials.

---

## 🔧 Troubleshooting

### Erreur : "Invalid client credentials"

**Problème** : Les credentials sont incorrects

**Solution** :
1. Vérifiez que vous avez bien copié le Client ID et Client Secret depuis le Dashboard Spotify
2. Assurez-vous qu'il n'y a pas d'espaces avant ou après les valeurs
3. Vérifiez que vous avez sauvegardé `application.properties`
4. Redémarrez le backend

### Erreur : "The access token expired"

**Problème** : Le token d'accès a expiré (après 1 heure)

**Solution** :
- Cette erreur est normale après 1 heure d'utilisation
- **Pour l'instant**, il faut redémarrer le backend pour obtenir un nouveau token
- **Amélioration future** : Implémenter un système de rafraîchissement automatique du token

### Aucune playlist trouvée

**Problème** : L'API Spotify ne trouve pas de résultats

**Solution** :
- L'application utilise automatiquement une playlist de fallback
- Cela n'affecte pas l'expérience utilisateur
- Vous pouvez modifier les requêtes de recherche dans `SpotifyService.java` (ligne 58-63)

---

## 📊 Limitations de l'API Gratuite

L'API Spotify gratuite a les limitations suivantes :

- ✅ **Recherche de playlists** : Illimitée
- ✅ **Métadonnées** : Accès complet aux informations des playlists
- ✅ **Recommandations** : Accès à l'algorithme de recommandation
- ⚠️ **Rate limit** : 180 requêtes par minute (largement suffisant pour cette application)
- ❌ **Lecture de musique** : Nécessite Spotify Premium pour l'utilisateur final

**Note** : Pour notre cas d'usage (recherche et affichage de playlists), l'API gratuite est parfaite !

---

## 🔒 Sécurité

**⚠️ IMPORTANT** :

- **Ne committez JAMAIS vos credentials dans Git**
- Ajoutez `application.properties` à `.gitignore` si vous partagez votre code
- Pour la production, utilisez des variables d'environnement :
  ```bash
  export SPOTIFY_CLIENT_ID=votre_client_id
  export SPOTIFY_CLIENT_SECRET=votre_client_secret
  ```

---

## 🎯 Prochaines Améliorations

1. **Rafraîchissement automatique du token** : Implémenter un système qui renouvelle le token toutes les heures
2. **Cache des résultats** : Stocker les playlists fréquemment utilisées
3. **Recommandations personnalisées** : Utiliser l'endpoint `/recommendations` avec Audio Features (valence, energy, etc.)
4. **Gestion multi-utilisateurs** : Implémenter le flux "Authorization Code" pour accéder aux données personnelles des utilisateurs

---

## 📚 Ressources

- [Spotify for Developers - Documentation](https://developer.spotify.com/documentation/web-api)
- [spotify-web-api-java - GitHub](https://github.com/spotify-web-api-java/spotify-web-api-java)
- [Guide d'authentification Spotify](https://developer.spotify.com/documentation/web-api/concepts/authorization)

---

**Besoin d'aide ?** Ouvrez une issue sur le repo ou consultez la documentation Spotify.

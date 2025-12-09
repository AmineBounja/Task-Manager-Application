# Diagramme de Cas d'Utilisation - Task Manager

## Diagramme Global

```mermaid
graph TB
    subgraph "Système Task Manager"
        UC1[S'inscrire]
        UC2[Se connecter]
        UC3[Se déconnecter]
        UC4[Créer une tâche]
        UC5[Consulter ses tâches]
        UC6[Modifier une tâche]
        UC7[Supprimer une tâche]
        UC8[Filtrer les tâches par statut]
        UC9[Filtrer les tâches par priorité]
        UC10[Consulter le dashboard]
        UC11[Voir les statistiques]
    end
    
    User([Utilisateur])
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    User --> UC7
    User --> UC8
    User --> UC9
    User --> UC10
    User --> UC11
    
    UC10 -.include.-> UC11
    UC5 -.include.-> UC8
    UC5 -.include.-> UC9
    UC6 -.require.-> UC2
    UC7 -.require.-> UC2
    UC4 -.require.-> UC2
```

## Description Détaillée des Cas d'Utilisation

### UC1: S'inscrire

**Acteur principal**: Utilisateur non inscrit

**Préconditions**: 
- L'utilisateur n'a pas encore de compte
- L'application backend est accessible

**Scénario principal**:
1. L'utilisateur accède à la page d'inscription
2. L'utilisateur remplit le formulaire (username, email, password)
3. Le système valide les données (format email, longueur mot de passe, etc.)
4. Le système vérifie l'unicité du username et de l'email
5. Le système encode le mot de passe (BCrypt)
6. Le système crée le compte utilisateur
7. Le système génère un token JWT
8. Le système connecte automatiquement l'utilisateur
9. L'utilisateur est redirigé vers le dashboard

**Scénarios alternatifs**:
- 4a. Username déjà utilisé → Message d'erreur
- 4b. Email déjà utilisé → Message d'erreur
- 3a. Données invalides → Messages de validation

**Postconditions**:
- Un nouveau compte utilisateur est créé
- L'utilisateur est authentifié avec un token JWT

---

### UC2: Se connecter

**Acteur principal**: Utilisateur inscrit

**Préconditions**: 
- L'utilisateur a un compte existant
- L'utilisateur n'est pas déjà connecté

**Scénario principal**:
1. L'utilisateur accède à la page de connexion
2. L'utilisateur saisit son username et mot de passe
3. Le système valide les credentials
4. Le système génère un token JWT
5. Le token est stocké côté client (localStorage)
6. L'utilisateur est redirigé vers le dashboard

**Scénarios alternatifs**:
- 3a. Credentials invalides → Message d'erreur "Nom d'utilisateur ou mot de passe incorrect"
- 3b. Compte n'existe pas → Message d'erreur

**Postconditions**:
- L'utilisateur est authentifié
- Un token JWT valide est disponible pour les requêtes suivantes

---

### UC3: Se déconnecter

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté

**Scénario principal**:
1. L'utilisateur clique sur "Déconnexion" dans le menu
2. Le système supprime le token JWT du localStorage
3. Le système redirige vers la page de connexion

**Postconditions**:
- L'utilisateur n'est plus authentifié
- Le token JWT est supprimé

---

### UC4: Créer une tâche

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté
- L'utilisateur a un token JWT valide

**Scénario principal**:
1. L'utilisateur clique sur "Nouvelle tâche"
2. Le système affiche un formulaire de création
3. L'utilisateur remplit les champs:
   - Titre (obligatoire)
   - Description (optionnel)
   - Statut (À faire / En cours / Terminé)
   - Priorité (Basse / Moyenne / Haute)
4. L'utilisateur valide le formulaire
5. Le système valide les données
6. Le système crée la tâche et l'associe à l'utilisateur
7. Le système rafraîchit la liste des tâches
8. Un message de succès est affiché

**Scénarios alternatifs**:
- 5a. Titre manquant → Message de validation
- 5b. Token JWT expiré → Redirection vers login

**Postconditions**:
- Une nouvelle tâche est créée et visible dans la liste

---

### UC5: Consulter ses tâches

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté

**Scénario principal**:
1. L'utilisateur accède à la page "Tâches"
2. Le système récupère toutes les tâches de l'utilisateur
3. Le système affiche les tâches sous forme de cartes
4. Chaque carte affiche: titre, description, statut, priorité, date
5. Les tâches peuvent être filtrées et triées

**Extensions**:
- Include UC8: Filtrer par statut
- Include UC9: Filtrer par priorité

**Postconditions**:
- L'utilisateur visualise ses tâches

---

### UC6: Modifier une tâche

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté
- La tâche à modifier existe et appartient à l'utilisateur

**Scénario principal**:
1. L'utilisateur clique sur l'icône "Modifier" d'une tâche
2. Le système affiche le formulaire pré-rempli
3. L'utilisateur modifie les champs souhaités
4. L'utilisateur valide les modifications
5. Le système vérifie que la tâche appartient bien à l'utilisateur
6. Le système enregistre les modifications
7. Le système rafraîchit l'affichage
8. Un message de succès est affiché

**Scénarios alternatifs**:
- 5a. Tâche n'appartient pas à l'utilisateur → Erreur 404
- 5b. Données invalides → Messages de validation

**Postconditions**:
- La tâche est mise à jour avec les nouvelles informations

---

### UC7: Supprimer une tâche

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté
- La tâche à supprimer existe et appartient à l'utilisateur

**Scénario principal**:
1. L'utilisateur clique sur l'icône "Supprimer" d'une tâche
2. Le système affiche une demande de confirmation
3. L'utilisateur confirme la suppression
4. Le système vérifie que la tâche appartient bien à l'utilisateur
5. Le système supprime la tâche de la base de données
6. Le système met à jour l'affichage
7. Un message de succès est affiché

**Scénarios alternatifs**:
- 3a. L'utilisateur annule → Retour à la liste sans modification
- 4a. Tâche n'existe pas → Erreur 404

**Postconditions**:
- La tâche est définitivement supprimée

---

### UC8: Filtrer les tâches par statut

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur consulte la liste des tâches

**Scénario principal**:
1. L'utilisateur sélectionne un statut dans le filtre (À faire / En cours / Terminé / Tous)
2. Le système filtre les tâches selon le statut sélectionné
3. Le système affiche uniquement les tâches correspondantes

**Postconditions**:
- Seules les tâches avec le statut sélectionné sont affichées

---

### UC9: Filtrer les tâches par priorité

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur consulte la liste des tâches

**Scénario principal**:
1. L'utilisateur sélectionne une priorité dans le filtre (Basse / Moyenne / Haute / Toutes)
2. Le système filtre les tâches selon la priorité sélectionnée
3. Le système affiche uniquement les tâches correspondantes

**Note**: Les filtres par statut et priorité peuvent être combinés

**Postconditions**:
- Seules les tâches avec la priorité sélectionnée sont affichées

---

### UC10: Consulter le dashboard

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur est connecté

**Scénario principal**:
1. L'utilisateur accède au dashboard
2. Le système récupère toutes les tâches de l'utilisateur
3. Le système calcule les statistiques (include UC11)
4. Le système affiche les cartes de statistiques

**Extensions**:
- Include UC11: Voir les statistiques

**Postconditions**:
- Les statistiques sont affichées de manière visuelle

---

### UC11: Voir les statistiques

**Acteur principal**: Utilisateur connecté

**Préconditions**: 
- L'utilisateur a accédé au dashboard

**Scénario principal**:
1. Le système compte le nombre total de tâches
2. Le système compte les tâches par statut:
   - À faire
   - En cours
   - Terminées
3. Le système compte les tâches par priorité:
   - Basse
   - Moyenne
   - Haute
4. Le système affiche chaque statistique dans une carte colorée

**Postconditions**:
- L'utilisateur a une vue d'ensemble de ses tâches

---

## Acteurs

### Utilisateur
- **Type**: Acteur humain
- **Description**: Toute personne utilisant l'application pour gérer ses tâches
- **Rôles**: 
  - Créer un compte
  - S'authentifier
  - Gérer ses propres tâches
  - Consulter ses statistiques

## Relations entre Cas d'Utilisation

### Include (obligatoire)
- **Consulter le dashboard** include **Voir les statistiques**
- **Consulter ses tâches** include **Filtrer par statut**
- **Consulter ses tâches** include **Filtrer par priorité**

### Require (précondition)
- **Créer une tâche** require **Se connecter**
- **Modifier une tâche** require **Se connecter**
- **Supprimer une tâche** require **Se connecter**
- **Consulter ses tâches** require **Se connecter**
- **Consulter le dashboard** require **Se connecter**

## Matrice de Traçabilité

| Cas d'Utilisation | Authentification Requise | Composants Frontend | Endpoints Backend |
|-------------------|--------------------------|---------------------|-------------------|
| UC1: S'inscrire | ❌ | SignupComponent | POST /api/auth/signup |
| UC2: Se connecter | ❌ | LoginComponent | POST /api/auth/login |
| UC3: Se déconnecter | ✅ | NavbarComponent | - (côté client) |
| UC4: Créer une tâche | ✅ | TaskFormComponent | POST /api/tasks |
| UC5: Consulter ses tâches | ✅ | TaskListComponent | GET /api/tasks |
| UC6: Modifier une tâche | ✅ | TaskFormComponent | PUT /api/tasks/{id} |
| UC7: Supprimer une tâche | ✅ | TaskListComponent | DELETE /api/tasks/{id} |
| UC8: Filtrer par statut | ✅ | TaskListComponent | GET /api/tasks?status={status} |
| UC9: Filtrer par priorité | ✅ | TaskListComponent | GET /api/tasks?priority={priority} |
| UC10: Consulter le dashboard | ✅ | DashboardComponent | GET /api/tasks/statistics |
| UC11: Voir les statistiques | ✅ | DashboardComponent | GET /api/tasks/statistics |

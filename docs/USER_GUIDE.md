# Manuel Utilisateur - Task Manager

## Introduction

Bienvenue dans **Task Manager**, une application web moderne de gestion de tâches qui vous permet d'organiser efficacement votre travail avec un système de statuts et de priorités.

## Table des Matières

1. [Premiers pas](#premiers-pas)
2. [Inscription et Connexion](#inscription-et-connexion)
3. [Dashboard](#dashboard)
4. [Gestion des Tâches](#gestion-des-tâches)
5. [Filtrage des Tâches](#filtrage-des-tâches)
6. [Déconnexion](#déconnexion)
7. [FAQ](#faq)

---

## Premiers pas

### Accès à l'application

Ouvrez votre navigateur web et accédez à l'adresse : **http://localhost:4200**

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Edge, Safari)
- Une connexion Internet (pour les icônes et fonts)

---

## Inscription et Connexion

### Créer un Compte (Inscription)

1. Sur la page d'accueil, cliquez sur le lien **"S'inscrire"**
2. Remplissez le formulaire d'inscription:
   - **Nom d'utilisateur**: Minimum 3 caractères, doit être unique
   - **Email**: Une adresse email valide et unique
   - **Mot de passe**: Minimum 6 caractères
   - **Confirmer le mot de passe**: Doit correspondre au mot de passe

3. Cliquez sur le bouton **"S'inscrire"**
4. Si l'inscription réussit, vous êtes automatiquement connecté et redirigé vers le dashboard

### Se Connecter

1. Sur la page de connexion, entrez vos identifiants:
   - **Nom d'utilisateur**
   - **Mot de passe**

2. Cliquez sur **"Se connecter"**
3. Vous êtes redirigé vers le dashboard

**💡 Astuce**: Vous pouvez afficher/masquer le mot de passe en cliquant sur l'icône œil.

---

## Dashboard

Le dashboard est votre page d'accueil après connexion. Il affiche des statistiques visuelles sur vos tâches.

### Cartes de Statistiques

Le dashboard affiche 7 cartes colorées:

1. **Total des tâches** (violet)
   - Nombre total de tâches créées

2. **À faire** (orange)
   - Tâches avec le statut "TODO"

3. **En cours** (bleu)
   - Tâches avec le statut "IN_PROGRESS"

4. **Terminées** (vert)
   - Tâches avec le statut "DONE"

5. **Priorité haute** (rouge)
   - Tâches prioritaires

6. **Priorité moyenne** (jaune)
   - Tâches de priorité moyenne

7. **Priorité basse** (gris)
   - Tâches moins urgentes

Les statistiques se mettent à jour automatiquement lorsque vous créez, modifiez ou supprimez des tâches.

---

## Gestion des Tâches

### Accéder à la Liste des Tâches

Cliquez sur **"Tâches"** dans la barre de navigation en haut de la page.

### Créer une Nouvelle Tâche

1. Cliquez sur le bouton **"+ Nouvelle tâche"** en haut à droite
2. Une fenêtre de dialogue s'ouvre
3. Remplissez les champs:
   - **Titre** (obligatoire): Maximum 100 caractères
   - **Description** (optionnel): Maximum 500 caractères
   - **Statut**: Sélectionnez parmi:
     - À faire
     - En cours
     - Terminé
   - **Priorité**: Sélectionnez parmi:
     - Basse
     - Moyenne
     - Haute

4. Cliquez sur **"Créer"**
5. La tâche apparaît dans votre liste

### Modifier une Tâche

1. Sur une carte de tâche, cliquez sur l'icône **crayon** (🖉)
2. La fenêtre d'édition s'ouvre avec les informations actuelles
3. Modifiez les champs souhaités
4. Cliquez sur **"Modifier"**
5. Les changements sont enregistrés

### Supprimer une Tâche

1. Sur une carte de tâche, cliquez sur l'icône **poubelle** (🗑️) en rouge
2. Une confirmation vous est demandée
3. Cliquez sur **"OK"** pour confirmer
4. La tâche est définitivement supprimée

**⚠️ Attention**: La suppression est irréversible!

### Comprendre les Cartes de Tâches

Chaque tâche est affichée dans une carte contenant:

- **Titre** (en haut)
- **Description** (texte gris)
- **Badges colorés**:
  - Badge de statut (orange/bleu/vert)
  - Badge de priorité (gris/jaune/rouge)
- **Date de création** (icône horloge)
- **Boutons d'action** (modifier et supprimer)

---

## Filtrage des Tâches

La page "Tâches" offre deux filtres combinables.

### Filtrer par Statut

1. Dans le premier menu déroulant, sélectionnez:
   - **Tous** : Affiche toutes les tâches
   - **À faire** : Uniquement les tâches TODO
   - **En cours** : Uniquement les tâches IN_PROGRESS
   - **Terminé** : Uniquement les tâches DONE

2. La liste se met à jour automatiquement

### Filtrer par Priorité

1. Dans le deuxième menu déroulant, sélectionnez:
   - **Toutes** : toutes les priorités
   - **Basse** : Uniquement priorité LOW
   - **Moyenne** : Uniquement priorité MEDIUM
   - **Haute** : Uniquement priorité HIGH

2. La liste se met à jour automatiquement

### Combinaison de Filtres

Vous pouvez combiner les deux filtres. Par exemple:
- **Statut**: En cours
- **Priorité**: Haute

Affichera uniquement les tâches en cours avec une priorité haute.

**💡 Astuce**: Si aucune tâche ne correspond aux filtres, un message "Aucune tâche" s'affiche.

---

## Navigation

### Barre de Navigation

La barre de navigation (en haut) contient:

- **Logo Task Manager** (gauche): Cliquez pour retourner au dashboard
- **Dashboard**: Accès au tableau de bord
- **Tâches**: Accès à la liste des tâches
- **Menu utilisateur** (droite):
  - Votre nom d'utilisateur
  - Votre email
  - Bouton "Déconnexion"

### Raccourcis Clavier

| Action | Raccourci |
|--------|-----------|
| Rechercher dans la page | Ctrl/Cmd + F |
| Actualiser la page | F5 |
| Retour en arrière | Alt + ← |

---

## Déconnexion

Pour vous déconnecter en toute sécurité:

1. Cliquez sur votre **nom d'utilisateur** dans la barre de navigation
2. Dans le menu déroulant, cliquez sur **"Déconnexion"**
3. Vous êtes redirigé vers la page de connexion
4. Votre token d'authentification est supprimé

**💡 Conseil de sécurité**: Pensez toujours à vous déconnecter sur un ordinateur partagé!

---

## FAQ

### Mes tâches sont-elles privées?

Oui, absolument! Chaque utilisateur ne peut voir et gérer que ses propres tâches. La sécurité est assurée par des tokens JWT et une vérification côté serveur.

###  Puis-je récupérer une tâche supprimée?

Non, la suppression est définitive. Soyez prudent lorsque vous supprimez une tâche.

### Combien de tâches puis-je créer?

Il n'y a pas de limite au nombre de tâches. Créez autant de tâches que nécessaire!

### Mon mot de passe est-il sécurisé?

Oui, les mots de passe sont encodés avec BCrypt (algorithme de hachage sécurisé) et ne sont jamais stockés en clair.

### Puis-je utiliser l'application sur mobile?

Oui! L'interface est responsive et s'adapte aux smartphones et tablettes.

### Que faire si j'oublie mon mot de passe?

Actuellement, il n'y a pas de fonction de récupération de mot de passe. Contactez l'administrateur ou créez un nouveau compte.

### Les données sont-elles sauvegardées automatiquement?

Oui, toutes les modifications sont instantanément sauvegardées dans la base de données PostgreSQL.

### Puis-je partager une tâche avec quelqu'un?

Non, cette fonctionnalité n'est pas disponible dans la version actuelle. Chaque tâche appartient à un seul utilisateur.

### L'application fonctionne-t-elle hors ligne?

Non, une connexion au serveur backend est nécessaire pour charger et sauvegarder les tâches.

### Comment signaler un bug?

Contactez le développeur ou créez une issue sur le dépôt GitHub du projet.

---

## Codes Couleur

### Statuts

| Statut | Couleur | Description |
|--------|---------|-------------|
| À faire | 🟠 Orange | Tâche pas encore commencée |
| En cours | 🔵 Bleu | Tâche en progression |
| Terminé | 🟢 Vert | Tâche complétée |

### Priorités

| Priorité | Couleur | Utilisation |
|----------|---------|-------------|
| Basse | ⚪ Gris | Tâches moins urgentes |
| Moyenne | 🟡 Jaune | Tâches standard |
| Haute | 🔴 Rouge | Tâches urgentes et importantes |

---

## Conseils d'Utilisation

### ✅ Bonnes Pratiques

1. **Créez des titres clairs**: Utilisez des titres descriptifs pour retrouver facilement vos tâches
2. **Utilisez les descriptions**: Ajoutez des détails pour ne rien oublier
3. **Mettez à jour régulièrement**: Changez le statut de vos tâches au fur et à mesure
4. **Utilisez les priorités**: Identifiez ce qui est urgent avec la priorité "Haute"
5. **Consultez le dashboard**: Gardez une vue d'ensemble de votre progression

### 🎯 Organisation Suggérée

- **Matin**: Vérifiez le dashboard pour voir vos tâches prioritaires
- **Pendant la journée**: Mettez à jour les statuts au fur et à mesure de l'avancement
- **Soir**: Créez les tâches pour le lendemain

---

## Support

Pour toute question ou problème technique:
- Consultez la documentation technique dans le dossier `/docs`
- Vérifiez que le backend est démarré (port 8080)
- Consultez les logs du navigateur (F12 → Console)

---

**Bonne gestion de vos tâches ! 🎯✨**

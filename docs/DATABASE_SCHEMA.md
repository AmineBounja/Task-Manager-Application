# Schéma de Base de Données - Task Manager

## Diagramme Entité-Relation

```mermaid
erDiagram
    USERS ||--o{ TASKS : owns
    
    USERS {
        bigint id PK
        varchar username UK
        varchar email UK
        varchar password
        timestamp created_at
    }
    
    TASKS {
        bigint id PK
        varchar title
        varchar description
        varchar status
        varchar priority
        timestamp created_at
        timestamp updated_at
        bigint user_id FK
    }
```

## Description des Tables

### Table: `users`

Stocke les informations des utilisateurs enregistrés.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique |
| `username` | VARCHAR(50) | NOT NULL, UNIQUE | Nom d'utilisateur unique |
| `email` | VARCHAR(100) | NOT NULL, UNIQUE | Adresse email unique |
| `password` | VARCHAR(255) | NOT NULL | Mot de passe encodé (BCrypt) |
| `created_at` | TIMESTAMP | NOT NULL | Date de création du compte |

**Indexes:**
- Index unique sur `username`
- Index unique sur `email`

**Exemple de données:**
```sql
INSERT INTO users (username, email, password, created_at) 
VALUES ('john_doe', 'john@example.com', '$2a$10$...', CURRENT_TIMESTAMP);
```

### Table: `tasks`

Stocke toutes les tâches créées par les utilisateurs.

| Colonne | Type | Contraintes | Description |
|---------|------|-------------|-------------|
| `id` | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Identifiant unique |
| `title` | VARCHAR(100) | NOT NULL | Titre de la tâche |
| `description` | VARCHAR(500) | NULL | Description détaillée |
| `status` | VARCHAR(20) | NOT NULL | Statut: TODO, IN_PROGRESS, DONE |
| `priority` | VARCHAR(20) | NOT NULL | Priorité: LOW, MEDIUM, HIGH |
| `created_at` | TIMESTAMP | NOT NULL | Date de création |
| `updated_at` | TIMESTAMP | NOT NULL | Date de dernière modification |
| `user_id` | BIGINT | NOT NULL, FOREIGN KEY | Référence vers users(id) |

**Indexes:**
- Index sur `user_id` pour optimiser les requêtes
- Index sur `status` pour le filtrage
- Index sur `priority` pour le filtrage

**Contraintes:**
- Foreign Key: `user_id` REFERENCES `users(id)` ON DELETE CASCADE

**Exemple de données:**
```sql
INSERT INTO tasks (title, description, status, priority, created_at, updated_at, user_id)
VALUES ('Compléter le projet', 'Finaliser le projet Spring Boot', 'IN_PROGRESS', 'HIGH', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1);
```

## Types Énumérés

### TaskStatus
- `TODO` - Tâche à faire
- `IN_PROGRESS` - Tâche en cours
- `DONE` - Tâche terminée

### TaskPriority
- `LOW` - Priorité basse
- `MEDIUM` - Priorité moyenne
- `HIGH` - Priorité haute

## Relations

### User → Tasks (One-to-Many)

- **Type**: One-to-Many
- **Cardinalité**: Un utilisateur peut avoir 0 ou plusieurs tâches
- **Implémentation**: 
  - Clé étrangère `user_id` dans la table `tasks`
  - Cascade sur suppression (DELETE CASCADE)
- **Signification**: Chaque tâche appartient à un seul utilisateur

## Scripts de Création

### PostgreSQL

```sql
-- Création de la base de données
CREATE DATABASE taskmanager_db;

-- Table users
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Table tasks
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    status VARCHAR(20) NOT NULL DEFAULT 'TODO',
    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Index pour optimisation
CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_priority ON tasks(priority);
```

## Requêtes Courantes

### Récupérer toutes les tâches d'un utilisateur
```sql
SELECT * FROM tasks WHERE user_id = ?;
```

### Filtrer par statut et priorité
```sql
SELECT * FROM tasks 
WHERE user_id = ? AND status = 'IN_PROGRESS' AND priority = 'HIGH'
ORDER BY created_at DESC;
```

### Statistiques par utilisateur
```sql
SELECT 
    COUNT(*) as total,
    SUM(CASE WHEN status = 'TODO' THEN 1 ELSE 0 END) as todo,
    SUM(CASE WHEN status = 'IN_PROGRESS' THEN 1 ELSE 0 END) as in_progress,
    SUM(CASE WHEN status = 'DONE' THEN 1 ELSE 0 END) as done
FROM tasks 
WHERE user_id = ?;
```

## Gestion Automatique

Hibernate gère automatiquement:
- ✅ Création des tables au démarrage (`spring.jpa.hibernate.ddl-auto=update`)
- ✅ Timestamps automatiques (`@CreatedDate`, `@LastModifiedDate`)
- ✅ Validation des contraintes
- ✅ Transactions

## Sécurité

- Les mots de passe sont **toujours** encodés avec BCrypt (coût 10)
- Les données sensibles ne sont jamais exposées dans les logs
- Validation des données côté serveur avant insertion

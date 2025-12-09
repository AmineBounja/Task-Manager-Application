-- ====================================================
-- Script d'initialisation de la base de données
-- Task Manager Application
-- ====================================================

-- Créer la base de données (exécuter en tant que postgres)
CREATE DATABASE taskmanager_db
    WITH 
    OWNER = postgres
    ENCODING = 'UTF8'
    CONNECTION LIMIT = -1;

-- Se connecter à la base de données
\c taskmanager_db;

-- Les tables seront créées automatiquement par Hibernate
-- Ce script est fourni à titre de référence

-- Table users (sera créée par Hibernate)
/*
CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_username_length CHECK (char_length(username) >= 3),
    CONSTRAINT chk_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);
*/

-- Table tasks (sera créée par Hibernate)
/*
CREATE TABLE IF NOT EXISTS tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description VARCHAR(500),
    status VARCHAR(20) NOT NULL DEFAULT 'TODO',
    priority VARCHAR(20) NOT NULL DEFAULT 'MEDIUM',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_id BIGINT NOT NULL,
    CONSTRAINT fk_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT chk_status CHECK (status IN ('TODO', 'IN_PROGRESS', 'DONE')),
    CONSTRAINT chk_priority CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH'))
);
*/

-- Index pour optimisation (seront créés par Hibernate)
/*
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);
*/

-- Fonction trigger pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger sur la table tasks (optionnel, car géré par JPA)
/*
CREATE TRIGGER update_tasks_updated_at 
    BEFORE UPDATE ON tasks
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();
*/

-- ====================================================
-- Données de démonstration (optionnel)
-- ====================================================

-- Créer un utilisateur de test
-- Mot de passe: "password" encodé avec BCrypt
/*
INSERT INTO users (username, email, password, created_at) 
VALUES ('demo_user', 'demo@taskmanager.com', '$2a$10$N9qo8uLOickgx2ZMRZoMye/xYuLJ8EihNCbCVzzfOcZTcF7.eLQC2', CURRENT_TIMESTAMP)
ON CONFLICT (username) DO NOTHING;

-- Créer quelques tâches de démonstration
INSERT INTO tasks (title, description, status, priority, created_at, updated_at, user_id)
SELECT 
    'Compléter le projet Spring Boot',
    'Finaliser l''implémentation du backend avec toutes les fonctionnalités',
    'IN_PROGRESS',
    'HIGH',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP,
    u.id
FROM users u WHERE u.username = 'demo_user'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (title, description, status, priority, created_at, updated_at, user_id)
SELECT 
    'Apprendre Angular Material',
    'Explorer les composants Material Design pour Angular',
    'TODO',
    'MEDIUM',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP,
    u.id
FROM users u WHERE u.username = 'demo_user'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (title, description, status, priority, created_at, updated_at, user_id)
SELECT 
    'Rédiger la documentation',
    'Créer la documentation technique et le guide utilisateur',
    'DONE',
    'HIGH',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP,
    u.id
FROM users u WHERE u.username = 'demo_user'
ON CONFLICT DO NOTHING;

INSERT INTO tasks (title, description, status, priority, created_at, updated_at, user_id)
SELECT 
    'Préparer la présentation',
    'Créer les slides pour la présentation du projet',
    'TODO',
    'LOW',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP,
    u.id
FROM users u WHERE u.username = 'demo_user'
ON CONFLICT DO NOTHING;
*/

-- ====================================================
-- Requêtes utiles
-- ====================================================

-- Vérifier que les tables existent
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Compter les utilisateurs
-- SELECT COUNT(*) FROM users;

-- Compter les tâches
-- SELECT COUNT(*) FROM tasks;

-- Voir toutes les tâches avec les informations utilisateur
-- SELECT t.*, u.username, u.email 
-- FROM tasks t 
-- JOIN users u ON t.user_id = u.id;

-- Statistiques par statut
-- SELECT status, COUNT(*) 
-- FROM tasks 
-- GROUP BY status;

-- Statistiques par priorité
-- SELECT priority, COUNT(*) 
-- FROM tasks 
-- GROUP BY priority;

COMMIT;

-- ====================================================
-- Fin du script
-- ====================================================

# Guide Rapide - Créer la Base de Données

## Étape 1 : Ouvrir PostgreSQL

### Option A : Via pgAdmin
1. Ouvrez **pgAdmin 4**
2. Connectez-vous au serveur PostgreSQL (password: eaglesleader)
3. Clic droit sur "Databases" → "Create" → "Database"
4. Nom : `taskmanager_db`
5. Cliquez sur "Save"

### Option B : Via ligne de commande (si psql est dans le PATH)
```cmd
psql -U postgres
# Entrez le password: eaglesleader
CREATE DATABASE taskmanager_db;
\q
```

### Option C : Via SQL Shell (psql)
1. Cherchez "SQL Shell (psql)" dans le menu Windows
2. Appuyez sur Entrée pour toutes les options par défaut
3. Password: `eaglesleader`
4. Tapez: `CREATE DATABASE taskmanager_db;`
5. Tapez: `\q` pour quitter

## Étape 2 : Vérifier la création

Dans pgAdmin ou psql:
```sql
\l  -- Liste les bases de données
-- Vous devriez voir taskmanager_db
```

## Étape 3 : Relancer le Backend

```bash
cd backend
mvn spring-boot:run
```

Le backend créera automatiquement les tables grâce à Hibernate !

## En cas de problème

Si vous voyez "database already exists", c'est bon ! Lancez juste le backend.

Si vous voyez "role does not exist", utilisez le superuser postgres avec le password eaglesleader.

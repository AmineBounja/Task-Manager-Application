# Guide de Déploiement - Task Manager

Ce document explique comment déployer l'application Task Manager en production ou sur un serveur de test.

## Table des Matières

1. [Prérequis](#prérequis)
2. [Déploiement Backend](#déploiement-backend)
3. [Déploiement Frontend](#déploiement-frontend)
4. [Configuration Production](#configuration-production)
5. [Vérifications Post-Déploiement](#vérifications-post-déploiement)
6. [Dépannage](#dépannage)

---

## Prérequis

### Serveur Backend

- **Système**: Linux (Ubuntu 20.04+ recommandé) ou Windows Server
- **Java**: OpenJDK 17 ou supérieur
- **PostgreSQL**: Version 12 ou supérieure
- **Mémoire**: Minimum 2GB RAM
- **Espace disque**: 500MB minimum

### Serveur Frontend

- **Serveur Web**: Nginx ou Apache
- **Node.js** (uniquement pour le build)
- **Mémoire**: 1GB RAM minimum

---

## Déploiement Backend

### 1. Préparation de la Base de Données

```bash
# Se connecter à PostgreSQL
sudo -u postgres psql

# Créer la base de données
CREATE DATABASE taskmanager_db;

# Créer un utilisateur dédié (optionnel mais recommandé)
CREATE USER taskmanager WITH PASSWORD 'votre_mot_de_passe_securise';
GRANT ALL PRIVILEGES ON DATABASE taskmanager_db TO taskmanager;

\q
```

### 2. Configuration de l'Application

Modifiez `backend/src/main/resources/application.properties`:

```properties
# Production Database
spring.datasource.url=jdbc:postgresql://localhost:5432/taskmanager_db
spring.datasource.username=taskmanager
spring.datasource.password=votre_mot_de_passe_securise

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false

# JWT Configuration - CHANGEZ CES VALEURS !
jwt.secret=VotreCleSuperSecreteDe32CaracteresMinimumPourProductionQuiDoitEtreTresLongue123456789
jwt.expiration=86400000

# CORS - Ajustez selon votre domaine
cors.allowed.origins=https://votre-domaine.com

# Logs
logging.level.com.taskmanager=INFO
logging.file.name=logs/taskmanager.log
```

### 3. Construction du JAR

```bash
cd backend

# Compiler le projet
mvn clean package -DskipTests

# Le JAR sera dans target/task-manager-backend-1.0.0.jar
```

### 4. Déploiement avec Systemd (Linux)

Créez un service systemd `/etc/systemd/system/taskmanager.service`:

```ini
[Unit]
Description=Task Manager Backend
After=postgresql.service
Requires=postgresql.service

[Service]
Type=simple
User=taskmanager
WorkingDirectory=/opt/taskmanager
ExecStart=/usr/bin/java -jar /opt/taskmanager/task-manager-backend-1.0.0.jar
Restart=on-failure
RestartSec=10
StandardOutput=journal
StandardError=journal
SyslogIdentifier=taskmanager

[Install]
WantedBy=multi-user.target
```

Activez et démarrez le service:

```bash
# Créer l'utilisateur système
sudo useradd -r -s /bin/false taskmanager

# Créer le répertoire
sudo mkdir -p /opt/taskmanager
sudo cp target/task-manager-backend-1.0.0.jar /opt/taskmanager/
sudo chown -R taskmanager:taskmanager /opt/taskmanager

# Démarrer le service
sudo systemctl daemon-reload
sudo systemctl enable taskmanager
sudo systemctl start taskmanager

# Vérifier le statut
sudo systemctl status taskmanager
```

### 5. Déploiement Windows (Service avec NSSM)

```cmd
# Télécharger NSSM: https://nssm.cc/

# Installer le service
nssm install TaskManager "C:\Program Files\Java\jdk-17\bin\java.exe" "-jar C:\TaskManager\task-manager-backend-1.0.0.jar"

# Configurer le répertoire de travail
nssm set TaskManager AppDirectory C:\TaskManager

# Démarrer le service
nssm start TaskManager
```

---

## Déploiement Frontend

### 1. Build de Production

```bash
cd frontend

# Installer les dépendances
npm install

# Build pour production
ng build --configuration production

# Les fichiers seront dans dist/frontend/browser/
```

### 2. Configuration API URL

Avant le build, modifiez `frontend/src/environments/environment.ts`:

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://api.votre-domaine.com/api'  // URL de votre backend
};
```

### 3. Déploiement avec Nginx

Installez Nginx:

```bash
sudo apt update
sudo apt install nginx
```

Créez une configuration Nginx `/etc/nginx/sites-available/taskmanager`:

```nginx
server {
    listen 80;
    server_name votre-domaine.com www.votre-domaine.com;

    root /var/www/taskmanager;
    index index.html;

    # Compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache des assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Sécurité
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

Déployez les fichiers:

```bash
# Copier les fichiers build
sudo mkdir -p /var/www/taskmanager
sudo cp -r dist/frontend/browser/* /var/www/taskmanager/
sudo chown -R www-data:www-data /var/www/taskmanager

# Activer le site
sudo ln -s /etc/nginx/sites-available/taskmanager /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 4. Configuration SSL avec Let's Encrypt

```bash
# Installer Certbot
sudo apt install certbot python3-certbot-nginx

# Obtenir un certificat SSL
sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com

# Le certificat se renouvellera automatiquement
```

---

## Configuration Production

### Backend - Sécurité

1. **JWT Secret**: Générez une clé secrète forte

```bash
openssl rand -base64 64
```

2. **CORS**: Limitez aux domaines autorisés

```properties
cors.allowed.origins=https://votre-domaine.com,https://www.votre-domaine.com
```

3. **PostgreSQL**: Configuration sécurisée

```bash
# /etc/postgresql/14/main/pg_hba.conf
# N'autoriser que les connexions locales en production
local   all             all                                     md5
host    all             all             127.0.0.1/32            md5
```

### Reverse Proxy pour le Backend

Configuration Nginx pour le backend:

```nginx
server {
    listen 80;
    server_name api.votre-domaine.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Vérifications Post-Déploiement

### Backend

```bash
# Vérifier que le service est actif
sudo systemctl status taskmanager

# Vérifier les logs
sudo journalctl -u taskmanager -f

# Tester l'API
curl http://localhost:8080/swagger-ui.html
```

### Frontend

```bash
# Vérifier Nginx
sudo nginx -t
sudo systemctl status nginx

# Tester l'accès
curl http://votre-domaine.com
```

### Base de Données

```bash
# Vérifier la connexion
psql -U taskmanager -d taskmanager_db -c "SELECT COUNT(*) FROM users;"
```

---

## Dépannage

### Backend ne démarre pas

```bash
# Vérifier les logs
sudo journalctl -u taskmanager --no-pager | tail -100

# Vérifier que PostgreSQL est accessible
sudo systemctl status postgresql

# Vérifier que le port 8080 n'est pas déjà utilisé
sudo lsof -i :8080
```

### Frontend - Erreur 404

```bash
# Vérifier que les fichiers sont présents
ls -la /var/www/taskmanager

# Vérifier les permissions
sudo chown -R www-data:www-data /var/www/taskmanager

# Recharger Nginx
sudo systemctl reload nginx
```

### Erreur CORS

- Vérifiez que `cors.allowed.origins` dans `application.properties` contient votre domaine frontend
- Vérifiez que l'URL dans `environment.ts` est correcte

### Problèmes de Performance

```bash
# Augmenter la mémoire JVM
ExecStart=/usr/bin/java -Xmx1024m -Xms512m -jar /opt/taskmanager/task-manager-backend-1.0.0.jar

# Activer le pool de connexions PostgreSQL
spring.datasource.hikari.maximum-pool-size=10
```

---

## Monitoring et Logs

### Rotation des Logs

```bash
# /etc/logrotate.d/taskmanager
/opt/taskmanager/logs/*.log {
    daily
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 taskmanager taskmanager
    sharedscripts
}
```

### Monitoring avec Systemd

```bash
# Surveiller l'utilisation mémoire
systemctl status taskmanager

# Logs en temps réel
sudo journalctl -u taskmanager -f
```

---

## Sauvegarde

### Script de Sauvegarde PostgreSQL

```bash
#!/bin/bash
# /opt/scripts/backup-taskmanager.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/opt/backups/taskmanager"
mkdir -p $BACKUP_DIR

# Sauvegarde de la base de données
pg_dump -U taskmanager taskmanager_db | gzip > $BACKUP_DIR/taskmanager_db_$DATE.sql.gz

# Garder seulement les 7 derniers jours
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete

echo "Backup completed: $BACKUP_DIR/taskmanager_db_$DATE.sql.gz"
```

Ajoutez à la crontab:

```bash
# Sauvegarde quotidienne à 2h du matin
0 2 * * * /opt/scripts/backup-taskmanager.sh
```

---

## Mises à Jour

### Procédure de Mise à Jour

```bash
# 1. Sauvegarder la base de données
pg_dump -U taskmanager taskmanager_db > backup_before_update.sql

# 2. Arrêter le service
sudo systemctl stop taskmanager

# 3. Remplacer le JAR
sudo cp target/task-manager-backend-1.0.0-new.jar /opt/taskmanager/task-manager-backend-1.0.0.jar

# 4. Redémarrer le service
sudo systemctl start taskmanager

# 5. Vérifier les logs
sudo journalctl -u taskmanager -f
```

---

**Bon déploiement ! 🚀**

# Projet Gestion des clients (et de leurs rendez-vous).

Il s'agit d’un outil de gestion pour que les clients puissent réserver des rendez-vous avec leur conseiller informatique dédié. Le client peut aussi les annuler ou les déplacer à un autre moment.

# Stack technique

- Frontend : React 19 + Vite 7 [(ici)](./src/front/)
- Routing : React Router v7 
- Calendrier : FullCalendar 6
- Style : CSS [(ici)](./src/front/style.css)
- Authentification : JWT
- Backend : PHP (API fetch) [(ici)](./src/back/)
- Base de données : MySQL (via XAMPP) [(ici)](./src/back/gestion_des_clients.sql)
- Modélisation de la BDD : MySQLWorkBench [(ici)](./src/back/gestion_des_clients.mwb)

# Modalités d’accès aux productions et à leur documentation
Le site sera déployé. 
## Comptes de tests
- Vous pouvez créer votre compte client en renseignant le prénom et le nom (respectivement) de votre conseillère
attitrée : miss conseil
- Si vous souhaitez vous connecter à l’un des comptes des conseillers, il faut entrer cet ID :
miss.conseil@example.com
et ce mot de passe : prete

# Descriptif de la réalisation professionnelle

Ce développement web a été mené grâce à un tableau Trello. 
Il a fallu réfléchir à une architecture de base de données, particulièrement pour relier le client à son assistant dédié. 
La base de données compte 3 tables :clients, conseillers et rdvs. Les conseillers sont peu nombreux c’est pourquoi ils sont entrés en dur dans la base de données.
L’application contient une inscription client, une connexion client, une connexion conseiller. Les sessions sont protégées par un JWT token.
Le routage entre les pages de l’applications est assuré par la librairie React-router.
Le frontend en React.js appelle le backend en PHP par API fetch. C’est ainsi que l’authentification est faite. De même, pour l’affichage des rendez-vous.
Une fois connecté, le calendrier correspondant s’affiche en vues Mois, Semaine, Jour et Liste.
Le conseiller peut voir les rendez-vous qu’il a avec ses clients s’afficher. Le client, quant à lui voit ses rendezvous, ainsi que les horaires indisponibles pour la prise de rendez-vous.
Le client peut réserver un rendez-vous en cliquant sur l’horaire qui l’intéresse. Il peut modifier un rendez-vous en le déplaçant sur l’horaire qui lui convient mieux. Il peut supprimer le rendez-vous en cliquant sur le rendezvous. Toutes ces actions sont confirmées à partir d’une fenêtre d’alerte et elles ne peuvent être réalisées dans les 48h précédants le rendez-vous.
Enfin, le code frontend a été testé et corrigé grâce à la libraire esLint.

# Les branches du dépôt

La branche **main** est la branche principale du projet. 
La branche **modale** est une branche ancienne de ce projet. Elle permet un affichage d'une alerte lors des actions sur la plateforme.  
La branche **assoc** est une branche très proche de main. La seule différence est la logique de l'association entre le client et son conseiller. Elle n'est pas integrer à la table clients (comme dans la branhe main), mais elle consiste en une association classique dans une table à part entière conseiller_du_client. 
La branche **services** permet aux clients (ou aux conseillers) de spécifier les services spécifiques dont ils ont besoin (ou qu'ils proposent) et de gérer la liaison entre le client et son conseiller en fonction de ces services.

# Lancement du projet (en local)

## Prérequis à installer

- [XAMPP](https://www.apachefriends.org/) (ou équivalent) — pour faire tourner Apache + MySQL en local
- [Node.js](https://nodejs.org/) v18 ou supérieur — pour lancer le frontend React
- [Composer](https://getcomposer.org/) installé globalement
- [Git](https://git-scm.com/) — pour récupérer le projet

---

### Étape 1 — Démarrer XAMPP

Ouvrez le **Panneau de contrôle XAMPP** et démarrez les deux services suivants :
- **Apache** → permet au PHP de répondre aux appels de l'API
- **MySQL** → démarre la base de données

Les deux indicateurs doivent passer au **vert** avant de continuer.

---

### Étape 2 — Cloner le projet dans htdocs

Le dossier `htdocs` est la racine web de XAMPP. Le projet **doit obligatoirement** s'y trouver pour que le backend PHP soit accessible à l'adresse `http://localhost/gestion_des_clients/`.

Ouvrez un terminal et tapez :

```bash
cd C:/xampp/htdocs
```
> pour placer le terminal dans le bon dossier (adapter le chemin si XAMPP est installé ailleurs, ex: `D:/xampp/htdocs`).

```bash
git clone https://github.com/NB-GH/gestion_des_clients.git
```
> pour télécharger tout le code source du projet depuis GitHub et crée le dossier `gestion_des_clients/` dans `htdocs`.

---

### Étape 3 — Installer les dépendances PHP (Composer)

```bash
cd gestion_des_clients/src/back
```
> pour entrer dans le dossier backend PHP du projet.

```bash
composer install
```
> pour lire le fichier `composer.json` et installe toutes les dépendances PHP nécessaires (notamment la librairie JWT) dans le dossier `vendor/`. Ce dossier est indispensable au fonctionnement de l'API.

---

### Étape 4 — Importer la base de données

1. Ouvrez votre navigateur et allez sur **http://localhost/phpmyadmin**
2. Créez une nouvelle base de données nommée `gestion_des_clients`
3. Importez [le fichier SQL de la base des données du projet](./src/back/gestion_des_clients.sql) via l'onglet **Importer**

> Ce fichier SQL crée automatiquement toutes les tables et insère les données nécessaires au fonctionnement de l'application. 

La modélisation de la base de données avec MySQL Workbench est consultable via [ce fichier](./src/back/gestion_des_clients.mwb)

---

### Étape 5 — Configurer les variables d'environnement

Le projet contient **deux fichiers `.env`** :

**`.env` à la racine** (frontend React + Vite) — déjà configuré :

```env
VITE_API_ROOT=http://localhost/gestion_des_clients/src/back
```

**`src/back/.env`** (backend PHP) — déjà configuré pour XAMPP par défaut :
```env
SECRET_KEY=MA_CLE_SECRETE_ET_CONFIDENTIELLE_
DATABASE_HOST=localhost
DATABASE_USER=root
DATABASE_PASSWORD=
DATABASE_NAME=gestion_des_clients
```

> ⚠️ La SECRET_KEY ci-dessus est uniquement valable pour cet environnement de démonstration locale.
> Le mot de passe MySQL est vide car XAMPP configure `root` sans mot de passe par défaut. Ne modifiez rien si vous utilisez XAMPP avec sa configuration standard.

---

### Étape 5 — Installer les dépendances du frontend

Toujours dans le terminal, entrez dans le dossier du projet :

```bash
cd gestion_des_clients
```
> pour entrer dans le dossier du projet que vous venez de cloner.

```bash
npm install
```
> pour lire le fichier `package.json` et télécharge toutes les bibliothèques nécessaires au frontend (React, FullCalendar, React Router, etc.) dans un dossier `node_modules/`. Cela peut prendre quelques secondes.

---

### Étape 7 — Lancer l'application

```bash
npm run dev
```
> pour démarrer le serveur de développement Vite. L'application React se recharge automatiquement à chaque modification. 

Une fois la commande exécutée, vous verrez dans le terminal :

```
  VITE v7.x.x  ready in ... ms

    Local:   http://localhost:5173/
```

Ouvrez votre navigateur et accédez à : **http://localhost:5173**



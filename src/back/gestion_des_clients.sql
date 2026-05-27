-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : lun. 23 mars 2026 à 12:40
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `gestion_des_clients`
--
CREATE DATABASE IF NOT EXISTS `gestion_des_clients`;
USE `gestion_des_clients`;
-- --------------------------------------------------------

--
-- Structure de la table `clients`
--

CREATE TABLE `clients` (
  `client_id` int(11) NOT NULL,
  `client_firstname` varchar(128) NOT NULL,
  `client_name` varchar(128) NOT NULL,
  `client_email` varchar(256) NOT NULL,
  `client_pwd` varchar(256) NOT NULL,
  `conseiller_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `clients`
--

INSERT INTO `clients` (`client_id`, `client_firstname`, `client_name`, `client_email`, `client_pwd`, `conseiller_id`) VALUES
(1, 'gre', 'din', 'gre.din@example.com', '$2y$10$psUxS3OX9vIlfJUAUpGVquGFluwYXGoIbfxHFI3.9Ahv6toaKArLa', 2),
(2, 'cest', 'moi', 'cest.moi@example.com', '$2y$10$NIwOmlff9H71zrVVFItDF.mpxJipZ6g0g2myGMxIMFlFm9r4vDGq2', 1),
(3, 'je', 'suis', 'je.suis@example.com', '$2y$10$LvR/c0Gbmwn/U4TXleXRyetdUZE1VvOT4cypBHSC6zGejPlEcswve', 1);

-- --------------------------------------------------------

--
-- Structure de la table `conseillers`
--

CREATE TABLE `conseillers` (
  `conseiller_id` int(11) NOT NULL,
  `conseiller_firstname` varchar(128) NOT NULL,
  `conseiller_name` varchar(128) NOT NULL,
  `conseiller_email` varchar(256) NOT NULL,
  `conseiller_pwd` varchar(256) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `conseillers`
--

INSERT INTO `conseillers` (`conseiller_id`, `conseiller_firstname`, `conseiller_name`, `conseiller_email`, `conseiller_pwd`) VALUES
(1, 'mister', 'conseil', 'mister.conseil@example.com', '$2y$10$iG5fDQw4y4GhdH6l7gsdiu./Hre5qcyBExpFgh8.1.xgDJAHztuA2'),
(2, 'miss', 'conseil', 'miss.conseil@example.com', '$2y$10$Buq7zt432fNQ2/iMVC.0le8lFl8cVRX96KXgMLXVY9OeieLtPs7eK');

-- --------------------------------------------------------

--
-- Structure de la table `rdvs`
--

CREATE TABLE `rdvs` (
  `id` int(11) NOT NULL,
  `start` timestamp NOT NULL DEFAULT current_timestamp(),
  `end` timestamp NOT NULL DEFAULT current_timestamp(),
  `client_id` int(11) NOT NULL,
  `conseiller_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `rdvs`
--

INSERT INTO `rdvs` (`id`, `start`, `end`, `client_id`, `conseiller_id`) VALUES
(2, '2026-03-07 11:30:00', '2026-03-07 12:00:00', 1, 2),
(5, '2026-03-07 09:30:00', '2026-03-07 10:00:00', 1, 2),
(6, '2026-03-07 08:30:00', '2026-03-07 09:00:00', 1, 2),
(7, '2026-03-16 08:30:00', '2026-03-16 09:00:00', 1, 2),
(8, '2026-03-17 12:30:00', '2026-03-17 13:00:00', 1, 2),
(9, '2026-03-16 11:30:00', '2026-03-16 12:00:00', 1, 2),
(10, '2026-03-17 10:30:00', '2026-03-17 11:00:00', 1, 2),
(11, '2026-03-18 10:00:00', '2026-03-18 10:30:00', 1, 2),
(12, '2026-03-07 13:00:00', '2026-03-07 13:30:00', 3, 1),
(14, '2026-03-16 09:00:00', '2026-03-16 09:30:00', 3, 1),
(15, '2026-03-15 10:00:00', '2026-03-15 10:30:00', 3, 1),
(17, '2026-03-17 11:30:00', '2026-03-17 12:00:00', 3, 1);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `clients`
--
ALTER TABLE `clients`
  ADD PRIMARY KEY (`client_id`),
  ADD KEY `conseiller_id` (`conseiller_id`);

--
-- Index pour la table `conseillers`
--
ALTER TABLE `conseillers`
  ADD PRIMARY KEY (`conseiller_id`);

--
-- Index pour la table `rdvs`
--
ALTER TABLE `rdvs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `client_id` (`client_id`),
  ADD KEY `conseiller_id` (`conseiller_id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `clients`
--
ALTER TABLE `clients`
  MODIFY `client_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT pour la table `conseillers`
--
ALTER TABLE `conseillers`
  MODIFY `conseiller_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT pour la table `rdvs`
--
ALTER TABLE `rdvs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `clients`
--
ALTER TABLE `clients`
  ADD CONSTRAINT `clients_ibfk_1` FOREIGN KEY (`conseiller_id`) REFERENCES `conseillers` (`conseiller_id`);

--
-- Contraintes pour la table `rdvs`
--
ALTER TABLE `rdvs`
  ADD CONSTRAINT `rdvs_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `clients` (`client_id`),
  ADD CONSTRAINT `rdvs_ibfk_2` FOREIGN KEY (`conseiller_id`) REFERENCES `conseillers` (`conseiller_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

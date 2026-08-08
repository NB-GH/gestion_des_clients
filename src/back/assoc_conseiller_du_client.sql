CREATE DATABASE IF NOT EXISTS `gestion_des_clients`;
USE `gestion_des_clients`;

CREATE TABLE `conseiller_du_client` (
  `client_id` int(11) NOT NULL PRIMARY KEY,
  `conseiller_id` int(11) NOT NULL,
  
  CONSTRAINT fk_cdc_conseillers FOREIGN KEY (conseiller_id) REFERENCES conseillers(conseiller_id),
  CONSTRAINT fk_cdc_clients FOREIGN KEY (client_id) REFERENCES clients(client_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
-- Il faut modifier les requetes SQL après application de cette modification de la BDD.

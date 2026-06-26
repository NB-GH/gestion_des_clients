CREATE DATABASE IF NOT EXISTS `gestion_des_clients`;
USE `gestion_des_clients`;

ALTER TABLE `clients` -- `conseillers`
ADD COLUMN `service` VARCHAR(255);

CREATE TABLE `services`(
`service_id` int(11) not null PRIMARY KEY AUTO_INCREMENT,
`service_nom` ENUM('architecture', 'systemes', 'reseaux', 'devops', 'dev', 'nocode') DEFAULT 'reseaux'
);

CREATE TABLE `client_du_service`(
`client_id` int(11) not null,
`service_id` int(11) not null,
PRIMARY KEY (`client_id`, `service_id`),
CONSTRAINT fk_clds_clients FOREIGN KEY (client_id) REFERENCES clients(client_id),
CONSTRAINT fk_clds_services FOREIGN KEY (service_id) references services(service_id)
);

CREATE TABLE `conseiller_du_service`(
`conseiller_id` int(11) not null,
`service_id` int(11) not null,
PRIMARY KEY (`conseiller_id`, `service_id`),
CONSTRAINT fk_cods_conseillers FOREIGN KEY (conseiller_id) REFERENCES conseillers(conseiller_id),
CONSTRAINT fk_cods_services FOREIGN KEY (service_id) references services(service_id)
);
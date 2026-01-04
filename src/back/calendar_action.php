<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Method: GET, OPTIONS");
header("Content-Type: application/json");

include "database.php";
require __DIR__.'/vendor/autoload.php';
use Dotenv\Dotenv;
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();


use Firebase\JWT\JWT;
use Firebase\JWT\Key;

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
};
$input = file_get_contents("php://input");
$data = json_decode($input, true);


$result = mysqli_query($conn, "SELECT * FROM 'rdv' WHERE client_id='$id' UNION SELECT * FROM 'rdv' WHERE conseiller_id='$id'");

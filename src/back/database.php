<?php

error_reporting(E_ALL);
ini_set('display_errors', 1);

require __DIR__.'/vendor/autoload.php';

use Dotenv\Dotenv;
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();

$host = $_ENV['DATABASE_HOST'];
$username = $_ENV['DATABASE_USER'];
$password = $_ENV['DATABASE_PASSWORD'];
$dbname = $_ENV['DATABASE_NAME'];

$conn = mysqli_connect($host, $username, $password, $dbname);

if(!$conn) {
    http_response_code(500);
    die(json_encode(["status"=>"error", "message"=>"Database connection failed : ". mysqli_connect_error()]));
};
mysqli_set_charset($conn, "utf8mb4");
?>
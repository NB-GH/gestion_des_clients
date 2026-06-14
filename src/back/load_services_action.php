<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json");

require_once __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

//utilisation de variables d'environnement
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();

include __DIR__.'/database.php';

if (!class_exists(\Dotenv\Dotenv::class)) {
    echo json_encode(['status'=>"error", 'message'=>"Dotenv class not loaded"]);
    exit;
}
if (!class_exists(\Firebase\JWT\JWT::class)) {
    echo json_encode(["status"=>"error", "message"=>"JWT\JWT class not loaded"]);
    exit;
}
if (!class_exists(\Firebase\JWT\Key::class)) {
    echo json_encode(["status"=>"error", "message"=>"JWT\Key class not loaded"]);
    exit;
}

if ($_SERVER['REQUEST_METHOD']==='OPTIONS'){
    http_response_code(200);
    exit;
}

//test sur le token envoyé et extraction de l'id du client
$headers = getallheaders();
if(!isset($headers['Authorization'])){
    echo json_encode(['status'=>'error', 'message'=>'Authorization absent']);
    exit;
};
$token = $headers['Authorization'];
$token = str_replace('Bearer', '', $token);
$token = trim($token);

try {
    $decoded = JWT::decode($token, new Key($_ENV['SECRET_KEY'], 'HS256'));
} catch (Exception $e) {
    http_response_code(401);
    echo json_encode(['status'=>'error', "message" => 'Invalid token']);
    exit;
}
if ($decoded->user->client_id) {
    $userId = $decoded->user->client_id;
    $table = 'client_du_service';
    $column = 'client_id';
} else if ($decoded->user->conseiller_id) {
    $userId = $decoded->user->conseiller_id;
    $table = 'conseiller_du_service';
    $column = 'conseiller_id';
}

//recuperation des services associées à l'utilisateur
$stmt = mysqli_prepare($conn, "SELECT service_id FROM $table WHERE $column = ?");
mysqli_stmt_bind_param($stmt, "i", $userId);
mysqli_stmt_execute($stmt);
$resultServicesIds = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
$userServicesIds = array_column(mysqli_fetch_all($resultServicesIds, MYSQLI_ASSOC), 'service_id');

//recuperation des services de l'entreprise
$stmt = mysqli_prepare($conn, "SELECT * FROM services");
mysqli_stmt_execute($stmt);
$resultServices = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
$services = mysqli_fetch_all($resultServices, MYSQLI_ASSOC);

if ($services && $userServicesIds) {
    echo json_encode(["status"=>"success", "message"=>"Loading services successful", "services"=>$services, "user_services_ids"=>$userServicesIds]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
};

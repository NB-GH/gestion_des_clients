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
$clientId = $decoded->user->client_id;

//récupération des rdv du client
$stmt = mysqli_prepare($conn, "SELECT * FROM rdvs WHERE client_id = ?");
mysqli_stmt_bind_param($stmt, "i", $clientId);
mysqli_stmt_execute($stmt);
$resultRdvs = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
$rdvs = mysqli_fetch_all($resultRdvs, MYSQLI_ASSOC);

//récupération des rdv des autres clients
$stmt = mysqli_prepare($conn, "SELECT * FROM rdvs WHERE client_id <> ?");
mysqli_stmt_bind_param($stmt, "i", $clientId);
mysqli_stmt_execute($stmt);
$resultOthers = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
$others = mysqli_fetch_all($resultOthers, MYSQLI_ASSOC);
if ($resultRdvs && $resultOthers) {
    echo json_encode(["status"=>"success", "message"=>"Loading RDVs successful", "rdvs"=>$rdvs, "others"=>$others]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
};
?>
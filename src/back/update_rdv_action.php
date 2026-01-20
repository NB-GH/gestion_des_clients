<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: PUT, OPTIONS");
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

//test sur les données reçues
$input = file_get_contents("php://input");
$data = json_decode($input, true);
if (
    !isset($data['id'])||
    !isset($data['start'])||
    !isset($data['end'])
) {
    echo json_encode(["status"=>"error", "message"=>"Invalid input"]);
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
$startTimestamp = strtotime($data['start']);
$endTimestamp = strtotime($data['end']);

//mise à jour du rdv
$stmt = mysqli_prepare($conn, "UPDATE rdvs SET start=FROM_UNIXTIME(?), end=FROM_UNIXTIME(?) WHERE id = ?");
mysqli_stmt_bind_param($stmt, "iii", $startTimestamp, $endTimestamp, $data['id']);
$changeRdv = mysqli_stmt_execute($stmt);
mysqli_stmt_close($stmt);
if ($changeRdv) {
    echo json_encode(["status"=>"success", "message"=>"updated the RDV successful"]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
}; 
?>
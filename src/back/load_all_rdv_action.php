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

//test sur le token envoyé et extraction de l'id du conseiller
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
$conseillerId = $decoded->user->conseiller_id;

//récupération de tous les rdv
$stmt = mysqli_prepare($conn, "SELECT r.id, r.start, r.end, r.conseiller_id, c.client_firstname, c.client_name FROM rdvs r INNER JOIN clients c ON r.client_id = c.client_id WHERE r.conseiller_id = ?");
mysqli_stmt_bind_param($stmt, "i", $conseillerId);
mysqli_stmt_execute($stmt);
$resultAllRdvs = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
$allRdvs = mysqli_fetch_all($resultAllRdvs, MYSQLI_ASSOC);
if ($allRdvs) {
    echo json_encode(["status"=>"success", "message"=>"Loading all RDVs successful", "allRdvs"=>$allRdvs]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
};
?>
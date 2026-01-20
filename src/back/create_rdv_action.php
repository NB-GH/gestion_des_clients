<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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
$conseillerFirstname = $decoded->user->conseiller_firstname;
$conseillerName = $decoded->user->conseiller_name;

//test sur les nom et prénom du conseiller correspondant
$stmt = mysqli_prepare($conn, "SELECT conseiller_id FROM conseillers WHERE conseiller_firstname = ? AND conseiller_name = ?");
mysqli_stmt_bind_param($stmt, "ss", $conseillerFirstname, $conseillerName);
mysqli_stmt_execute($stmt);
mysqli_stmt_bind_result($stmt, $conseillerId);
mysqli_stmt_fetch($stmt);
mysqli_stmt_close($stmt);
if (!$conseillerId) {
    echo json_encode(["status"=>"error", "message"=>"Invalid conseiller firstname or name!"]);
    exit;
};

//création du rdv
$startTimestamp = strtotime($data['start']);
$endTimestamp = strtotime($data['end']);
$stmt = mysqli_prepare($conn, "INSERT INTO rdvs (start, end, client_id, conseiller_id) VALUES (FROM_UNIXTIME(?), FROM_UNIXTIME(?),?,?)");
mysqli_stmt_bind_param($stmt, "iiii", $startTimestamp, $endTimestamp, $clientId, $conseillerId);
$addRdv = mysqli_stmt_execute($stmt);
mysqli_stmt_close($stmt);
if ($addRdv) {
    echo json_encode(["status"=>"success", "message"=>"Created the RDV successful"]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
};
?>
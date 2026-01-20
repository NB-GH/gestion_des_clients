<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json");

require_once __DIR__ . '/vendor/autoload.php';

require_once __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;
use Firebase\JWT\JWT;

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
    !isset($data['email'])||
    !isset($data['pwd'])
){
    echo json_encode(["status"=>"error", "message"=>"Missing credentials"]);
    exit;
};

//verification dans les comptes conseillers et clients
//pour les mail et mot de passe reçus
$stmt = mysqli_prepare($conn, "SELECT conseiller_id, conseiller_firstname, conseiller_pwd FROM conseillers WHERE conseiller_email = ? LIMIT 1");
mysqli_stmt_bind_param($stmt, "s", $data['email']);
mysqli_stmt_execute($stmt);
$resultConseiller = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
if (mysqli_num_rows($resultConseiller)>0) {
    $user = mysqli_fetch_assoc($resultConseiller);
    if (!password_verify($data['pwd'], $user['conseiller_pwd'])) {
        echo json_encode(["status"=>"error", "message"=>"Invalid password"]);
        exit;
    };
    unset($user['conseiller_pwd']);
} else {
    $stmt = mysqli_prepare($conn, "SELECT cl.client_id, cl.client_firstname, cl.client_pwd, co.conseiller_firstname, co.conseiller_name FROM clients cl INNER JOIN conseillers co ON cl.conseiller_id = co.conseiller_id WHERE cl.client_email = ? LIMIT 1");
    mysqli_stmt_bind_param($stmt, "s", $data['email']);
    mysqli_stmt_execute($stmt);
    $resultClient = mysqli_stmt_get_result($stmt);
    mysqli_stmt_close($stmt);
    if (mysqli_num_rows($resultClient)>0) {
        $user = mysqli_fetch_assoc($resultClient);
        if (!password_verify($data['pwd'], $user['client_pwd'])) {
            echo json_encode(["status"=>"error", "message"=>"Invalid password"]);
            exit;
        };
        unset($user['client_pwd']);
    } else {
        echo json_encode(["status"=>"error", "message"=>"Invalid email"]);
        exit;
    };
};

//création du token
$payload = [
    "iss" => "http://localhost",
    "aud" => "http://localhost",
    "iat" => time(),
    "exp" => time() + (60*60),
    "user" => $user
];
$secret_key = $_ENV['SECRET_KEY'];
$jwt = JWT::encode($payload, $secret_key, 'HS256');
    echo json_encode(["status"=>"success", "message"=>"Login successful", "token"=>$jwt]);
?>

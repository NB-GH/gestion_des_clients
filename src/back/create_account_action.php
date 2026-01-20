<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

require_once __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;

//utilisation de variables d'environnement
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();

include __DIR__."/database.php";

if (!class_exists(\Dotenv\Dotenv::class)) {
    echo json_encode(['status'=>"error", 'message'=>"Dotenv class not loaded"]);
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
    !isset($data['firstname'])||
    !isset($data['name'])||
    !isset($data['email'])||
    !isset($data['pwd'])||
    !isset($data['conseillerFirstname'])||
    !isset($data['conseillerName'])
){
    echo json_encode(["status"=>"error", "message"=>"Invalid input"]);
    exit;
}
$pwd = password_hash($data['pwd'], PASSWORD_BCRYPT);

//verification si le compte existe déjà
$stmt = mysqli_prepare($conn, "SELECT * FROM clients WHERE client_email = ?");
mysqli_stmt_bind_param($stmt, "s", $data['email']);
mysqli_stmt_execute($stmt);
$checkClient = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
if (mysqli_num_rows($checkClient) > 0) {
    echo json_encode(["status"=>"error", "message"=>"Account already exists!"]);
    exit;
}else{
    $stmt = mysqli_prepare($conn, "SELECT * FROM conseillers WHERE conseiller_email = ?");
    mysqli_stmt_bind_param($stmt, "s", $data['email']);
    mysqli_stmt_execute($stmt);
    $checkConseiller = mysqli_stmt_get_result($stmt);
    mysqli_stmt_close($stmt);
    if (mysqli_num_rows($checkConseiller) > 0) {
        echo json_encode(["status"=>"error", "message"=>"Account already exists!"]);
        exit;
    };
};

//test sur les nom et prénom du conseiller correspondant
$stmt = mysqli_prepare($conn, "SELECT conseiller_id FROM conseillers WHERE conseiller_firstname = ? AND conseiller_name = ?");
mysqli_stmt_bind_param($stmt, "ss", $data['conseillerFirstname'], $data['conseillerName']);
mysqli_stmt_execute($stmt);
mysqli_stmt_bind_result($stmt, $conseillerId);
mysqli_stmt_fetch($stmt);
mysqli_stmt_close($stmt);
if (!$conseillerId) {
    echo json_encode(["status"=>"error", "message"=>"Invalid conseiller firstname or name!"]);
    exit;
};

//création du compte
$stmt = mysqli_prepare($conn, "INSERT INTO clients (client_firstname, client_name, client_email, client_pwd, conseiller_id) VALUES (?,?,?,?,?)");
mysqli_stmt_bind_param($stmt, "ssssi", $data['firstname'], $data['name'], $data['email'], $pwd, $conseillerId);
$addClient = mysqli_stmt_execute($stmt);
mysqli_stmt_close($stmt);
if ($addClient) {
    echo json_encode(["status"=>"success", "message"=>"Created account successful"]);
} else {
    echo json_encode(["status"=>"error", "message"=>mysqli_error($conn)]);
};
?>
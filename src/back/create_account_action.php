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
mysqli_begin_transaction($conn);
try {
    $stmtClients = mysqli_prepare($conn, "INSERT INTO clients (client_firstname, client_name, client_email, client_pwd) VALUES (?,?,?,?)");
    mysqli_stmt_bind_param($stmtClients, "ssss", $data['firstname'], $data['name'], $data['email'], $pwd);
    if (!mysqli_stmt_execute($stmtClients)) {
        throw new Exception(mysqli_stmt_error($stmtClients));
    }
    $clientId = mysqli_insert_id($conn);
    mysqli_stmt_close($stmtClients);
    $stmtAssoc = mysqli_prepare($conn, "INSERT into conseiller_du_client (client_id, conseiller_id) VALUES (?,?)");
    mysqli_stmt_bind_param($stmtAssoc, "ii", $clientId, $conseillerId);
    if (!mysqli_stmt_execute($stmtAssoc)){
        throw new Exception(mysqli_stmt_error($stmtAssoc));
    }
    mysqli_stmt_close($stmtAssoc);
    mysqli_commit($conn);
    echo json_encode(["status"=>"success", "message"=>"Created account successful"]);
} catch(Exception $e) {
    mysqli_rollback($conn);
    echo json_encode(["status"=>"error", "message"=>$e->getMessage()]);
};

// il me reste à modifier toutes les requetes SQL de login, et des rdvs
?>
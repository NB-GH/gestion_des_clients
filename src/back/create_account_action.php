<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Method: POST, OPTIONS");
header("Content-Type: application/json");

require_once __DIR__ . '/vendor/autoload.php';

use Dotenv\Dotenv;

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
$input = file_get_contents("php://input");
$data = json_decode($input, true);
if (
    !isset($data['firstname'])||
    !isset($data['name'])||
    !isset($data['email'])||
    !isset($data['pwd'])
){
    echo json_encode(["status"=>"error", "message"=>"Invalid input"]);
    exit;
}
// $firstname = mysqli_real_escape_string($conn, $data['firstname']);
// $name = mysqli_real_escape_string($conn, $data['name']);
// $email = mysqli_real_escape_string($conn, $data['email']);
$pwd = password_hash($data['pwd'], PASSWORD_BCRYPT);

$stmt = mysqli_prepare($conn, "SELECT * FROM clients WHERE client_email = ?");
mysqli_stmt_bind_param($stmt, "i", $data['email']);
mysqli_stmt_execute($stmt);
$checkClient = mysqli_stmt_get_result($stmt);
mysqli_stmt_close($stmt);
if (mysqli_num_rows($checkClient) > 0) {
    echo json_encode(["status"=>"error", "message"=>"Account already exists!"]);
    exit;
}
$stmt = mysqli_prepare($conn, "INSERT INTO clients (client_firstname, client_name, client_email, client_pwd) VALUES (?,?,?,?)");
mysqli_stmt_bind_param($stmt, "ssss", $data['firstname'], $data['name'], $data['email'], $pwd);
$addClient = mysqli_stmt_execute($stmt);
mysqli_stmt_close($stmt);
if ($addClient) {
    echo json_encode(["status"=>"success", "message"=>"Created account successful"]);
} else {
    echo json_encode(["status"=>"error", "message"=>$conn['error']]);
};
?>
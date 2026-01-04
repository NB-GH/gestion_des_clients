<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Method: POST, OPTIONS");
header("Content-Type: application/json");

include "database.php";
require __DIR__.'/vendor/autoload.php';
use Dotenv\Dotenv;
$dotenv = Dotenv::createImmutable(__DIR__);
$dotenv->load();


use Firebase\JWT\JWT;
use Firebase\JWT\Key;

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
};
$input = file_get_contents("php://input");
$data = json_decode($input, true);
if (
    !isset($data['email'])||
    !isset($data['pwd'])
){
    echo json_encode(["status"=>"error", "message"=>"Missing credentials"]);
    exit;
}
$email = mysqli_real_escape_string($conn, $data['email']);
$pwd = $data['pwd'];
$result = mysqli_query($conn, "SELECT * FROM clients WHERE client_email='$email' UNION SELECT * FROM conseillers WHERE conseiller_email='$email' LIMIT 1");
if (mysqli_num_rows($result) === 0) {
    echo json_encode(["status"=>"error", "message"=>"Invalid email"]);
    exit;
}
$receivedAccount = mysqli_fetch_assoc($result);
if ($receivedAccount === ['client_id', 'client_firstname', 'client_name', 'client_email', 'client_pwd']) {
    $user = [
        'id'=>`$receivedAccount.client_id`,
        'firstname'=>`$receivedAccount.client_firstname`,
        'name'=>`$receivedAccount.client_name`,
        'email'=>`$receivedAccount.client_email`,
        'pwd'=>`$receivedAccount.client_pwd`
    ];
} elseif ($receivedAccount === ['conseiller_id', 'conseiller_firstname', 'conseiller_name', 'conseiller_email', 'conseiller_pwd']) {
    $user = [
        'id'=>`$receivedAccount.conseiller_id`,
        'firstname'=>`$receivedAccount.conseiller_firstname`,
        'name'=>`$receivedAccount.conseiller_name`,
        'email'=>`$receivedAccount.conseiller_email`,
        'pwd'=>`$receivedAccount.conseiller_pwd`
    ];
};
echo ($user);
if ( !password_verify($pwd, $user['pwd'])) {
    echo json_encode(["status"=>"error", "message"=>"Invalid password"]);
    exit;
}

$payload = [
    "iss" => "http://localhost",
    "aud" => "http://localhost",
    "iat" => time(),
    "exp" => time() + (60*60),
    "user" => [
        "id" => isset($user['id']),
        "firstname" => isset($user['firstname']),
        "name" => isset($user['name']),
        "email" => isset($user['email'])
    ]
];
$secret_key = $_ENV['SECRET_KEY'];
$jwt = JWT::encode($payload, $secret_key, 'HS256');
echo json_encode(["status"=>"success", "message"=>"Login successful", "token"=>$jwt]);
?>

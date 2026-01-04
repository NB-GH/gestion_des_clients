<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Method: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD']==='OPTIONS'){
    http_response_code(200);
    exit;
}
include "database.php";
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
$firstname = mysqli_real_escape_string($conn, $data['firstname']);
$name = mysqli_real_escape_string($conn, $data['name']);
$email = mysqli_real_escape_string($conn, $data['email']);
$pwd = password_hash($data['pwd'], PASSWORD_BCRYPT);
$check = mysqli_query($conn, "SELECT * FROM clients WHERE client_email='$email'");
if (mysqli_num_rows($check) > 0) {
    echo json_encode(["status"=>"error", "message"=>"Account already exists!"]);
    exit;
}
$sql = "INSERT INTO clients (client_firstname, client_name, client_email, client_pwd) VALUES ('$firstname', '$name', '$email', '$pwd')";
if (mysqli_query($conn, $sql) === TRUE) {
    echo json_encode(["status"=>"success", "message"=>"Created account successful"]);
} else {
    echo json_encode(["status"=>"error", "message"=>$conn['error']]);
};
?>
<!DOCTYPE html>
    <?php
    $postData = array_map('htmlspecialchars', $_POST);
    $link = mysqli_connect('localhost','root','','gestion_des_clients');
    if (isset($postData['prenom'], $postData['nom'], $postData['email'], $postData['pwd'])) {

        $prenom = $postData['prenom'];
        $nom = $postData['nom'];
        $email = $postData['email'];
        $pwd = $postData['pwd'];
        $checkQuery = "SELECT 'client_email' FROM `clients` WHERE 'client_email' = '$email'";
        $result = mysqli_query($link, $checkQuery);   
        if (mysqli_nums_rows($result)<=0) {
            $query = "INSERT into `clients` (client_firstname, client_name, client_email, client_pwd) VALUES ('$prenom', '$nom', '$email', '".hash('sha256', $pwd)."')";
            mysqli_query($link, $query); 
        };
        try{
        header(__DIR__.'/dashboard.php');
        }catch (e) {
           echo('error') ;
        };
    }; 
    ?>

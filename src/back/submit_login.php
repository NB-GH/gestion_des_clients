<?php
session_start();
$postData= $_POST;

if(isset($postData['email']) && isset($postData['pwd'])) {
    if (!filter_var($postData['email'], FILTER_VALIDATE_EMAIL)) {
        $_SESSION['LOGIN_ERROR_MESSAGE'] = 'L\'id de connexion doit être une adresse mail valide.';
    }else{
        foreach ($clients as $client) {
            // $user= [$id_user = "bdd@exemple.com", $pwd_user = "bdd"];
            if (
                $postData['email']===$client['client_email'] &&
                $postData['pwd']===$client['client_pwd']
            ){
                $_SESSION[LOGGED_USER]=[
                    'email' => $client['client_ email'],
                    'prenom_connecte' => $client['client_prenom'] 
                ];
                redirectToUrl(__DIR__.'/dashboard.php') ;
            };
        };
               
        foreach ($conseillers as $conseiller) {
            if (
                $postData['email']===$conseiller['conseiller_email'] &&
                $postData['pwd']===$conseiller['conseiller_pwd']
            ){
                $_SESSION[LOGGED_USER]=[
                    'email' => $conseiller['conseiller_ email'],
                    'prenom_connecte' => $conseiller['conseiller_prenom'] 
                ];
                redirectToUrl(__DIR__.'/dashboard.php') ;
            };
        };
        if (!isset($_SESSION[LOGGED_USER])) {
            $_SESSION['LOGIN_ERROR_MESSAGE']=sprintf(
                'Ces informations ne permettent pas de vous identifier. Veuillez recommencer.');
            redirectToUrl(__DIR__.'/index.php');
        };
    };
};

<?php
header('Access-Control-Allow-Origin: http://localhost:3000');
$user = $_POST['conseiller'];
echo ("Hello from server: $user");
?>


<!-- H2PROG.COM -->

<?php
$pdo = new PDO("mysql:host=localhost;dbname=wsite;charset=utf8","root","");
$stmt = $pdo->prepare("SELECT * FROM rdv");
$stmt->execute();
$rdv = $stmt->fetchAll(PDO::FETCH_ASSOC); 
$stmt->closeCursor();
$infos = json_encode($rdv);
?> 

<div id="composant_react">
    <?= $infos; ?>
</div>
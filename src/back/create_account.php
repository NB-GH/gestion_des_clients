<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <title>Talyscom - Créez votre compte</title>
        <link rel="stylesheet" href="../front/style.css">
        <!-- <script defer src='https://cdn.jsdelivr.net/npm/fullcalendar@6.1.19/index.global.min.js'></script>
		<script defer type="module" src="./front/App.jsx"></script> -->
    </head>
    <body>
        <main>
            <div>
                Nous sommes heureux de vous accueillir parmi nous<br>
                Merci de créez votre compte. <br>
                Il vous permettra d'accéder à votre calendrier de rendez vous avec votre conseiller commercial.
                Vous pourrez aussi réserver, modifier ou annuler un rendez vous avec lui.
            </div>
            <section className="bulle">
                <div>Nous avons besoin de votre prénom et de votre nom.
                    Pour vous connecter, vous aurez besoin de votre adresse mail et d'un mot de passe.
                </div>
                <form action="account_created.php" method="post">
                    <div className="div-form">
                        <label for="prenom">Votre prénom</label><br>
                        <input type="text" name="prenom" id="prenom" required>
                    </div>
                    <div className="div-form">
                        <label for="nom">Votre nom</label><br>
                        <input type="text" name="nom" id="nom" required>
                    </div>
                    <div className="div-form">
                        <label for="email">Votre adresse mail</label><br>
                        <input type="email" name="email" id="email" required>
                    </div>
                    <div className="div-form">
                        <label for="pwd">Votre mot de passe</label><br>
                        <input type="password" name="pwd" id="pwd" required>
                    </div>
                    <div className="div-form">
                        <button type="submit">Je crée mon compte</button>
                    </div>
                </form>
            </section>
        </main>
        <footer>
            <div className="copyright">© Copyright pour Talyscom</div>
        </footer>
    </body>
</html>

<?php include_once(__DIR__.'/account_created.php')
?>
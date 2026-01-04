<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <title></title>
        <link rel="stylesheet" href="../front/style.css">
        <!-- <script defer src='https://cdn.jsdelivr.net/npm/fullcalendar@6.1.19/index.global.min.js'></script>
		<script defer type="module" src="./front/App.jsx"></script> -->
    </head>
    <body>
        <main>
            <div>
                Nous sommes heureux de vous revoir.<br>
                Merci de vous connecter pour accéder à votre compte.
            </div>
            <section className="bulle">
                <form action="dashboard.php" method="post">
                    <div className="div-form">
                        <label for="email">Votre adresse mail</label><br>
                        <input type="email" name="email" id="email" required>
                    </div>
                    <div className="div-form">
                        <label for="pwd">Votre mot de passe</label><br>
                        <input type="password" name="pwd" id="pwd" required>
                    </div>
                    <div className="div-form">
                        <button type="submit">Je me connecte</button>
                    </div>
                </form>
            </section>
        </main>
        <footer>
            <div className="copyright">© Copyright pour Talyscom</div>
        </footer>
    </body>
</html>



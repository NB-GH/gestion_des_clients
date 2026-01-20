import Footer from "./Footer"
import { Link } from "react-router";
import Header from "./Header"
import { useEffect } from "react";

export default function Error() {
    useEffect(()=> {
        document.title = 'Talyscom - Erreur'
    });
    return(
        // page d'erreur pour toutes les pages inexistantes
        <>
            <Header />
            <main>
                <h1>Erreur !</h1>
                <div>
                    <h2>Not Found - Error 404</h2>
                    La page que vous rechercher ne semble pas exister. <br/>
                    Revenez à la <strong><Link to="/home" style={{color: "rgb(0, 0, 80)"}}>page d&apos;accueil</Link></strong>
                </div>
            </main>
            <Footer />
        </>
    );
};
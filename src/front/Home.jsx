import { useNavigate } from "react-router"
import Footer from "./Footer"
import Header from "./Header"
import { useEffect } from "react"

export default function Home() {
    useEffect(() => {
        document.title = 'Talyscom - Rejoignez nous';
    })
    const navigate = useNavigate();
    return(
        // page d'accueil du site : choix connexion ou création de compte 
        <>
            <Header />
                <main>
                    <h1>Rejoignez nous</h1>
                    <div>
                        Connectez vous à votre compte <br />
                        Ou créez votre compte si vous n&apos;en avez pas.
                    </div>
                    <section>
                        <button onClick={()=> navigate("/login", {replace: true})} id="btn-con">Connectez vous</button>
                        <button onClick={() => navigate("/create_account", {replace: true})} id="btn-acc">Créez votre compte</button>
                    </section>
                </main>
            <Footer />
        </>
        )
    }
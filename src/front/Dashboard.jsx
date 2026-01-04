import Footer from "./Footer"
import Header from "./Header"
import Calendar from "./Calendar"
import { useEffect } from "react";
import Logout from "./Logout";

export default function Dashboard () {
    useEffect(() => {
        document.title = 'Talyscom - Tableau de bord';
    });
    return(
        <>
            <Header />
            <Logout />
            <main>
                <h1>Votre tableau de bord</h1>
                <div>
                    Voici une interface pour réserver un rendez-vous avec votre conseiller commercial.
                </div>
                {/*<PrivateRoute>*/<Calendar />/*</PrivateRoute>*/}
            </main>
            <Footer />
        </>
        )
    }
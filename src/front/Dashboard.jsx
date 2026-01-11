import Footer from "./Footer"
import Header from "./Header"
import Calendar from "./Calendar"
import { useEffect,useState } from "react";
import { useNavigate } from "react-router";
import Logout from "./Logout";
import { jwtDecode } from "jwt-decode";

export default function Dashboard () {
    useEffect(() => {
        document.title = 'Talyscom - Tableau de bord';
    });
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    useEffect(()=> {
        const token = localStorage.getItem("token");
        if(!token) {
            navigate("/login");
            return;
        }
        try{
            const decoded = jwtDecode(token);
            setUser(decoded.user);
            console.log(decoded.user);
        } catch (error) {
            console.error("Invalid token: ", error);
            localStorage.removeItem("token");
            navigate("/login");
        }
    },[navigate]);
    if (!user) return (<p>Chargement...</p>);
    return(
        <>
            <Header />
            <Logout user={user} setUser={setUser} />
            <main>
                <h1>Votre tableau de bord</h1>
                <div>
                    Bonjour {user.client_firstname},<br/>
                    Cette interface vous permettra de réserver un rendez-vous avec votre conseiller commercial. <br/>
                    Pour réserver un rendez-vous, cliquez sur la demi-heure qui vous convient et confirmez la réservation. <br/>
                    Pour annuler un rendez-vous, cliquez sur le rendez-vous et confirmez l'annulation. <br/>
                    Pour décaler un rendez vous, déplacez le rendez-vous sur la demi-heure qui vous convient et confirmez la modification.
                </div>
                {/*<PrivateRoute>*/<Calendar user={user} setUser={setUser}/>/*</PrivateRoute>*/}
            </main>
            <Footer />
        </>
        )
    }
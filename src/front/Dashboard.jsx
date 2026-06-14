import Footer from "./Footer"
import Header from "./Header"
import CalendarClient from "./CalendarClient"
import PrivateRoute from "./PrivateRoute";
import { useEffect,useState } from "react";
import { useNavigate } from "react-router";
import Logout from "./Logout";
import { jwtDecode } from "jwt-decode";
import CalendarConseiller from "./CalendarConseiller";
import Services from "./Services";

export default function Dashboard () {
    useEffect(() => {
        document.title = 'Talyscom - Tableau de bord';
    });
    const [user, setUser] = useState({});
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
        } catch (error) {
            console.error("Invalid token: ", error);
            localStorage.removeItem("token");
            navigate("/login");
        }
    },[navigate]);
    if (!user) return (<p>Chargement...</p>);
    return(
        // tableau de bord où s'affiche le calendrier, nuances 
        // entre le client connecté et le conseiller connecté
        // accès privés vers CalendarClient.jsx et CalendarConseiller.jsx
        <>
            <Header />
            <Logout user={user} setUser={setUser} />
            <main>
                <h1>Votre tableau de bord</h1>
                {user.client_id && <><div>
                    Bonjour {user.client_firstname},<br/>
                    Cette interface vous permettra de gérer vos rendez-vous avec votre conseiller informatique {user.conseiller_firstname } {user.conseiller_name}. <br/>
                    Pour <strong>réserver</strong> un rendez-vous, <strong>cliquez</strong> sur la demi-heure qui vous convient et confirmez <strong>la réservation</strong>. <br/>
                    Pour <strong>annuler</strong> un rendez-vous, <strong>cliquez</strong> sur le rendez-vous et confirmez <strong>l&apos;annulation</strong>. <br/>
                    Pour <strong>décaler</strong> un rendez-vous, <strong>déplacez</strong> le rendez-vous sur la demi-heure qui vous convient et confirmez <strong>la modification</strong>. <br/>
                    <small>Aucune action n&apos;est possible ni sur un rendez-vous passé, ni dans les 48 heures qui précedent un rendez-vous.</small>
                </div>
                <PrivateRoute><CalendarClient/></PrivateRoute></>}
                {user.conseiller_id && <><div>
                    Bonjour {user.conseiller_firstname},<br/>
                    Cette interface vous permettra de suivre les rendez-vous que vos clients ont réservé. <br/>
                    Pour <strong>lire</strong> les informations qui concernent un rendez-vous, <strong>cliquez dessus.</strong><br/>
                </div>
                <PrivateRoute><CalendarConseiller/></PrivateRoute></>}
                <PrivateRoute><Services user={user}/></PrivateRoute>
            </main>
            <Footer />
        </>
        )
    }
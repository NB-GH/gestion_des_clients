import Header from "./Header"
import Footer from "./Footer"
import { useState,useEffect } from "react";
import { useNavigate } from "react-router";

export default function Login() {
    useEffect(() => {
        document.title = 'Talyscom - Connectez vous';
    });

    const [formData, setFormData] = useState({
        email: "",
        pwd: ""
    });
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const navigate = useNavigate();

    // fonction qui gère la requête API vers login_action.php
    // pour se connecter à son compte et créer un token
    const handleSubmit = async (e) => {
        e.preventDefault();
        const {email, pwd} = formData;
        if (!email || !pwd) {
            setErrorMessage("Merci de renseigner les informations correctes.");
            return;
        };
        try{
            const apiPath = import.meta.env.VITE_API_ROOT;
            const response = await fetch(
                `${apiPath}/login_action.php`,{
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email, pwd})
                });
            const data = await response.json();
            if (data.status === "success") {
                localStorage.setItem("token", data.token);
                setSuccessMessage(data.message|| "Logged succeed !");
                setErrorMessage("");
                setFormData({
                    email: "",
                    pwd: ""
                });
                setTimeout(() => {navigate("/dashboard")
                }, 1000);
            } else {
                setErrorMessage(data.message || "Logged failed !");
                setSuccessMessage("");
            }
        } catch (err) {
            console.error("Error :", err)
            setErrorMessage("Server connection error");
            setSuccessMessage("");
        };
    };      
    return(
        // connexion au compte avec l'adresse mail et 
        // le mot de passe, accès privé vers Dashboard.jsx
        <>
            <Header />
            <main>
                <h1>Connectez vous</h1>
                <div>
                    Nous sommes heureux de vous revoir.<br/>
                    Merci de vous connecter pour accéder à votre compte.
                </div>
                <section className="bulle">
                    <form onSubmit={handleSubmit} method="post">
                        <div className="div-form">
                            <label htmlFor="email">Votre adresse mail</label><br/>
                            <input type="email" name="email" id="email" value={formData.email} onChange={(e) => {setFormData({...formData, email: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="pwd">Votre mot de passe</label><br/>
                            <input type="password" name="pwd" id="pwd" value={formData.pwd} onChange={(e) => {setFormData({...formData, pwd: e.target.value})}} required/>
                        </div>
                        {errorMessage && (<div className="alert alert-danger" role="alert">{errorMessage}</div>)}
                        {successMessage && (<div className="alert alert-success" role="alert">{successMessage}</div>)}
                        <div className="div-form">
                            <button type="submit">Je me connecte</button>
                        </div>
                    </form>
                </section>
            </main>
            <Footer />
        </>
    )
}
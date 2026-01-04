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

    const handleSubmit = async (e) => {
        e.preventDefault();
        const {email, pwd} = formData;
        if (!email || !pwd) {
            setErrorMessage("Merci de renseigner les informations correctes.");
            return;
        };
        try{
            const apiPath = import.meta.env.VITE_API_ROOT;
            console.log(apiPath);
            console.log(import.meta.env)
            const response = await fetch(
                `${apiPath}/login_action.php`,{
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({email, pwd})
                });
            const text = await response.text();
            console.log("Réponse brute login:", text);
        
            try {
            const data = JSON.parse(text);
            console.log("Login response parsed:", data);
            console.log("Server response:", data);
            if (data.status === "success") {
                localStorage.setItem("token", data.token);
                setSuccessMessage(data.message);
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
            }catch(parseError){
                console.error("error parsing.json", parseError)
            }
        } catch (err) {
            setErrorMessage("Server error :"+ err.message);
            setSuccessMessage("");
        }
    };      
    return(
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
import Header from "./Header"
import Footer from "./Footer"
import { useState,useEffect } from "react";
import { useNavigate } from "react-router";

export default function CreateAccount() {
    useEffect(() => {
        document.title = 'Talyscom - Créez votre compte';
    });

    const [formData, setFormData] = useState({
        firstname: "",
        name: "",
        email: "",
        pwd: "",
        conseillerFirstname: "",
        conseillerName: ""
    });
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const {firstname, name, email, pwd, conseillerFirstname, conseillerName} = formData;
        if (!firstname || !name || !email || !pwd || !conseillerFirstname || !conseillerName) {
            setErrorMessage("Il manque des informations, merci de les renseigner.")
            return;
        };
        try {
            const apiPath = import.meta.env.VITE_API_ROOT;
            console.log(apiPath);
            console.log(import.meta.env);
            const response = await fetch(
                `${apiPath}/create_account_action.php`,{
                    method: 'POST',
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({firstname, name, email, pwd, conseillerFirstname, conseillerName}),
                });
            const text = await response.text();
            console.log("Réponse brute login:", text);
            try {
            const data = JSON.parse(text);
            if (data.status === "success") {
                setSuccessMessage(data.message);
                setErrorMessage("");
                setFormData({
                    firstname: "",
                    name: "",
                    email: "",
                    pwd: "",
                    conseillerFirstname: "",
                    conseillerName: ""
                });
                setTimeout(() => {navigate("/login");
                }, 2000);
            }else{
                setErrorMessage(data.message || "Created account failed !");
                setSuccessMessage("");
            }
            }catch(parseError){
                console.error("error parsing.json", parseError)
            }
        } catch (err) {
            console.error("Fetch Error :", err);
            setErrorMessage("Server error or CORS issue");
            setSuccessMessage("");            
        }
    }; 
    return(
        <>
            <Header />
            <main>
                <h1>Créez votre compte</h1>
                <div>
                    Nous sommes heureux de vous accueillir parmi nous<br/>
                    Merci de créez votre compte. <br/>
                    Il vous permettra d&apos;accéder à votre calendrier de rendez vous avec votre conseiller commercial.
                    Vous pourrez aussi réserver, modifier ou annuler un rendez vous avec lui.
                </div>
                <section className="bulle">
                    <div>
                        Nous avons besoin de votre prénom et de votre nom, ainsi que de ceux de votre conseiller commercial, qui vous ont été communiqués en agence.
                        Pour vous connecter, vous aurez besoin d&apos;une adresse mail et d&apos;un mot de passe.
                    </div>
                    <form onSubmit={handleSubmit} method="post">
                        <div className="div-form">
                            <label htmlFor="prenom">Votre prénom</label><br/>
                            <input type="text" name="prenom" id="prenom" value={formData.firstname} onChange={(e) => {setFormData({...formData, firstname: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="nom">Votre nom</label><br/>
                            <input type="text" name="nom" id="nom" value={formData.name} onChange={(e) => {setFormData({...formData, name: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="email">Votre adresse mail</label><br/>
                            <input type="email" name="email" id="email" value={formData.email} onChange={(e) => {setFormData({...formData, email: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="pwd">Votre mot de passe</label><br/>
                            <input type="password" name="pwd" id="pwd" value={formData.pwd} onChange={(e) => {setFormData({...formData, pwd: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="conseiller_firstname">Prénom du conseiller</label><br/>
                            <input type="text" name="conseiller_firstname" id="conseiller_firstname" placeholder="respectez l'orthographe" value={formData.conseillerFirstname} onChange={(e) => {setFormData({...formData, conseillerFirstname: e.target.value})}} required/>
                        </div>
                        <div className="div-form">
                            <label htmlFor="conseiller_name">Nom du conseiller</label><br/>
                            <input type="text" name="conseiller_name" id="conseiller_name" placeholder="respectez l'orthographe" value={formData.conseillerName} onChange={(e) => {setFormData({...formData, conseillerName: e.target.value})}} required/>
                        </div>
                        {errorMessage && (<div className="alert alert-danger" role="alert">{errorMessage}</div>)}
                        {successMessage && (<div className="alert alert-success" role="alert">{successMessage}</div>)}
                        <div className="div-form">
                            <button type="submit">Je crée mon compte</button>
                        </div>
                    </form>
                </section>
            </main>
            <Footer />
        </>
    );
};
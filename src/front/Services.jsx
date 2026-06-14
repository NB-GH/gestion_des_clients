import { useNavigate } from "react-router";
import { useEffect, useState, useRef } from "react";

export default function Services({user}){
    const [services, setServices] = useState([]);
    const initialIds = useRef([]);
    const [checkData, setCheckData] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    async function loadServices(){
        try{
            const apiPath = import.meta.env.VITE_API_ROOT;
            const response = await fetch(
                `${apiPath}/load_services_action.php`,{
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
                });
            const data = await response.json();
            if(data.status ==="success"){
                setSuccessMessage(data.message|| "Loading services succeed !");
                setErrorMessage("");
                setServices(data.services);
                initialIds.current = data.user_services_ids;
                setCheckData(initialIds.current);
                } else {
                setErrorMessage(data.message || "Loading to services failed !");
                setSuccessMessage("");
            }
        } catch (err) {
            console.error("Error :", err)
            setErrorMessage("Server connection error");
            setSuccessMessage("");
        };
    };
    
    useEffect(() => {
        if(user){
          loadServices();
        }else{
          navigate("/login");
        }}, [navigate]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if ((checkData === null) ||
            ((checkData.length == initialIds.current.length) &&
            (checkData.every(id => initialIds.current.includes(id))))
        ) {
            setErrorMessage("Le choix des services est mal renseigné.")
            return;
        };

        try {
            const apiPath = import.meta.env.VITE_API_ROOT;
            const response = await fetch(
                `${apiPath}/check_services_action.php`,{
                    method: 'POST',
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(checkData),
                });
            const data = await response.json();
            if (data.status === "success") {
                setSuccessMessage(data.message|| "Check services succeed !");
                setErrorMessage("");
                setCheckData([]);
                loadServices();
            }else{
                setErrorMessage(data.message || "Check services failed !");
                setSuccessMessage("");
            }
        } catch (err) {
            console.error("Error :", err)
            setErrorMessage("Server connection error");
            setSuccessMessage("");
        };
    };

    return (<>
        <h2>Services</h2>
        <section className="bulle">
            {user.conseiller_id && <p>Choisissez parmi ces options les services correspondants à vos compétences</p>}
            {user.client_id && <p>Choisissez parmi ces options les services sur lesquels vous souhaitez être assistés</p>}
            <form onSubmit={handleSubmit} method="post">
                {services.map((srv)=>(
                    <label key={srv.service_id}>
                    <input 
                        type="checkbox" 
                        id={srv.service_id} 
                        value={srv.service_nom}
                        defaultChecked={checkData.includes(srv.service_id)}
                        onChange={(e) => {
                            const id = parseInt(e.target.id);
                            setCheckData(prev =>
                                e.target.checked 
                                ? prev.includes(id)
                                    ? prev 
                                    : [...prev, id] 
                                : prev.filter(i => i !== id)
                                )
                        }}
                    />
                    {srv.service_nom}
                    </label>))}
                {errorMessage && (<div className="alert alert-danger" role="alert">{errorMessage}</div>)}
                {successMessage && (<div className="alert alert-success" role="alert">{successMessage}</div>)}
                <button type="submit">Soumettre</button>
            </form>
        </section>
    </>
    );
};
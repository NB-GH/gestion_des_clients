import { useNavigate } from "react-router";

export default function Services(){
    const [services, setServices] = useState([]);
    const [checkData, setCheckData] = useState({id: "", name: ""});
    const [, setErrorMessage] = useState("");
    const [, setSuccessMessage] = useState("");
    const navigate = useNavigate();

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
                const inputsServices = (data.services||[]).map((srv)=>({"<input type="checkbox" id="${srv.service_id}" value="${srv.service_nom}" onChange={(e) => {setCheckData({...checkData, id:e.target.id, name: e.target.value})} />"}));
                setServices(inputsServices);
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
        if(token){
          loadRdv();
        }else{
          navigate("/login");
        }}, [navigate]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        const {service_id, user.id} = checkData;
        if (!id || !name) {
            setErrorMessage("Le choix des services est mal renseigné.")
            return;
        };
        try {
            const apiPath = import.meta.env.VITE_API_ROOT;
            const response = await fetch(
                `${apiPath}/create_services_action.php`,{
                    method: 'POST',
                    headers: {"Content-Type": "application/json"},
                    body: JSON.stringify({id, name}),
                });
            const data = await response.json();
            if (data.status === "success") {
                setSuccessMessage(data.message|| "Choice services succeed !");
                setErrorMessage("");
                setFormData({
                    id:"",
                    name: ""
                });
            }else{
                setErrorMessage(data.message || "Choice services failed !");
                setSuccessMessage("");
            }
        } catch (err) {
            console.error("Error :", err)
            setErrorMessage("Server connection error");
            setSuccessMessage("");
        };
    };

    return (<>
        <h2>Services proposées</h2>
        <section className="bulle">
            <form onSubmit={handleSubmit} method="post">
                <select name="" id="">
                    {services}
                </select>
            </form>
            {errorMessage && (<div className="alert alert-danger" role="alert">{errorMessage}</div>)}
            {successMessage && (<div className="alert alert-success" role="alert">{successMessage}</div>)}
            <button type="submit">Soumettre</button>
        </section>
    </>
    );
};
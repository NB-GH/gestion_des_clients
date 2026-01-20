import { useNavigate } from "react-router";

export default function Logout ({user, setUser}) {
    const navigate = useNavigate();
    const handleSubmit = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");        
    };
    return (
        // bouton pour se déconnecter et supprimer le token
        <button id="btn-dec" onClick={handleSubmit}>Je me déconnecte</button>
    );
};
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function Logout () {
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
        } catch (error) {
            console.error("Invalid token: ", error);
            localStorage.removeItem("token");
            navigate("/login");
        }
    },[navigate]);
    if (!user) return (<p>Loading...</p>);
    const handleSubmit = () => {
    localStorage.removeItem("token");
    navigate("/login");        
    };
    return (
        <button id="btn-dec" onClick={handleSubmit}>Je me déconnecte</button>
    )
}
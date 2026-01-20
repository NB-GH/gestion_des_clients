import { Navigate } from "react-router";

export default function PrivateRoute ({children})  {
    // gère l'accès privé
    const token = localStorage.getItem("token");
    if(!token){
        return <Navigate to="/login" replace />;
    }
    return children;
};
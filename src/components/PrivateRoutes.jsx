import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export const PrivateRoutes = ({ children }) => {
    const { token, loading } = useAuth()
    if(loading) return <p>Cargando...</p>
    return token ? children : <Navigate to="/login"/>
}
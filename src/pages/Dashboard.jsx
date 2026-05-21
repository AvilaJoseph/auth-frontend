// src/components/Dashboard.jsx
import { useAuth } from '../context/AuthContext' // Ajusta la ruta interna
import { useNavigate } from 'react-router-dom'

export function Dashboard() {
    const { user, logout, loading } = useAuth()
    const navigate = useNavigate()

    if (loading) {
        return <div className="p-6 text-center">Cargando sesión...</div>
    }

    if (!user) {
        return (
            <div className="p-6 text-center">
                <p className="text-red-500 mb-4">No tienes acceso a esta pantalla.</p>
                <button 
                    onClick={() => navigate('/login')} 
                    className="bg-blue-500 text-white px-4 py-2 rounded">
                    Ir al Login
                </button>
            </div>
        )
    }

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    ¡Bienvenido, {user.nombre}!
                </h1>
                <button 
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors">
                    Cerrar Sesión
                </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h2 className="text-lg font-semibold mb-2">Tus Datos de Perfil:</h2>
                <p className="text-gray-600"><strong>ID de Usuario:</strong> {user.id}</p>
                <p className="text-gray-600"><strong>Email:</strong> {user.email}</p>
            </div>
        </div>
    )
}
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function AdminNavigation() {

    const navigator = useNavigate()

    const {logout} = useAuth()

    const handleLogout = ()=>{
        logout()
        navigator("/")
    }
    return (
        <div className="flex gap-3 bg-slate-800 justify-between w-full p-2 text-white fixed">
            <div className="flex gap-5">
                <div
                    title="Notifications"
                    className="flex font-bold"
                >
                </div>
            </div>
        </div>
    )
}

export default AdminNavigation

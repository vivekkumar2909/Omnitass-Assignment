import { useEffect, useState } from "react"
import API from "../api"
import { useNavigate } from "react-router-dom"

function Dashboard() {

    const [profile, setProfile] = useState({})
    const navigate = useNavigate()

    const token = localStorage.getItem("token")

    useEffect(() => {

        API.get("/profile", {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => setProfile(res.data))
            .catch(() => navigate("/"))

    }, [])

    const logout = async () => {

        await API.post("/logout", {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        localStorage.removeItem("token")

        navigate("/")
    }

    return (
        <div>

            <h2>Dashboard</h2>

            <p>{profile.message}</p>

            <p>User: {profile.username}</p>

            <p>Login Time: {profile.loginTime}</p>

            <button onClick={logout}>Logout</button>

        </div>
    )
}

export default Dashboard
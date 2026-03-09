import { useState } from "react"
import API from "../api"
import { useNavigate } from "react-router-dom"

function Login() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const navigate = useNavigate()

    const handleLogin = async () => {

        if (!username || password.length < 6) {
            return setError("Invalid input")
        }

        try {

            setLoading(true)

            const res = await API.post("/login", { username, password })

            localStorage.setItem("token", res.data.token)

            navigate("/dashboard")

        } catch (err) {

            setError("Invalid credentials")
            console.log(err)

        } finally {
            setLoading(false)
        }

    }

    return (
        <div>

            <h2>Login</h2>

            <input
                placeholder="username"
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLogin}>
                {loading ? "Loading..." : "Login"}
            </button>

            <p>{error}</p>

        </div>
    )
}

export default Login
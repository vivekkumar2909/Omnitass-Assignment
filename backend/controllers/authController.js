import jwt from "jsonwebtoken"
import { blacklist } from "../utils/tokenBlacklist.js"

const SECRET = "masai-secret"

export const login = (req, res) => {

    const { username, password } = req.body

    if (username !== "admin" || password !== "admin123") {
        return res.status(401).json({ message: "Invalid credentials" })
    }

    const token = jwt.sign(
        { username },
        SECRET,
        { expiresIn: "1h" }
    )

    res.status(200).json({ token })
}

export const profile = (req, res) => {

    res.status(200).json({
        username: req.user.username,
        message: "Welcome to dashboard",
        loginTime: new Date()
    })

}

export const logout = (req, res) => {

    const token = req.headers.authorization.split(" ")[1]

    blacklist.add(token)

    res.status(200).json({ message: "Logged out successfully" })

}
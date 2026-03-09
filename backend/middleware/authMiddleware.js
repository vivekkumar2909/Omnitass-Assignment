import jwt from "jsonwebtoken"
import { blacklist } from "../utils/tokenBlacklist.js"

const SECRET = "masai-secret"

export const verifyToken = (req, res, next) => {

    const authHeader = req.headers.authorization

    if (!authHeader)
        return res.status(401).json({ message: "Token missing" })

    const token = authHeader.split(" ")[1]

    if (blacklist.has(token))
        return res.status(403).json({ message: "Token logged out" })

    try {

        const decoded = jwt.verify(token, SECRET)

        req.user = decoded
        next()

    } catch (err) {

        return res.status(401).json({ message: "Invalid or expired token" })

    }
}
import jwt from "jsonwebtoken"
import type { JwtPayload } from "jsonwebtoken"

const jwtSecret = process.env.JWT_SECRET
if(!jwtSecret){
    throw new Error("JWT is not defined")
}

const JWT_SECRET :string = jwtSecret 

export function signToken(payload: object){
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: "1hrs"
    })
}

export function verifyToken(token: string): JwtPayload{
    return jwt.verify(token, JWT_SECRET) as JwtPayload
}
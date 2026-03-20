import express  from "express";
import bcrypt from "bcrypt"
import pool from "../../db.js"
import { signToken } from "../../utils/jwt.js";
import { verifyToken } from "../../utils/jwt.js";

const router = express.Router()

router.post("/signin", async(req, res)=>{
    const {email, password_hash} = req.body
    try{
        const query = await pool.query(
            `SELECT * FROM authentication
            WHERE email = $1
            `,
            [email]
        )
        if(query.rows.length === 0){
            res.status(400).json({error: "email not found"})
        }else{
            const user = query.rows[0]
            const validity = await bcrypt.compare(password_hash, user.password_hash)
            if(validity){
                const token = signToken({
                    id: user.id, email: user.email
                })
                const users = verifyToken(token)
                res.status(200).json({user: users, token: token})
            }else{
                res.status(401).json({error: "password"})
            }
        }
    }catch(err){
        console.error(err)
        res.status(500).json({error: 'internal sever error'})
    }
})

export default router
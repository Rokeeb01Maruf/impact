import express from "express"
import pool from "../../db.js"
import bcrypt from "bcrypt"

const router = express.Router()


router.post("/signup", async(req, res)=>{
    const {email, name, password_hash} = req.body
    const hash_password = await bcrypt.hash(password_hash, 10)
    if(!email || !password_hash){
        return res.status(400).json({error: "Email and Password are required"})
    }

    try{
        const result = await pool.query(`
            INSERT INTO authentication(email, name, password_hash)
            VALUES($1, $2, $3)
            RETURNING id, email, name, created_at`, 
        [email, name ?? null, hash_password]);
        res.status(200).json(result.rows)
    }catch(err:any){
        if(err.code === "23505"){
            return res.status(409).json({error: "Email already exist"})
        }
        console.error(err)
        res.status(500).json({error: "internal server error"})
    }
})
export default router
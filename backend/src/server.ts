import express from "express";
import cors from "cors"
import type { Request, Response } from "express";
import authRouter from "./routes/signup/auth"
import signIn from "./routes/signin/auth"
import "dotenv/config"


const app = express()
const PORT = 8000
app.use(express.json());
app.use(cors({
    origin: "http://localhost:3000",
    // methods: ["GET", "POST"],
    // allowedHeaders: ["content-Type"]
}))
app.use(authRouter)
app.use(signIn)


app.get("/", (req: Request, res: Response)=>{
    res.json({response: "You are now connected to the backend"})
})

app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`)
})

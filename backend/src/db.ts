import { Pool } from "pg"
import dotenv from "dotenv"
dotenv.config();

// const pool = new Pool({
//     connectionString: process.env.DATABASE_URL
// });

const pool = new Pool({
    user: "postgres",
    password: "Rokeeb.1234",
    host: "localhost",
    port: 5000,
    database: "impact"
})

export default pool
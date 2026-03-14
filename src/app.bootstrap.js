import express from "express"
import authrouter from "./modulus/auth/auth.controller.js"
import bookrouter from "./modulus/books/books.controller.js"
import logrouter from "./modulus/logs/logs.controller.js"
import dotenv from "dotenv"
import path from "path"
import { serverport, NODE_ENV } from "../config/config.services.js"
import { testdbconnection } from "./DB/connection.js"






async function bootstrap() {
    const app = express()
    const port = serverport
    await testdbconnection()
    app.use(express.json())
    app.use(authrouter)
    app.use(bookrouter)
    app.use(logrouter)
    //    app.use("/blog",blogrouter)











    app.use((error, req, res, next) => {
        return NODE_ENV == "dev"
            ? res.status(error.cause?.status ?? 500)
                .json({ errmsg: error.message, error, stack: error.stack })
            :
            res.status(error.cause?.status ?? 500)
                .json({ errmsg: error.message || "error ya 7ob" })
    }
    )


    app.get('/', (req, res) => res.send('Hello ya 7b welcome!'))
    app.listen(port, () => console.log(`every thing work on  this port ${port}!`))









}
export default bootstrap
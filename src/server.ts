import express from "express"
import router from "./router"


const app = express()


//Form reading  
app.use(express.json())
app.use('/' , router)


export default app
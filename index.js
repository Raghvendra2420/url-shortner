const express= require("express")
require('dotenv').config();
const URLroute = require("./routes/url")
const getURLroute = require("./routes/getURL")

const {connecToMongoDB}=require("./connect")

const app = express()
const PORT=8001
app.use(express.json())
connecToMongoDB()
app.use("/URL", URLroute)
app.use("/:shortId", getURLroute)
app.listen(PORT,()=>console.log(`server started a port ${PORT}`))
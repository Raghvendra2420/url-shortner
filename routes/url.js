const express = require("express")
const {handleUrlGenration} = require("../controllers/urlcontroller")

const router= express.Router()

router.post('/', handleUrlGenration)

module.exports=router
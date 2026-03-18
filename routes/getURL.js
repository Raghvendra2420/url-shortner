
const express = require("express")
const {handleRedirectUrl} = require("../controllers/redirectUrlController")

const router= express.Router()

router.get('/:shortId', handleRedirectUrl)

module.exports=router
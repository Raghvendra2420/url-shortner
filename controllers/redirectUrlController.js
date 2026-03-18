const URL = require("../models/url")

async function handleRedirectUrl (req,res) {
    const {shortId} = req.params
    const entry = await URL.findOneAndUpdate(
        {
        shortId
    },
    {
        $push:{
            visitHistory:{
                Timestamp:Date.now()
            }
        }
    }
);
res.redirect(entry.redirectUrl)
     
}
module.exports={
    handleRedirectUrl,
}
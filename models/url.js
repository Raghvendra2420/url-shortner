const mongoose= require("mongoose")

const URLschema = mongoose.Schema({
    shortId:{
         required:true,
        type:String,
        unique:true
    },
    redirectUrl:{
        required:true,
        type:String
    },
    visitHistory:[{ Timestamp:{type:Number}}],
   
},
 {timestamps:true}
)

const URL= mongoose.model("url",URLschema )
module.exports=URL
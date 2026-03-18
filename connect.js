// 
const mongoose = require("mongoose")
require('dotenv').config();

async function connecToMongoDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)

        console.log("✅ MongoDB Connected") // green color
    } catch (error) {
        console.error("❌ MongoDB Connection Failed")
        console.error(error.message)
        process.exit(1)
    }
}

module.exports = {
    connecToMongoDB,
}
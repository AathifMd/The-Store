const mongoose = require('mongoose');
require ('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOURI);
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

module.exports=connectDB;
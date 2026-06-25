const express=require("express");
const path=require("path");
const cors=require("cors");
const connectDB=require("./config/db");
const productRoutes=require("./routes/productRoutes");
require("dotenv").config();
const app=express();
app.use(express.json());
app.use(cors());
connectDB();
const PORT=process.env.PORT;
app.use("/api/products",productRoutes);
app.listen(PORT,()=>{
    console.log(`server listening on port ${PORT}`);
})
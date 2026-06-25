const express = require("express")
const {getProduct,postProduct,deleteProduct,updateProduct}=require("../controller/productController")
const router = express.Router();


router.get("/",getProduct)
router.post("/",postProduct)
router.delete("/:id",deleteProduct)
router.put("/:id",updateProduct)
module.exports = router
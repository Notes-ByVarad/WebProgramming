const express=require("express");
const router=express.Router();
const prodcontroller=require("../controller/productcontroller");
router.get("/getproducts",prodcontroller.getAllProducts)

router.get("/addproduct",prodcontroller.addProduct)
router.post("/addproduct",prodcontroller.insertProduct)
router.get("/edit/:pid",prodcontroller.showeditform)
router.post("/updateproduct",prodcontroller.updateProduct)

router.get("/delete/:pid",prodcontroller.deleteproduct)
module.exports=router;
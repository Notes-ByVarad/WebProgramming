const Product=require("../models/product");

const addProduct=(req,resp)=>{
    console.log("in addproducts");
    console.log(req.body);
    //rnder function display views
    //it will convert view name into 
    //  /views/productform.ejs
    //it will add prefix and suffix to the view
    //seetings are written in app.js  line 15 and 16
    resp.render("productform")
}
const insertProduct=async (req,resp)=>{
   console.log(req.body);
   //add data in mongodb
   await Product.create(req.body)
   console.log("Product added")
   resp.redirect("getproducts")

}

const getAllProducts=async (req,resp)=>{
    console.log("in getproducts")
    const products=await Product.find({});
    console.log(products);
    resp.render("index",{products})

}

//   /edit/12
const showeditform=async (req,resp)=>{
    const pid=req.params.pid;
    const product=await Product.findOne({pid});
    resp.render("editproduct",{product});

}

//update product in mongodb and then go back getproducts
const updateProduct=async (req,resp)=>{
    const pid=req.body.pid;
    await Product.findOneAndUpdate({pid},req.body)
    resp.redirect("getproducts")
     
}

const deleteproduct=async (req,resp)=>{
     const pid=req.params.pid;
     //delete product
     await Product.findOneAndDelete({pid},req.body)
    resp.redirect("/product/getproducts")
}

module.exports={addProduct,insertProduct,getAllProducts,showeditform,updateProduct,deleteproduct}
const mongoose=require("mongoose");
const productSchema=new mongoose.Schema({
    pid:{type:Number,required:true,unique:true},
    pname:{type:String,required:true},
    qty:{type:Number,required:true},
    price:{type:Number,required:true},
    mfgdate:{type:Date,default:Date.now()},
    expdate:{type:Date,required:true},
    instock:{type:String,required:true}
})

module.exports=mongoose.model("Product",productSchema)
//import all libraries
const express=require("express")
const app=express()
const bodyparser=require('body-parser')
const path=require("path")
const proutes=require('./routes/productroutes');
//to do the connection add following line
const db=require('./db/mydatabase');

//add middlewares
app.use(bodyparser.urlencoded({extended:false}))

//add setup details
app.use(express.static(path.join(__dirname,'public')))
app.set("view engine",'ejs');
app.set("views",path.join(__dirname,'views'))

//write url specific middlewares
app.use("/product",proutes)
//start the server
app.listen(4001,()=>{
    console.log("server started at port 4001")
})
const mongoose=require("mongoose")

//define mogodb connection url

const mongoUrl="mongodb://127.0.0.1:27017/authdb";

//to setup the connection

mongoose.connect(mongoUrl);

//get default object and save it in variable db
const db=mongoose.connection;

//if connection is successful, then it generates event  connected
//so write its handler
db.on("connected",()=>{
    console.log("connected to mongodbserver")
})

//if connection fails, then it generates event  error
//so write its handler
db.on("error",(err)=>{
    console.log("error occured",err);
})

//if connection disconnects, then it generates event  disconnected
//so write its handler
db.on("disconnected",()=>{
    console.log("disconnected from mongodbserver")
})
module.exports=db;
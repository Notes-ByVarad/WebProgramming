const express=require("express")
//to create object
const app=express();
const bodyparser=require("body-parser")
const m1=require('../server3module')

app.use(bodyparser.urlencoded({extended:false}))
//middlewares
app.use((req,resp,next)=>{
    console.log(req.url,req.method)
    next();
})

app.get("/home",(req,resp)=>{
    resp.sendFile("/public/hello.html",{root:__dirname})
})

//app.get("/login",()=>{

//})
//app.post("/validate",()=>{

//})
app.get("/form",(req,resp)=>{
    resp.sendFile("/public/form.html",{root:__dirname})
})

app.get("/submit-data",(req,resp)=>{
    var num1=parseInt(req.query.num1);
    var num2=parseInt(req.query.num2);
    var ans=m1.addition(num1,num2)
    resp.send(`<div>In submit data num1: ${req.query.num1} num2 : ${req.query.num2} <br/>Answer : ${ans} </div>`)
})

app.listen(4001,()=>{
    console.log("server running at port 4001")
})
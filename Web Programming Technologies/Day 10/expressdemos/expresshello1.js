const express=require("express")
//to use express library functions we need to create object
const app=express();


//middlewares : if you want to add common functionality for all urls
//then write middlewares, these are not url specific functions,
//in this function you receive next parameter along with req, resp
//next() function call at the end will send the req to the next middleware
app.use((req,resp,next)=>{
     console.log(req.url+"-----"+req.method);
     next();
})

app.get("/home",(req,resp)=>{
    resp.send("<h1>Hello from express</h1>")
})

app.get("/aboutus",(req,resp)=>{
  
   var str="<h1>aboutus from express</h1>"
   str+="<h3>welcome to expressjs</h3>"
   resp.send(str)
})

app.listen(4001,()=>{
    console.log("running at port 4001")
})
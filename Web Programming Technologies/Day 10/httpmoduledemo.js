const http=require('http')
//in createserver we are passing request listener function
const server=http.createServer((req,res)=>{
    console.log("in create server",req.url,req.method);
    res.writeHeader(200,{'content-type':"text/html"})
    res.write("<h1>Hello world!!</h1>")
    //unless end event happens data will not be visible in the browser
    res.end("<h3>Welcome to nodejs programming</h3>");


})

//start the server
server.listen(4000,()=>{
    console.log("server running on port 4000")
})




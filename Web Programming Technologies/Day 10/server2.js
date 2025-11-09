const http=require('http')
var fs=require("fs");
//in createserver we are passing request listener function
const server=http.createServer((req,res)=>{
    console.log("in create server",req.url,req.method);
    res.writeHeader(200,{'content-type':"text/html"})
    switch(req.url){
        case '/home':
            var rs=fs.createReadStream("./public/hello.html")
            //unless end event happens data will not be visible in the browser
            rs.pipe(res);
            break;
        case "/aboutus":
            res.write("<h1>Hello world from aboutus!!</h1>")
            //unless end event happens data will not be visible in the browser
            res.end("<h3>Welcome to nodejs programming</h3>");
            break
        default:
            res.write("<h1>Hello world!! wrong url</h1>")
            //unless end event happens data will not be visible in the browser
            res.end("<h3>Welcome to nodejs programming</h3>");
            break;
    }
    


})

//start the server
server.listen(4000,()=>{
    console.log("server running on port 4000")
})




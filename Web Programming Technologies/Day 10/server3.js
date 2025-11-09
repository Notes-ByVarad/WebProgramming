const http=require('http')
var fs=require("fs");
var url=require('url')
var m1=require("./server3module")
//in createserver we are passing request listener function
const server=http.createServer((req,res)=>{
    console.log("in create server",req.url,req.method);
    res.writeHeader(200,{'content-type':"text/html"})
    //url.parse will separate url and query string
    //true parameter will conver query string into object
    var ob=url.parse(req.url,true);  //{pathname:/form, query:{num1:10,num2:12}}
    console.log(ob);
    switch(ob.pathname){
        case '/home':
            var rs=fs.createReadStream("./public/form.html")
            //unless end event happens data will not be visible in the browser
            rs.pipe(res);
            break;
        case "/submit-data":
            var num1=parseInt(ob.query.num1)
            var num2=parseInt(ob.query.num2);
            var answer=m1.addition(num1,num2)
            res.write(`<h3>Num1 : ${num1} num2: ${num2} </h3>`)
            res.end(`<h3>Answer : ${answer} </h3>`)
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




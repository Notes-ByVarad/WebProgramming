const fs=require("fs")
var rs=fs.createReadStream("test.txt","utf-8");
var ws=fs.createWriteStream("testcopy.txt","utf-8");
rs.pipe(ws,(err)=>{
    console.log(err);
})
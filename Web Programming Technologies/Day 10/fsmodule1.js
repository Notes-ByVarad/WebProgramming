const fs=require("fs")
console.log("before readfile")
//non blocking
fs.readFile("test.txt",(err,data)=>{
    if(err){
        console.log(err)
    }else{
        console.log("in readfile callback")
        console.log(data.toString())
    }
})
console.log("after readfile")
console.log("before readfilesync")
//blocking function
var data=fs.readFileSync("test.txt")
console.log(data.toString());
console.log("after readfilesync")

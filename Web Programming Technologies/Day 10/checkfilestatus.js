const fs=require("fs");
console.log("before exists")
fs.exists("test.txt",(flag)=>{
    if(flag){
        fs.stat("test.txt",(err,status)=>{
       console.log("file size : "+status.size);
       console.log(status)
       })
    }else{
        console.log("file not found")
    }
    
})
console.log("after exists")

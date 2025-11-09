var buff1=Buffer.alloc(156)
var length=buff1.write("This is testing buffer data")
console.log("Length: "+length);
console.log(buff1.toString())
console.log(buff1.toString("utf-8"))

const buff2=Buffer.alloc(10)
const buff3=Buffer.alloc(14)
const buff4=Buffer.alloc(18)

length=buff2.length+buff3.length+buff4.length
buff2.write("testing")
buff3.write("enjoy")
buff4.write("nodejs")


const buff5=Buffer.concat([buff2,buff3,buff4],length)
console.log(buff5.toString())
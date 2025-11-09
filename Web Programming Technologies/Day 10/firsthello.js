console.log("Hello World!!")
setImmediate(()=>{
    console.log("In setImmediate")
})
setTimeout(()=>{
    console.log("in setTimeout 0")
},0)
setTimeout(()=>{
    console.log("in setTimetimeout 1000")
},1000)
setTimeout(()=>{
    console.log("in setTimetimeout 500")
},500)
console.log("At the end of file")
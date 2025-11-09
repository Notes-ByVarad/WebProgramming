import React,{useState,useEffect} from 'react'

export default function MyFunctionalCounterComponent(props) {
    //it return a array of size 2 [0,()=>{}]
    const [count,setcnt]=useState(0);
    const increment=()=>{
        setcnt(count+1)

    }
    //initialization useEffect, it gets executed only once in component lifecycle
    useEffect(()=>{

         console.log("This is initialization useEffect");
    },[])

    //this ruuns every time when count changes, means when setcnt() is called
    useEffect(()=>{
         console.log("count: "+count);
    },[count])

    const decrementcounter=()=>{
        setcnt(count>0?count-1:0);
    }
    const resetcounter=()=>{
        setcnt(0);
    }
  return (
    <div>
        <button type="button" name="inc" id="inc" onClick={increment}>increment counter</button>

        <button type="button" name="dec" id="dec" onClick={decrementcounter}>decrement counter</button>

        <button type="button" name="Reset" id="Reset" onClick={resetcounter}>Reset counter</button>

        <h3>You clicked {count} times</h3>
    </div>
  )
}

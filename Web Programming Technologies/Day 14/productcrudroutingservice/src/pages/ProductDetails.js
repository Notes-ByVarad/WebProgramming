import React,{useEffect,useState} from 'react'
import {useParams,useLocation} from 'react-router-dom'
export default function ProductDetails() {
    //to retrive data from pathvariable
  const params=useParams();
  //to retrive extra information coming via state
  //check line 8 in ProductTable.js
  const location=useLocation();
  const [data,setdata]=useState("");
  useEffect(()=>{
      //check line 8 in ProductTable.js
      setdata({...location.state.prodData})
      console.log("location ",location.state.prodData)
      //console.log("data",data)
  },[])
  
  return (
    <div>ProductDetails {params.pid} {data.pid} {data.pname}</div>
  )
}

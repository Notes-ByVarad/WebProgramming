import React,{useEffect,useState} from 'react'
import {useParams,useLocation} from 'react-router-dom'
export default function ProductDetails() {
    //to retrive data from pathvariable
  const params=useParams();
  //to retrive extra information coming via state
  //check Link tag state property with update button in producttable
  const location=useLocation();
  const [data,setdata]=useState("");
  useEffect(()=>{
      //check Link tag state property with update button in producttable
      setdata({...location.state.prodData})
      console.log("location ",location.state.prodData)
     
  },[])
  
  return (
    <div>ProductDetails {params.pid} {data.pid} {data.pname}</div>
  )
}

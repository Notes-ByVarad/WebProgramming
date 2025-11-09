import logo from './logo.svg';
import './App.css';
import MyHeader from './componentnts/MyHeader';
import MyFooter from './componentnts/MyFooter';

import NameList from './componentnts/NameList';
import Nameform from './componentnts/Nameform';
import { useEffect, useState } from 'react';

function App() {
  //array for storing original data
  const [namearr,setnamearr]=useState(["Ashutosh","Gauri","Seema","Radhika"]);

  //to store value of searchtext box
  const [searchtxt,setsearchtxt]=useState("");

  //array for filtering data
  const [searcharr,setsearcharr]=useState([]);

  //this function gets called every time namearr changes
  useEffect(()=>{
    //copy contents of namearr in searcharr, every time when namearr changes
    setsearcharr([...namearr])
  },[namearr])

   //this function gets called every time searchtxt changes
  useEffect(()=>{
    if(searchtxt===""){
      setsearcharr([...namearr])
    }else{
      let arr=namearr.filter(n=>n.includes(searchtxt))
      setsearcharr([...arr]);
    }
  },[searchtxt])

  //this function will get called because of line 18
  //props.insertname(name); in Nameform component
  //check line 69 in this file how props are assigned to Nameform
  const addnewname=(nm)=>{
    console.log("in app addnewname "+nm);
    setnamearr([...namearr,nm])
  }

  //this function will get called because of line 28
  //props.modifyname(name,newname); in Nameform component
  //check line 69 in this file how props are assigned to Nameform
  const changename=(nm,newnm)=>{ 
    let arr=namearr.map(n=>n!=nm?n:newnm)
    setnamearr([...arr]);

  }

  //this function will get called because of line 35
  // props.deletename(name); in Nameform component
  //check line 69 in this file how props are assigned to Nameform
  const removename=(nm)=>{
    let arr=namearr.filter(n=>n!=nm)
     setnamearr([...arr]);
  }
  //change searchtext value onChange event in searchbox
  const changesearchtxt=(event)=>{
      setsearchtxt(event.target.value)
  }
  return (
    <div >
    <MyHeader></MyHeader>
    Search : <input type="text" name="search" id="search"
    value={searchtxt}
    onChange={changesearchtxt}></input>
    <NameList arr={searcharr}></NameList>
    <Nameform insertname={addnewname}
    modifyname={changename}
    deletename={removename}></Nameform>
    <MyFooter></MyFooter>
    </div>
  );
}

export default App;

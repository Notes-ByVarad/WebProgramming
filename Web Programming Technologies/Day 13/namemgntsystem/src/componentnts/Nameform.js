import React,{useState} from 'react'

export default function Nameform(props) {
    const [name,setname]=useState("");

    //function for onChange event
    const changename=(event)=>{
        console.log("in changename fucntion")
           setname(event.target.value);
    }

    //to add name in the array
    const addname=()=>{
         console.log("in nameform add name "+name)

         //child to parent communication
         //calls addnewname function from app.js file
        props.insertname(name);
         setname("");
       
    }

    //to update name in the array
    const updatename=()=>{
        let newname=prompt("enter name")
        //child to parent communication
        //calls changename function from app.js file
        props.modifyname(name,newname);
        setname("")
    }
    //to delete the name from the array
    const deletename=()=>{
        //child to parent communication
        //calls removename function from app.js file
        props.deletename(name);
        setname("")
    }
    //render the form in app.js
  return (
    <div>Nameform
        <form>
            Name : <input type="text" name="nm" id="nm"
            value={name}
            onChange={changename}></input><br/>

            <button type="button" name="add" id="add" onClick={addname}>Add name</button>

             <button type="button" name="del" id="del" onClick={deletename}>Delete name</button>

              <button type="button" name="update" id="update" onClick={updatename}>Update name</button>

        </form>
    </div>
  )
}

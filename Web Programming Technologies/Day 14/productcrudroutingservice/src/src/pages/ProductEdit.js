import React,{useState,useEffect} from 'react'
import { useNavigate,useLocation } from 'react-router-dom';
import ProductService from '../service/ProductService';
export default function () {
  const [formdetails,setformdetails]=useState({pid:"",pname:"",qty:"",price:"",mfgdate:"",expdate:"",instock:""})
   const navigate=useNavigate();
   const location=useLocation();
useEffect(()=>{
    //to get the data passed using Link tag in productTable, for update button
    //and initialize formdetails, to display data in the form for updation
    console.log() 
    setformdetails({...location.state.proddata})
},[])
   //function for change event to  change aprropriate property of formdetails object
  const handlechange=(event)=>{
    //let name=event.target.name;
    //let value=event.target.value;
    let {name,value}=event.target;
  
    setformdetails({...formdetails,[name]:value})
  }
  const updateproduct=()=>{
    //validate data and display error message if any one of the fields is empty
    if(formdetails.pid==="" || formdetails.pname==="" || formdetails.qty==="" || formdetails.price==="" || formdetails.mfgdate==="" || formdetails.expdate==="" || formdetails.instock===""){
       alert("pls fill all the details")
     
    }else{
      //add product in the array
        ProductService.updateProduct(formdetails);
        //clear the form
        setformdetails({pid:"",pname:"",qty:"",price:"",mfgdate:"",expdate:"",instock:""})
        //change the url to table to see ProductTable component
        navigate("/table");
    }
  }
 
  return (
    <div>
      <form>
        <div className="form-group">
          <label htmlFor="pid">Product Pid</label>
          <input type="text" className="form-control" name="pid" id="pid"
          value={formdetails.pid}
          onChange={handlechange} readOnly />
        </div>

         <div className="form-group">
          <label htmlFor="pname">Product pname</label>
          <input type="text" className="form-control" name="pname" id="pname" 
           value={formdetails.pname}
          onChange={handlechange}/>
        </div>

         <div className="form-group">
          <label htmlFor="qty">Product qty</label>
          <input type="text" className="form-control" name="qty" id="qty"
          value={formdetails.qty}
          onChange={handlechange} />
        </div>

         <div className="form-group">
          <label htmlFor="price">Product price</label>
          <input type="text" className="form-control" name="price" id="price"
          value={formdetails.price}
          onChange={handlechange} />
        </div>

         <div className="form-group">
          <label htmlFor="mfgdate">Mfg date</label>
          <input type="date" className="form-control" name="mfgdate" id="mfgdate"
          value={formdetails.mfgdate}
          onChange={handlechange} />
        </div>

         <div className="form-group">
          <label htmlFor="expdate">Exp date</label>
          <input type="date" className="form-control" name="expdate" id="expdate" 
          value={formdetails.expdate}
          onChange={handlechange}/>
        </div>

         <div className="form-group">
          <label htmlFor="instock">Instock</label>
          <input type="text" className="form-control" name="instock" id="instock" 
          value={formdetails.instock}
          onChange={handlechange}/>
        </div>
        
        <button type="button" className="btn btn-primary" onClick={updateproduct}>Update Product</button>
      </form>
    </div>
  )
}

import React,{useState,useEffect} from 'react'
import {Outlet,Link} from 'react-router-dom'
import ProductService from '../service/ProductService';
export default function ProductTable() {
  const [parr,setparr]=useState([]);
  const [searcharr,setsearcharr]=useState([]);
  const [searchtxt,setsearchtxt]=useState("")

  //to initialize parr with array from ProductService file
  useEffect(()=>{
      fetchdata();
  },[])
  useEffect(()=>{
    setsearcharr([...parr])
  },[parr])

  const fetchdata=()=>{
   let arr=ProductService.getAllProducts()
   setparr([...arr])
    
  }

  const deleteproduct=(pid)=>{
      ProductService.deleteproduct(pid);
      fetchdata();
  }
  return (
    <div>
      <h3>Product Table</h3>
      <Link to="/form">
      <button type="button" name="add" id="add"className="btn btn-success">Add Product</button><br/><br/>
      </Link> 
      Search : <input type="text" name="search" id="search"></input>
      <div>
            <table class="table table-striped">
              <thead>
                <tr>
                  <th scope="col">Product Id</th>
                  <th scope="col">Product name</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Price</th>
                  <th scope="col">Mfg Date</th>
                  <th scope="col">Exp Date</th>
                  <th scope="col">instock</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                  {parr.map(prod=><tr key={prod.pid}>
                  <td scope="row">{prod.pid}</td>
                  <td>{prod.pname}</td>
                  <td>{prod.qty}</td>
                  <td>{prod.price}</td>
                  <td>{prod.mfgdate}</td>
                  <td>{prod.expdate}</td>
                  <td>{prod.instock}</td>
                  <td>
                    <button type="button" name="btn" id="btn" className="btn btn-danger" onClick={()=>{deleteproduct(prod.pid)}}>Delete</button>&nbsp;&nbsp;&nbsp;

                    <Link to={`/edit/${prod.pid}`} state={{proddata:prod}}>
                    <button type="button" name="btn" id="btn" className="btn btn-primary">Update</button>
                    </Link>&nbsp;&nbsp;&nbsp;

                    <button type="button" name="btn" id="btn" className="btn btn-info">View</button>&nbsp;&nbsp;&nbsp;
                  </td>
                </tr>)}
              </tbody>
            </table>
      </div>
              
        {/* it is place to display child component */}
        <Outlet></Outlet>
    </div>
  )
}

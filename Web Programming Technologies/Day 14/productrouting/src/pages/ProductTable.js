import React from 'react'
import {Outlet,Link} from 'react-router-dom'
export default function ProductTable() {
  return (
    <div>ProductTable
        <ul>
            
            <li><Link to="/table/details/11" state={{prodData:{pid:12,pname:'xxx'}}}>product 11</Link>product 11</li>
            <li><Link to="/table/details/12">product 12</Link></li>
            <li><Link to="/table/details/13">product 13</Link></li>
            <li><Link to="/table/details/14">product 14</Link></li>
        </ul>
        {/* it is place to display child component */}
        <Outlet></Outlet>
    </div>
  )
}

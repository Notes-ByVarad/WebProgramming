import React from 'react'
import {NavLink} from 'react-router-dom'

export default function MainNavBar() {
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <NavLink className="navbar-brand" to="/home">Home</NavLink>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
    <div className="navbar-nav">
      <NavLink className="nav-link active" to="/table">ProductTable <span className="sr-only">(current)</span></NavLink>
      <NavLink className="nav-link" to="/form">ProductForm</NavLink>
      <NavLink className="nav-link" to="/aboutus">AboutUs</NavLink>
      
    </div>
  </div>
</nav>
    </div>
  )
}

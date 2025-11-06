import React from 'react'
import { NavLink } from "react-router-dom"
import "./header.css"


const Header = ({ isAuth }) => {
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-lg bg-body-tertiary border-bottom border-1 p-3">
          <div className="container-fluid" style={{ justifyContent: "space-between" }}>
            <h1 className='fs-1 fw-bold' style={{ color: "#8a4baf" }}>Learnify</h1>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"><i className="fas fa-bars fs-1"></i></span>
            </button>
          </div>
          <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div className="navbar-nav fs-5 fw-semibold gap-1">
              <NavLink to="/" className="nav-link">Home</NavLink>
              <NavLink to="/courses" className="nav-link">Courses</NavLink>
              <NavLink to="/about" className="nav-link">About</NavLink>
              {
                isAuth ?
                  (<NavLink to="/account" className="nav-link">Account</NavLink>)
                  :
                  (<NavLink to="/login" className="nav-link">Login</NavLink>)
              }
            </div>
          </div>
        </nav>
      </header>
    </>
  )
}

export default Header

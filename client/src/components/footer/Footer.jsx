import React from 'react'
import './Footer.css';
import { FaFacebook, } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaTwitterSquare } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

function Footer() {
  return (
    <>
      <footer className="container-fluid mt-4" style={{ color: "rgb(238, 237, 239)", marginBottom: "0", backgroundColor: "rgb(137, 80, 171)" }}>
        <div className="row text-center">
          <p className='mt-3'>
            &copy; 2025 Your E-Learning Platform. All rights reserved. <br />
            Made with love <NavLink href='#' style={{ color: "rgb(236, 241, 154)" }}><b>All Members</b></NavLink>
          </p>
          <div className='social-links mb-3'>
            <NavLink href='#' style={{ color: "rgb(240, 234, 243)", fontSize: "20px", margin: "5px" }}>
              <FaFacebook />
            </NavLink>
            <NavLink href='#' style={{ color: "rgb(240, 234, 243)", fontSize: "20px", margin: "5px" }}>
              <AiFillInstagram />
            </NavLink>
            <NavLink href='#' style={{ color: "rgb(240, 234, 243)", fontSize: "20px", margin: "5px" }}>
              <FaTwitterSquare />
            </NavLink>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer

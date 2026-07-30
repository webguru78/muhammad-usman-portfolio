import React from 'react'
import { Link } from 'react-router-dom'

export const Navbar = () => {
  return (
    <div>
        <header
        id="tt-header"
        className="tt-header-alter tt-header-scroll tt-header-filled"
      >
        <div className="tt-header-inner tt-noise">
          <div className="tt-header-col tt-header-col-left">
            
            <div className="tt-logo">
              <a href="#" className="tt-magnetic-item">
                <img src="assets/img/mu.png" className="tt-logo-light" alt="Logo" />
               
                <img src="assets/img/mu.png" className="tt-logo-dark" alt="Logo" />
               
              </a>
            </div>
            
          </div>  

          <div className="tt-header-col tt-header-col-center">
           
            <nav className="tt-main-menu tt-m-menu-center">
              <div className="tt-main-menu-holder">
                <div className="tt-main-menu-inner">
                  <div className="tt-main-menu-content">
                    <ul className="tt-main-menu-list">
                      <li className="active">
                        <Link to="/">Home</Link>
                      </li>

                      <li>
                        <a href="#about">About</a>
                      </li>

                      <li>
                        <a href="#services">Services</a>
                      </li>

                      <li>
                        <a href="#skills">Skills</a>
                      </li>

                      <li>
                        <a href="#portfolio">Portfolio</a>
                      </li>

                      <li>
                        <a href="#contact">Contact</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </nav>
           
          </div>
         

          <div className="tt-header-col tt-header-col-right">
           
            <div id="tt-m-menu-toggle-btn-wrap">
              <div className="tt-m-menu-toggle-btn-text">
                <span className="tt-m-menu-text-menu">Menu</span>
                <span className="tt-m-menu-text-close">Close</span>
              </div>
              <div className="tt-m-menu-toggle-btn-holder">
                <a href="#" className="tt-m-menu-toggle-btn"><span></span></a>
              </div>
            </div>
           
            <a
              href="#contact"
              className="tt-btn tt-btn-secondary hide-from-xlg tt-magnetic-item"
            >
              <span data-hover="Contact">Contact</span>
            </a>
          

           
            <div className="tt-style-switch">
              <div className="tt-style-switch-inner tt-magnetic-item">
                <div className="tt-stsw-light">
                  <i className="fas fa-sun"></i>
                </div>
                <div className="tt-stsw-dark">
                  <i className="fas fa-moon"></i>
                </div>
              </div>
            </div>
          
          </div>
         
        </div>
   
      </header>
    </div>
  )
}

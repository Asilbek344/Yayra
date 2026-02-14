import React, { useState } from 'react'
import "./Header.css"

const Header = () => {

  const [open, setOpen] = useState(false);

  return (
  <header>
    <div className="container header-cn">
        <h1 className='logo'>LOGO</h1>

        <ul>
            <li style={{ position: "relative" }}>
                <a 
                  className='fet' 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(!open);
                  }}
                >
                  Product
                </a>

                <div className={`dropdown ${open ? "active" : ""}`}>
                    <p>Product 1</p>
                    <p>Product 2</p>
                    <p>Product 3</p>
                </div>
            </li>

            <li>
                <a href="#">Business</a>
            </li>
            <li>
                <a href="#">Blog</a>
            </li>
            <li>
                <a href="#">Pricing</a>
            </li>
        </ul>

        <div>
            <button className='btn'>Login</button>
            <button className='btn-1'>Sign In</button>
        </div>
    </div>
  </header>
  )
}

export default Header

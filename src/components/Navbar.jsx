import React from 'react'
import { Link, useLocation } from "react-router-dom";
const Navbar = ({cartCount}) => {
  const { pathname } = useLocation()
  return (
    <div className='navbar'>
    <div className='Navbar-container'>
        <div className='link-container'>
            <div className='logo'>
                <h1>Logo</h1>
            </div >
        <Link to="/">Home</Link>
        <Link to="/">About</Link>
        <Link to="/">Shop</Link> 
        </div >

          {pathname !== '/Wishlist' && (
            <Link to="/Wishlist" className='navcart'>
              <span className='navcart-label'><i className="fa-solid fa-cart-shopping"></i>Cart</span>
              <p>{cartCount}</p>
            </Link>
          )}
          {pathname !== '/' && (
            <Link to="/" className='navcartp' >
              <span className="navcart-label" id="product">&lt;&lt; Products</span>
            </Link>
          )}
    </div>
    </div>
  )
}

export default Navbar
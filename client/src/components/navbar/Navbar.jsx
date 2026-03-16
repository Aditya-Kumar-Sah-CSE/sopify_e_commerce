
import './Navbar.css'
import logo from "../../assets/logo.webp"
import cart_icon from "../../assets/cart_icon.png"
import { useState } from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
    const [menu,setMenu] = useState("home");
  return (
    <div className="navbar">
      <div className="nav-logo ">
        <img src={logo} alt="logo" height="50px" />
        <p>Shopify</p>
      </div>
<ul className='nav-menu'>
    <li onClick={()=>{setMenu("home")}}><Link to='/'style={{textDecoration:"none"}}>Home</Link>{menu==="home"?<hr/>:<></>}</li>
    <li onClick={()=>{setMenu("mens")}}><Link to="/mens"style={{textDecoration:"none"}}>Men</Link>{menu==="mens"?<hr/>:<></>}</li>
    <li onClick={()=>{setMenu("womens")}}>
        <Link to="/womens" style={{textDecoration:"none"}}>Women</Link>{menu==="womens"?<hr/>:<></>}</li>
    <li onClick={()=>{setMenu("kids")}}><Link to="kids" style={{textDecoration:"none"}}>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>
</ul>
<div className="nav-login-cart">
    <button><Link to="/login" style={{textDecoration:"none"}}>Login</Link></button>
    <Link to="/cart"  > <img src={cart_icon} height="40px"alt="" /></Link>
   
    <div className="nav-cart-count">0</div>
</div>
    </div>
  )
}

export default Navbar

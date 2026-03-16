import React from 'react'
import exclusive_image from"../../assets/exclu.webp"
import "./Offers.css"
const Offers = () => {
  return (
    <div className='offers'>
        <div className="offers-left">
<h1>Exclusive</h1>
<h1>Offers For You</h1>
<p>Best Offers For You</p>
<p>ONLY ON BEST SELLERS PRODUCTS</p>
<button>Check Now</button>
        </div>
      <div className="offers-right">
<img src={exclusive_image} alt="" />
      </div>
    </div>
  )
}

export default Offers

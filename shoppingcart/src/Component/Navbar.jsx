import React from 'react'

const Navbar = ({size,setShow}) => {
  return (
    <nav>
        <div className='nav_box'>
    <span className='my_shop'>
        Dxo Shop
    </span>
    <div className='cart' onClick={()=>setShow(false)}>
        <span>
            <i className="fa-solid fa-cart-plus"></i>
        </span>
        <span>{size}</span>

    </div>
        </div>
    </nav>
  )
}

export default Navbar
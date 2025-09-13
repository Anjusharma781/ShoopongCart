import React, { useState } from 'react'
import "./App.css"
import AddToCart from './Component/AddToCart'
import Navbar from "./Component/Navbar";
import Shop from './Component/Shop';
import Cart from './Component/Cart';




function App() {

  const[cart,setCart]=useState([]);
  const [warning,setWarning] = useState(false)
  const [ show, setShow] =useState(true);

  const handleClick =(item)=>{
    let isPresent = false;
    cart.forEach((product) => {
      if(item.id === product.id)
        isPresent=true
    })
    if(isPresent){
      setWarning(true);
    setTimeout(() => {
      setWarning(false)
    }, 2000);
    return
  }

    setCart([...cart,item])
  }
 

  return (
    <>
      <AddToCart/>
     <Navbar size={cart.length} setShow={setShow}/>
     {show ? <Shop handleClick={handleClick}/> : <Cart cart ={cart} setCart= {setCart}/>} 
     
     {warning && <div className='warning'> oops! sry already exist</div>}

    </>
  )
}

export default App

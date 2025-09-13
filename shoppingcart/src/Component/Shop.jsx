import React from 'react'
import { Cartitmes } from './Cartitmes';
import Card from './Card';

const Shop = ({handleClick}) => {
  
  return (
    <>
    
    <section>
      {
        Cartitmes.map(item => {
          return<Card item={item} key={item.id} handleClick={handleClick}/>
         
        })
      }
    </section>

    </>
  )
}

export default Shop
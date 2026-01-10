import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { ProductDataContext } from '../context/ProductContext'
import { Link } from 'react-router-dom';
const Products = () => {
const productData = useContext(ProductDataContext);
let render = '';
if(productData.length > 0){
    render = productData.map((product, idx) => {
        return <Link target='_blank' className='block h-75 w-120 bg-zinc-700 rounded-sm' to={`${product.id}`}>
            <div className="product h-full w-full flex flex-col items-center gap-4">
                <img className='h-[80%] w-[80%] object-contain' src={product.image} alt="" />
                <h2 className='text-blue-800 text-md'>{product.title}</h2>
            </div>
        </Link>
    })
}
  return (
    <div className = 'allProducts flex flex-wrap gap-4'>
      {render}
    </div>
  )
}

export default Products

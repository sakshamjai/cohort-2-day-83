import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
import { getData } from '../api';
export const ProductDataContext = createContext();
const ProductContext = (props) => {
const [productData, setProductData] = useState([]);

async function setData(){
    setProductData(await getData());
}
  useEffect(() =>{
    setData();
  },[]);
  return (
    <div>
      <ProductDataContext.Provider value = {productData}>
        {props.children}
      </ProductDataContext.Provider>
    </div>
  )
}

export default ProductContext

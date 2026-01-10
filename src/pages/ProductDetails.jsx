import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { useParams } from 'react-router-dom';

const ProductDetails = () => {
const productData = useContext(ProductDataContext);
const {id} = useParams();
// id comes as a string from url and product id is a number in the data. So either use == for comparision or use parseInt(id);
const selectedProduct = productData.find((element) => element.id == id);
// when we first open home page then then navigate to products page it might take some time for data to load and when it loads then only we go to product details page so the product shows up.
// But if we open product details page directly or in a new tab data again loads and might take some time so till then selectedProduct will be undefined and accessing it will give an error and page creashes.
// So we return a loading page till then and when the data comes react internally re renders the component.
if(!selectedProduct){
    return <div>Loading.........</div>
}
  return (
    <div className = 'specificProduct h-75 w-120 bg-zinc-500 rounded-md absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] flex flex-col items-center gap-10'>
        <img className = 'h-[80%] w-[80%] object-contain' src={selectedProduct.image} alt="" />
        <h2 className = 'text-blue-800 text-md'>{selectedProduct.title}</h2>
    </div>
  )
}

export default ProductDetails

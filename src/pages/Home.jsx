import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
const navigate = useNavigate();
  return (
    <div className='home absolute left-[50%] top-[50%] -translate-x-[50%] -translate-y-[50%] flex flex-col items-center gap-8'>
      <h1 className='text-5xl'>This is Home Page</h1>
      <button className = 'btn bg-pink-500 text-black text-3xl rounded-2xl' onClick={()=>{
        navigate('/products')
      }}>Go to Products</button>
    </div>
  )
}

export default Home

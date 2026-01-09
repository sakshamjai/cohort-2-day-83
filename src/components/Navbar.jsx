import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext';

const Navbar = () => {
    const [theme, setTheme] = useContext(ThemeDataContext);
  return (
    <div className='nav bg-emerald-500 flex justify-between font-bold text-2xl h-50'>
      <h1>Navbar</h1>
      <h1>{theme}</h1>
      <button className = 'rounded bg-amber-100 h-10' onClick = {()=>{
        setTheme(theme === 'light' ? 'dark' : 'light');
      }}>Change Theme</button>
    </div>
  )
}

export default Navbar

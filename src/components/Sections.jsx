import React from 'react'
import Section1 from './Section1'
import Section2 from './Section2'

const Sections = () => {
  return (
    <div className='sections bg-blue-950 flex justify-around h-50'>
      <Section1 />
      <Section2 />
    </div>
  )
}

export default Sections

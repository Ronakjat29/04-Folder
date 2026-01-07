import React from 'react'
import 'remixicon/fonts/remixicon.css'
import HeroText from './HeroText'
const LeftContent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between '>
       <HeroText/>
        <div className='text-9xl'><i className="ri-arrow-right-up-line"></i></div>
    </div>
  )
}

export default LeftContent
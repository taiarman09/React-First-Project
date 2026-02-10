import React from 'react'
import Api from './Api'
import ImageSec from './ImageSec'


function Hero() {
  return (
    <div className='sm:h-auto mt-[70px]  h-[250px] flex flex-col items-center '>

      <div className='text-center sm:mt-20 mt-10'>
        <h1 className='sm:text-4xl'>Welcome to MAHI BAZAR Store</h1>
        <p className='mt-2 sm:text-lg text-sm'>
          Search any product from the navbar above
        </p>
      </div>

      {/* Scroll Section */}
      <div className='w-full h-auto mt-11 flex items-center gap-3 overflow-x-scroll [scrollbar-width:none]  px-3'>
         <Api />
      </div>


    </div>
  )
}

export default Hero

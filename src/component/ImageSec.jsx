import React from 'react'

function ImageSec() {
    return (
        <div>
            <div className='border mt-3 mb-3 border-black h-[200px] sm:h-[400px] lg:h-[600px] w-full'>
                <img className='w-full h-full' src="https://images.meesho.com/images/marketing/1744698265981.webp" alt="" />
            </div>
            <ul className='flex justify-center items-center gap-5  sm:text-[15px] md:text-[20px] text-[8px] py-3'>
                <li className='border-r-2 border-black sm:px-5 px-2'>📦 7 Days Easy Return</li>
                <li className=' border-r-2 border-black sm:px-5 px-2'>💵 Cash on Delivery</li>
                <li className=''>🏷️ Lowest Prices</li>
            </ul>
        </div>
    )
}

export default ImageSec

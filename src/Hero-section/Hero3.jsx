import React from 'react'
import Img3 from "../assets/hero/hero3.webp"
import Button from '../Shared/Button'
const Hero3 = () => {
  return (
     <div className=' bg-primary  py-1 relative dark:bg-secondary text-text-b h-[890px] md:h-[600px] dark:text-text-d  flex justify-center'>
      <div className='container max-auto px-6  md:px-17 pt-15    items-center'>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:gap-2 gap-8 relative '>
            {/* context section */}
<div className=' w-full  flex flex-col items-center md:items-start  h-[400px] md:h-[440px]  '>
<h1 className='lg:text-7xl text-4xl sm:text-5xl font-semibold font-serif mb-6 tracking-wide  mt-10 ' >
Brand Info</h1>
        

<p className='text-p-text-b dark:text-p-text-d tracking-tight mb-4 text-xl'>Healthy and yummy food for fresh morning breakfast.
        <br></br> Eat Daily for good health
         and mind Order now and get<br></br> 20% off on your first order</p>
    
    <p className='text-p-text-b dark:text-p-text-d tracking-tight mb-6 text-xl'>Healthy and yummy food for fresh morning breakfast.
        <br></br> Eat Daily for good health
         and mind Order now and get<br></br> 20% off on your first order</p>
         <Button
         text={"Order now"}
         bgColor={"bg-b-yellow dark:bg-d-yellow"}
         textColor={""}
         />
</div>
{/* image section */}
<div className="w-full h-[300px] md:h-[440px] duration-300 flex  ">
<img src={Img3} className='object-contain w-full h-full  transition-transform duration-300 hover:animate-spin-slow  ' alt="as" />
</div>
        </div>
        </div>
    </div>
  )
}

export default Hero3

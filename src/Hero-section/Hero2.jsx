import React from 'react'
import Img2 from "../assets/hero/hero2.webp"
import Button from '../Shared/Button'

const Hero2 = () => {
  return (
    <div className=''>
      <div className=' bg-[#fff4eb]  relative dark:bg-secondary text-text-b h-[890px] md:h-[600px] dark:text-text-d  flex justify-center'>
      <div className='container max-auto px-6 md:px-17 py-15  md:pt-20  items-center'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-2 gap-6 relative '>
            {/* context section */}
<div className="w-full h-[350px] md:h-[440px] duration-300 flex  ">
<img src={Img2} className='object-contain w-full h-full  transition-transform duration-300  ' alt="as" />
</div>
{/* image section */}




<div className=' w-full  flex flex-col items-center md:items-start  h-[400px] md:h-[440px]  '>
<h1 className='lg:text-7xl font-serif text-4xl sm:text-5xl font-semibold mb-6  tracking-wide  mt-10 ' >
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
        </div>
        </div>
    </div>
    </div>
  )
}

export default Hero2

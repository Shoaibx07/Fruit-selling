import React from 'react'
import Img from "../assets/hero/hero1.webp"
import Img2 from "../assets/hero/hero2.webp"
import Button from '../Shared/Button'

const Hero1 = () => {
  return (
    <div className=' bg-primary  py-1 relative dark:bg-secondary text-text-b h-[850px] md:h-[700px] dark:text-text-d  flex justify-center'>
      <div className='container max-auto  md:px-17 py-15 pb-15 md:py-20  items-center'>
        <div className='grid grid-cols-1 md:grid-cols-2 md:gap-2  relative '>
            {/* context section */}
<div className=' w-full px-4  flex flex-col items-center md:items-start  h-[400px] md:h-[440px]  '>
<h1 className='sm:text-5xl text-4xl font-bold mb-2 tracking-wide mt-10 ' >Healthy</h1>
<div className='flex items-center gap-4 sm:text-5xl text-4xl font-bold  tracking-wide ' >
    <h1>Fresh </h1>
    <h1 className='text-b-red dark:text-d-red' >Fruits!</h1>
    </div>
    <h2 className='text-xl text-p-text-b dark:text-p-text-d mb-4 mt-[5px]'>Order Now For Fresh Healthy Life</h2>
    <p className=' tracking-tight mb-4'>Healthy and yummy food for fresh morning breakfast.
        <br></br> Eat Daily for good health
         and mind Order now and get<br></br> 20% off on your first order</p>
         <Button
         text={"Order now"}
      
         textColor={""}
         />
</div>
{/* image section */}
<div className="w-full h-[350px] md:h-[440px] duration-300 flex  ">
<img src={Img} className='object-contain w-full h-full  transition-transform duration-300 hover:animate-spin-slow  ' alt="as" />
</div>
        </div>
        </div>
    </div>
  )
}

export default Hero1

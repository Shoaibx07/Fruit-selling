import React from 'react'
import img from "../assets/hero/hero4.webp"
import Button from '../Shared/Button'
const Imagebanner = () => {
  return (
    <div className=' bg-primary   py-16 mt-0  w-full dark:bg-secondary relative  md:text-text-b  dark:text-text-d ' >
      <div className='container    mx-auto flex items-center md:px-15 px-4  '>
    <div className='flex justify-between items-center relative w-full  md:opacity-100 opacity-80'>
        <img src={img} className=' w-full   md:h-[450px] h-[350px] object-cover rounded-xl' alt="" />
        <div className='grid grid-cols-1 absolute  inset-0 md:grid-cols-2 gap-6'>
{/* first section */}
<div></div>
{/* second section */}
<div className='flex flex-col items-start px-4 py-2 justify-center '>
    <h1 className='text-4xl md:text-5xl lg:text-6xl font-semibold  dark: text-text-b'>Get Fresh</h1>
    <h1 className='text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 dark: text-text-b'>Fruits Today</h1>
    <p className= 'text-black md:text-p-text-b dark:text-p-text-d mb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br></br>
         Recusandae iusto minima ad ut id eos accusantium aut,<br></br>
          aperiam quis incidunt</p>
          <Button
          className={"bg-red-600"}
          text={"Order now"}
          bgColor={"bg-red-600"}
          textColor={"text-white"}
          />

</div>
        </div>
    </div>
    </div>
    </div>
  )
}

export default Imagebanner

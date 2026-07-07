import React from 'react'
import { FaLeaf } from "react-icons/fa6";
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from 'react-icons/fa'
const Footer = () => {
  return (
    <div className=' bg-[#fce9ed]   py-6 mt-0  w-full dark:bg-secondary relative text-text-b  dark:text-text-d '>
      <div className='container   px-15  mx-auto flex items-center   '>
        
<div className='flex flex-col md:flex-row items-center gap-4  w-full py-2 justify-between '>
              <div className='flex items-center gap-4'>
                        <h1 className='text-2xl sm:text-3xl dark:text-d-red text-b-red font-semibold tracking-widest ' >FRUIT </h1>
                        <h1 className='text-2xl sm:text-3xl dark:text-d-yellow text-b-yellow font-semibold tracking-widest '>STORE</h1>
                        <FaLeaf className='text-1xl sm:text-2xl text-b-green dark:text-d-green' />
                    </div>
<div className="flex items-center space-x-6">
                                <FaFacebook className='text-3xl hover:text-yellow-300' />
                                <FaLinkedin className='text-3xl hover:text-yellow-300' />
                                <FaInstagram className='text-3xl hover:text-yellow-300' />
                            </div>
</div>
      </div>
    </div>
  )
}

export default Footer

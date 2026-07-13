import React from 'react'
import apple from "../assets/types/apple.webp"
import orange from "../assets/types/orange.webp"
import avacado from "../assets/types/avacado.webp"
import cherry from "../assets/types/cherry.webp"

const bannerdata=[
    {
        id:1,
        img:apple,
        title:"Fresh  Apples",
title2:"$3.39"
    },
      {
        id:2,
        img:orange,
        title:"Fresh orange",
title2:"$3.39"
    },
      {
        id:3,
        img:avacado,
        title:"Fresh avacado",
title2:"$3.39"
    },
      {
        id:4,
        img:cherry,
        title:"Fresh cherry",
title2:"$3.39"
    },
];
const Banner = () => {
  return (
    <div className=' bg-primary py-6   md:-mt-20  relative dark:bg-secondary text-text-b  dark:text-text-d duration-300 flex justify-center'>
      <div className='conatiner mx-auto w-full items-center md:px-15  ' >
        <div className='py-6 px-6 mb-2 flex items-center justify-center '>
            <h1 className='text-2xl font-bold uppercase'>Our Menu</h1>
        </div>
<div className='grid  grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-4 md:px-0 px-4 gap-6'>
    {/* first type */}

    {
        bannerdata.map((data,id)=>(
            <div
            className='border-amber-200 border-2 shadow-2xl rounded-4xl group  py-2 px-2 justify-center flex items-center transition-all duration-300 hover:-translate-y-4'
            key={data.id}>
                <div className='' ><img
className='w-17 transition-transform duration-300  '
src={data.img} alt="" /></div>

<div className='flex flex-col items-center justify-center '>
  <h2 className='text-xl font-bold'>{data.title}</h2>  
     <h2 className='text-xl font-semibold text-b-red dark:text-d-red'>{data.title2}</h2>
</div>
            </div>
        )

        )
    }
    </div>
</div>
      </div>

  )
}

export default Banner

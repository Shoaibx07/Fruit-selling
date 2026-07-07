import React from 'react'

const Button = ({text,bgColor,textColor,className ,handler=()=>{}}) => {
  return (
    <button
    onClick={handler}
    className={` ${textColor} z-10 cursor-pointer hover:scale-105 duration-300 py-2 hover:bg-amber-300 px-8 rounded-xl text-white text-xl bg-[#de2c4d] relative `}
    >
{text}
    </button>
  )
}

export default Button

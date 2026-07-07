import React from 'react'
import { FaLeaf } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import Darkmode from "../dark mode/Darkmode";
const Links = [
    {
        id: 1,
        link: "Home",
    },
    {
        id: 1,
        link: "About",
    },
    {
        id: 1,
        link: "Contact",
    },
    {
        id: 1,
        link: "Blog",
    },
]
const Dropdown = [
    {
        id: 1,
        link: "Home",
    },
    {
        id: 1,
        link: "About",
    },
    {
        id: 1,
        link: "Contact",
    },
    {
        id: 1,
        link: "Blog",
    },
];

const Navbar = () => {
    return (

        <div className=' bg-primary py-2 px-2 lg:py-0 lg:px-0  dark:bg-secondary text-text-b relative dark:text-text-d  flex justify-center'>
            <div className='container max-auto  flex justify-center items-center'>
                <div className='gap-6 w-full  flex items-center justify-between'>
                    {/* logo  */}
                    <div className='flex items-center gap-4'>

                        <h1 className='text-2xl sm:text-3xl dark:text-d-red text-b-red font-semibold tracking-widest ' >FRUIT </h1>
                        <h1 className='text-2xl sm:text-3xl dark:text-d-yellow text-b-yellow font-semibold tracking-widest '>STORE</h1>
                        <FaLeaf className='text-1xl sm:text-2xl text-b-green dark:text-d-green' />
                    </div>

                    {/* links */}
                    <div className='hidden md:block' >
                        <div className='flex items-center gap-6' >

                            {
                                Links.map((data, id) => (
                                    <ul key={id}>
                                        <a
                                            className='text-xl hover:text-b-red hover:border-b-2 dark:hover:text-d-red p-2 text-text-b dark:text-text-d'
                                            href='#' >{data.link}</a>
                                    </ul>
                                ))
                            }

                            <FaShoppingCart className='lg:text-xl text-4xl hover:text-b-red  dark:hover:text-d-red text-text-b dark:text-text-d' />

                            <Darkmode />

                        </div>
                    </div>
                    {/* drop down */}
                    <div className='group relative cursor-pointer md:hidden block '>
                        <IoMdMenu

                            className='text-4xl text-b-red dark:text-d-red   ' />
                        <div className="absolute z-[9999] hidden group-hover:block right-1  w-[200px] rounded-md bg-b-red dark:bg-d-red shadow-md  p-2  ">
                            {
                                Dropdown.map((data, ida) => (
                                    <ul
                                        className="hover:bg-gray-100  rounded-md"
                                        key={ida}>
                                        <a
                                            className="text-white  hover:text-black text-xl duration-200 p-2  inline-block w-full rounded-md"
                                            href='#' >{data.link}</a>
                                    </ul>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Navbar

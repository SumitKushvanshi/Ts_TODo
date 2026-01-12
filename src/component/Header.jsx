import React from 'react'
import { IoSearch } from "react-icons/io5";
import { FaBell } from "react-icons/fa6";
import { FaCalendar } from "react-icons/fa";
import api from '../ApiCall/axois';
import { searchBar } from '../ApiCall/ApiRoutes';
import { useState } from 'react';
import { useEffect } from 'react';

function Header() {

    const[search,setSearch]=useState("")

    const handelClick=async()=>{
        try {
       const response=await api({
        url:`${searchBar.url}?data=${search}`,
        method:searchBar.method
       })
      
       setSearch("")
       alert("Search")
        } catch (error) {

            console.log("Server Side Eroor",error)
            
        }

    }

   
        handelClick()

    return (
        <div className='w-full bg-[#f8f8f8ea] h-16 flex items-center shadow-2xl px-6'>
            <div className='p-2.5 flex justify-between w-[100%]'>
                <p className='text-[32px]  font-semibold font-[inter] text-[#FF6767] '>Dash<span className='text-black'>board</span></p>
                <div className='flex items-center   bg-[#F5F8FF] justify-around shadow-2xl'>

                    <input 
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                    type="text" placeholder='Search....' className='text-black bg-[#F5F8FF] w-2xl rounded-2xl h-5 pl-2.5  outline-none' />

                    <button 
                    onClick={handelClick}
                    className='bg-[#FF6767] h-9 items-center flex w-8 justify-center rounded-md'>
                        <IoSearch className='text-white' />
                    </button>
                </div>
                <div className=' flex items-center gap-8'>
                    <button className='bg-[#FF6767] h-9 w-7 justify-center flex items-center rounded-md'>
                        <FaBell className='text-white' />
                    </button>
                    <button className='bg-[#FF6767] h-9 w-7 justify-center flex items-center rounded-md'>
                        <FaCalendar className='text-white' />
                    </button>
                </div>
                <div>
                    <div>
                        <p className='font-bold'>Monday</p>
                        <p className=' text-sky-300 font-bold text-sm'>01/01/2026</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header

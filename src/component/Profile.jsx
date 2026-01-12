import React from 'react'
import { MdDashboard } from "react-icons/md";
import { LiaMapPinSolid } from "react-icons/lia";
import { FaRegCalendarCheck } from "react-icons/fa";
import { AiOutlineBars } from "react-icons/ai";
import { IoSettingsSharp } from "react-icons/io5";
import { MdHelp } from "react-icons/md";
import { MdOutlineLogout } from "react-icons/md";
import DashTask from './DashTask';
import api from '../ApiCall/axois';
import { logoutUser } from '../ApiCall/ApiRoutes';
import { useNavigate } from 'react-router';

function Profile() {
    const navigate=useNavigate()
    const localEmail=localStorage.getItem('email')



    const handelLogout=async()=>{
       try {

        alert("Are you sure ")
         const response=await api({
            url:logoutUser.url,
            method:logoutUser.method
        })
        
        
        localStorage.removeItem('token')
         alert("Logout Successfully")
         navigate('/')
       } catch (error) {
        console.log("Server side Error",error)
        alert("Server is not responde")
        
       }
    }
    return (
        <div className='h-full '>
            <div className='w-[20%] h-full bg-[#FF6767] mt-6 absolute  rounded-md '>
                <img src="https://cdn-icons-png.flaticon.com/128/3135/3135715.png" alt="" height={70} width={70} className='mx-auto relative bottom-[17px]' />
                <div className='flex justify-center text-center '>
                    <div className=' text-white'>
                        <p className='font-semibold font-[inter] text-[16px]'>Sumit Kushwaha</p>
  
                        <button className='text-sm text-gray-300 font-[inter] font-normal font-[12px]'>{localEmail}</button>

                        <div>
                            <div className='ml-[-100px] px-4'>
                                <div className='flex items-center gap-3 mt-10 '>
                                    <MdDashboard />
                                    <p className='font-medium font-[inter] font-[16px] '>Dashboard</p>
                                </div>



                                <div className='flex items-center gap-3 mt-10 '>
                                    <LiaMapPinSolid />
                                    <p className='font-medium font-[inter] font-[16px]'>Vital Task</p>
                                </div>


                                <div className='flex items-center gap-3 mt-10'>
                                    <FaRegCalendarCheck />
                                    <p className='font-medium font-[inter] font-[16px]'>My Task</p>
                                </div>

                                <div className='flex items-center gap-3 mt-10'>
                                    <AiOutlineBars />
                                    <p className='font-medium font-[inter] font-[16px]'>Task Categeries</p>
                                </div>

                                <div className='flex items-center gap-3 mt-10'>
                                    <IoSettingsSharp />
                                    <p className='font-medium font-[inter] font-[16px]'>Setting</p>
                                </div>

                                <div className='flex items-center gap-3 mt-10 '>
                                    <MdHelp />
                                    <p className='font-medium font-[inter] font-[16px]'>Help</p>
                                </div>

                                <div className='flex items-center gap-3 mt-60'>
                                  <button onClick={handelLogout} className='flex items-center gap-1 cursor-pointer'>
                                      <MdOutlineLogout />
                                    <p className='font-medium font-[inter] font-[16px]'>Logout</p>
                                  </button>
                                </div>

                            </div>

                        </div>
                        <div>


                        </div>
                    </div>
                </div>
            </div>
            <div className='w-[80%]'>
                  {/* <DashTask/> */}

            </div>
          

        </div>
    )
}

export default Profile

import React, { useState } from 'react'
import { MdEditDocument } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { BsThreeDots } from "react-icons/bs";
import { HiOutlineClipboardDocumentCheck } from "react-icons/hi2";

import { CircularProgressbar } from 'react-circular-progressbar';
import { CircularProgressbarWithChildren, buildStyles } from 'react-circular-progressbar';

import 'react-circular-progressbar/dist/styles.css';
import { HiOutlineDocumentCheck } from "react-icons/hi2";

import { PiDotsThreeOutlineDuotone } from "react-icons/pi";
import AddTask from './AddTask';
import api from '../ApiCall/axois';
import { getTask } from '../ApiCall/ApiRoutes';
import { useEffect } from 'react';



function DashTask() {
    const [progress, setProgress] = useState(true)
    const [complete, setComplete] = useState(true)
    const [addTask, setAddTask] = useState(false)

    const[listTAsk,setListTask]=useState([])
   
    const date = new Date()
    const day = date.toDateString().slice(0, 7)

  
    const iscomplete = [1, 2]


    const handeladdTask = () => {
        setAddTask(true)
    }


      const findTask = async () => {

        try {
            const response = await api({
                url:getTask.url,
                method:getTask.method
            })
                // console.log("Response is:",response)
                
            


            console.log("Response is",response.data.result.recordset)


            setListTask(response.data.result.recordset)
              console.log(listTAsk)
        } catch (error) {
            console.log("Server Side Error", error)

        }
    }

    useEffect(()=>{
        findTask()
      
        
    },[])


    return (
        <div className='flex justify-center items-center mt-10 z-50 ' >


            <div className='w-[50%]  right-[400px]  '>

                <div className='mx-5 mt-3.5 mb-2'>
                    <h1 className='text-[inter] text-[36px] font-medium'>Welcome back,Sumit</h1>
                </div>

                <div className='flex border border-[#A1A3AB] py-3'>
                    <div className='h-[70%] w-[50%] '>
                        <div>
                            <div className='flex items-center justify-between gap-2 mx-5'>
                                <div className='flex items-center gap-3'>
                                    <MdEditDocument className='text-[#A1A3AB]' />
                                    <p className='text-[#F24E1E] text-[15px] font-medium font-[inter]'>TO-DO</p>
                                </div>
                                <div className='flex items-center gap-1 '>
                                    {
                                        addTask ? <AddTask state={addTask} close={() => setAddTask(false)} /> : ""
                                    }
                                    <button onClick={handeladdTask} className='flex'>
                                        <FaPlus className='text-[#F24E1E]' />
                                        <p className='font-[inter] text-[12px] font-medium text-[#A1A3AB]'>Add Task</p>
                                    </button>
                                    
                                </div>


                            </div>
                            <div className='px-5 flex gap-3 mt-2'>
                                <p className='font-medium text-[12px] text-[inter]'>{day}</p>
                                <p className='font-medium text-[12px] text-[inter] text-[#A1A3AB]'>.Today</p>

                            </div>

                            {
                               listTAsk.map((item) => {
                                    return (
                                        <div className='px-4  rounded-md mb-3 shadow-lg py-2 mx-7'>
                                            <div className=' flex items-center gap-4 justify-between'>
                                                <div className='flex items-center gap-2'>
                                                    <div className='h-2 w-2 rounded-2xl border' style={{ color: progress == true ? "blue" : "red" }}></div>

                                                    <p className='text-[inter] font-semibold text-[16px]'>{item.task}</p>



                                                </div>

                                                <BsThreeDots className='text-[#A1A3AB]' />




                                            </div>
                                            <div className=''>
                                                <p className='text-[#747474] text-[14px] font-normal text-[inter]'>{item.description} </p>
                                            </div>

                                            <div className='flex justify-between mt-6'>
                                                <p className='text-[10px] font-normal text-[inter]'>Priority:<span className='text-[#42ADE2]'>Moderate</span></p>
                                                <p className='text-[10px] font-normal text-[inter]'>Status:<span className='text-[#0225FF]'>In Progress</span></p>
                                                <p className='text-[10px] font-normal text-[inter] text-[#A1A3AB]'>Created on:<span className=''>{day}</span></p>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>



                    </div>

                    <div className='w-[50%] mt-10'>

                        <div className='bg-white shadow-lg rounded-md mx-3 '>
                            <div className='flex  items-center gap-2'>
                                <HiOutlineClipboardDocumentCheck className='text-[#A1A3AB] text-[15px]' />
                                <p className='text-[#F24E1E] font-medium text-[inter] text-[15px]'>Task Status</p>
                            </div>


                            <div className='px-3 py-3 flex items-center justify-between z-0 '>
                                <div className='h-[90px] w-[90px] '>
                                    <CircularProgressbarWithChildren value={55}


                                        styles={buildStyles({
                                            pathColor: "#05A301",   // progress color
                                            trailColor: "#e5e7eb",


                                            // background circle
                                        })}>
                                        {/* Put any JSX content in here that you'd like. It'll be vertically and horizonally centered. */}

                                        <div style={{ fontSize: 10, marginTop: -5 }}>
                                            <strong className='font-medium text-[15px] text-[inter]'>55%</strong>
                                        </div>
                                    </CircularProgressbarWithChildren>
                                </div>


                                <div className='h-[90px] w-[90px]'>
                                    <CircularProgressbarWithChildren value={25}
                                        styles={buildStyles({
                                            pathColor: "0225FF",   // progress color
                                            trailColor: "#e5e7eb",  // background circle
                                        })}
                                    >
                                        {/* Put any JSX content in here that you'd like. It'll be vertically and horizonally centered. */}

                                        <div style={{ fontSize: 10, marginTop: -5 }}>
                                            <strong className='font-medium text-[15px] text-[inter]'>25%</strong>
                                        </div>
                                    </CircularProgressbarWithChildren>
                                </div>

                                <div className='h-[90px] w-[90px]'>
                                    <CircularProgressbarWithChildren value={15}
                                        styles={buildStyles({
                                            pathColor: "#F21E1E",   // progress color
                                            trailColor: "#e5e7eb",  // background circle
                                        })}
                                    >

                                        {/* Put any JSX content in here that you'd like. It'll be vertically and horizonally centered. */}

                                        <div style={{ marginTop: -5 }}>
                                            <strong className='font-medium text-[15px] text-[inter]'>15%</strong>
                                        </div>
                                    </CircularProgressbarWithChildren>
                                </div>
                            </div>

                            <div className='flex justify-between items-center px-3 py-3'>
                                <div className='flex items-center gap-1'>
                                    <div className='h-2.5 w-2.5 rounded-2xl bg-green-300'></div>
                                    <p className='font-medium text-[15px] text-[inter]'>Complete</p>
                                </div>


                                <div className='flex items-center gap-1'>
                                    <div className='h-2.5 w-2.5 rounded-2xl bg-blue-500'></div>
                                    <p className='font-medium text-[15px] text-[inter]'>In progress</p>
                                </div>

                                <div className='flex items-center gap-1'>
                                    <div className='h-2.5 w-2.5 rounded-2xl bg-red-500'></div>
                                    <p className='font-medium text-[15px] text-[inter]'>Not started</p>
                                </div>
                            </div>
                        </div>
                        <div className='bg-white shadow-lg mt-3  rounded-md  px-3 py-3 mx-3'>
                            <div className='flex items-center gap-1 '>
                                <HiOutlineDocumentCheck className='text-[#A1A3AB]' />
                                <p className='text-[#F24E1E] text-[inter] font-medium text-[15px]'>Compelete Task</p>
                            </div>
                            {
                                iscomplete.map((item) => {
                                    return (
                                        <div>

                                            <div className='border border-[#A1A3AB] px-2 my-2.5 rounded-2xl py-3'>
                                                <div className='flex justify-between'>
                                                    <div className='flex items-center gap-1'>
                                                        <div className='h-2.5 w-2.5 border-2 rounded-2xl' style={{ color: complete == true ? "green" : 'gray' }}></div>
                                                        <p className='font-semibold text-[inter] text-[16px]'>Task Heading</p>
                                                    </div>
                                                    <PiDotsThreeOutlineDuotone className='text-[#A1A3AB]' />

                                                </div>
                                                <p className='text-[inter] font-medium text-[13px] text-[#747474]'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Odio at est repudiandae
                                                    sint laudantium quibusdam quasi obcaecati! Earum fuga quidem accusantium? Laboriosam
                                                    veritatis magni dolores iste? Tempora esse molestias illum.</p>

                                                <div className='mt-3'>
                                                    <p className='text-[10px] font-medium text-[inter]'>Status:<span className='text-green-500'>Complete</span></p>
                                                </div>
                                                <div>
                                                    <p className='text-[#747474] text-[10px] font-medium text-[inter]'>Completed 2 Days ago</p>
                                                </div>
                                            </div>


                                        </div>

                                    )
                                })
                            }


                        </div>
                        <div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashTask

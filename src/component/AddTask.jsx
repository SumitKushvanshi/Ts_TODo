import React, { useState } from 'react'
import { useNavigate } from 'react-router'

import { useEffect } from 'react'
import api from '../ApiCall/axois'
import { addTask } from '../ApiCall/ApiRoutes'
import { IoClose } from "react-icons/io5";


function AddTask({state, close}) {
   

    const [task, setTask] = useState("")
    const [description, setDescription] = useState('')
    const navigate = useNavigate()


    const handelSubmit = (e) => {
        e.preventDefault()

    }
    const handelAddTask = async () => {
        try {

            const response = await api({
                url:addTask.url,
                method:addTask.method,
                data:{
                   task,
                   description
                }
            })

            if (!task || !description) {
                alert("Fill the All field")
                return
            }

            if (response.status !== 201) {

                alert("Data is not found ")
                return
            }

            setTask('')
            setDescription('')
            alert("Data is add successfully..")
        } catch (error) {
            console.log("Server side Error", error)

        }

    }

   



    return (
        <div className=' mt-10 z-50 bg-white backdrop-blur-3xl'>


            <div className='flex justify-center items-center '>



                <div className=' bg-white h-4xl w-2xl shadow-2xl rounded-2xl'>
                    <div
                  
                    className='flex justify-end px-3 py-2'>
                    <button onClick={close}>
                           <IoClose/> 
                    </button>
                    </div>
                    <form action="" onSubmit={handelSubmit} >
                        <div className='pl-6'>
                            <label className='block text-xl font-bold text-gray-500 ' htmlFor="">Task:</label>
                            <input
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                                className='border w-lg h-11 rounded-lg border-gray-400 pl-5 mb-5' type="text " placeholder='Enter Your task' />
                        </div>
                        <div className='pl-6'>
                            <label className='block text-xl font-bold text-gray-500 ' htmlFor="">Description:</label>
                            <input
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className='border w-lg h-11 rounded-lg border-gray-400 pl-5 mb-5' type="text" placeholder='Enter Descripton' />
                        </div>

                        <div className='flex justify-center items-center mt-8'>
                            <button
                                onClick={handelAddTask}

                                className='bg-[#FF6767] text-white text-xl font-bold p-1.5 w-3xs rounded-lg mb-24'>Add Task</button>
                        </div>
                    </form>

                </div>

            </div>

        </div>
    )
}

export default AddTask

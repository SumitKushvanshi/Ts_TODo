import axios from 'axios'
import React, { useState } from 'react'
import { data, useLocation, useNavigate, useParams } from 'react-router'
import api from '../ApiCall/axois'
import { updateTask } from '../ApiCall/ApiRoutes'

function Update() {


    const [task, setTask] = useState("")
      const[description,setDescription]=useState('')
    const { state } = useLocation()

    const navigate = useNavigate()

    const handelSubmit = (e) => {
        e.preventDefault()
    }
    // const handelUpdate = async (id) => {
    //     try {

    //         const response = await fetch(`http://localhost:3000/update/${id}`, {
    //             method: "PUT",
    //             headers: {
    //                 "Content-Type": "application/json"
    //             },
    //             body: JSON.stringify({ task })

    //         }
    //         )
    //         // const data=await data.json()
    //         if (!response.ok) {
    //             alert("Somthing is wrong..")
    //         }
    //         navigate('/addTask')
    //     } catch (error) {
    //         console.log("Data is Not Update", error)
    //     }
    // }
    const handelUpdate = async(id) => {
  
        try {

            const response = await api({
                url:`${updateTask.url}/${id}`,
                method:updateTask.method,
                data:{
                    task,
                    description
                }
            })
            // if(response.ok){
            //     return alert("Data is Loaded")
            // }
            alert("Data is updated Successfully")
            setDescription("")
            setTask("")
            
            navigate('/listTask')

        } catch (error) {
            console.log("Server Side Error", error)

        }
    }
    return (
        <div className=' mt-10'>


            <div className='flex justify-center items-center '>



                <div className=' bg-white h-4xl w-2xl shadow-2xl rounded-2xl'>
                    <form action="" onSubmit={handelSubmit}>
                        <div className='pl-6'>
                            <label className='block text-xl font-bold text-gray-500 ' htmlFor="">Task:</label>
                            <input
                                value={task}
                                onChange={(e) => setTask(e.target.value)}
                                className='border w-lg h-11 rounded-lg border-gray-400 pl-5 mb-5' type="text " placeholder={state.task} />
                        </div>
                        <div className='pl-6'>
                            <label className='block text-xl font-bold text-gray-00 ' htmlFor="" >Description:</label>
                            <input
                                placeholder={state.description}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className='border w-lg h-11 rounded-lg border-gray-400 pl-5 mb-5' type="text" />
                        </div>

                        <div className='flex justify-center items-center mt-8'>
                            <button
                                onClick={() => handelUpdate(state.id)}

                                className='bg-sky-300 text-white text-xl font-bold p-1.5 w-3xs rounded-lg mb-24'>Update Task</button>
                        </div>
                    </form>
                </div>

            </div>

        </div>
    )
}

export default Update

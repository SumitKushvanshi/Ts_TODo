import React, { useEffect, useState } from 'react'
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FaDeleteLeft } from "react-icons/fa6";
import { data, useNavigate } from 'react-router';
import { CiEdit } from "react-icons/ci";
import axios from 'axios'
import api from '../ApiCall/axois';
import { deleteTask, getTask } from '../ApiCall/ApiRoutes';


function ListTask() {
    const navigate = useNavigate()
    const [task, setTask] = useState([])
    useEffect(() => {
        findTask()

    }, [])

    const findTask = async () => {

        try {
            const response = await api({
                url:getTask.url,
                method:getTask.method
            })
                
                
            


            console.log(response.data)
            setTask(response.data.row)

        } catch (error) {
            console.log("Server Side Error", error)

        }
    }




    // const handelDelete = async(id) => {

    //     try {
    //         const response = await fetch(`http://localhost:3000/delete/${id}`,{
    //             method: "PUT"
    //         })
    //         const data=await response.json()
    //         if (!response.ok) {
    //             return alert("Data Are not Deleted Successfully")

    //         }        
    //         alert("Data is Deleted Successfully")
    //         findTask()
    //     } catch (error) {
    //         console.log("Server Ise Error", error)

    //     }

    // }

    const handlDelete = async (id) => {
        try {
            console.log(id)
            const response = await api({
                url: `${deleteTask.url}/${id}`,
                method: deleteTask.method,

            })

            alert("Data is Deleted Successfully")
            findTask()

        } catch (error) {
            console.log("Server side Error", error)

        }

    }

    return (
        <div>

            <div className='flex justify-center items-center'>
                <table className='bg-white shadow-2xl mt-8 ml-6 rounded-2xl'>
                    <tbody>
                        <tr className=' flex gap-56 p-4'>
                            <th >ID</th>
                            <th >Task</th>
                            <th >Description</th>
                            <th >Opration</th>
                        </tr>
                        {
                            task.map((item, id) => {
                                return (
                                    <tr key={id} className='flex justify-between items-center pb-4 '>
                                        <td className='pl-10'>{item.id}</td>
                                        <td >{item.task}</td>
                                        <td >{item.description}</td>
                                        <div className=''>
                                            <td className=' flex pr-2 flex-row gap-4 justify-end'>
                                                <div>
                                                    <button
                                                        className='bg-sky-300 h-7 w-16 flex justify-center items-center rounded-md '
                                                        onClick={() => handlDelete(item.id)}>
                                                        <FaDeleteLeft className='text-2xl' />
                                                    </button>
                                                </div>

                                                <div className=''>
                                                    <button

                                                        onClick={() => navigate("/update", {
                                                            state: {
                                                                task: item.task,
                                                                description: item.description,
                                                                id: item.id
                                                            }
                                                        })}
                                                        className='bg-sky-300 h-7 w-16 flex justify-center items-center rounded-md '
                                                    >
                                                        <CiEdit className='text-2xl' />
                                                    </button>
                                                </div>
                                            </td>
                                        </div>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>



            </div>
            <div className='flex justify-center mt-9'>
                <button
                    onClick={() => navigate('/addtask')}
                    className='bg-sky-300 h-9 w-30 rounded-md'>Add New Task</button>
            </div>


        </div>
    )
}

export default ListTask

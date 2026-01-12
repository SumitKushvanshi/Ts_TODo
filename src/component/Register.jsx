import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import api from '../ApiCall/axois'
import { registerRoute } from '../ApiCall/ApiRoutes'

function Register() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const navigate=useNavigate()

    const handelSubmit=(e)=>{
        e.preventDefault()
    }

    const handelSignUp=async()=>{
        try {
            const response = await api({
                url: registerRoute.url,
                method: registerRoute.method,
               data:{
                name:name,
                email:email,
                password:password
               }

            })
            
            if(response.status!==201){
                alert("Server side Error") 
                return       
                               
            }
            alert("User is register Successfully")
            setName('')
            setEmail('')
            setPassword('')
            navigate('/')

              

            
        } catch (error) {

            console.log("Server side error",error)
            
        }

    }
    return (
        <div className='flex justify-center items-center'>
            <div className='flex justify-center items-center h-96 w-5xl  bg-white shadow-2xl rounded-2xl mt-8'>
                <form className='' onSubmit={handelSubmit}>
                    <div>

                        <label className='block text-xl font-bold text-gray-500 ' htmlFor="">Name:</label>
                        <input
                        value={name}
                        onChange={(e)=>setName(e.target.value)}
                        className='border border-gray-500 w-xl h-10 rounded-xl pl-2.5 mb-3' type="text" placeholder='Enter your name' />

                    </div>
                    <div>
                        <label className='block text-xl font-bold text-gray-500' htmlFor="">Email:</label>
                        <input
                        value={email}
                        onChange={(e)=>setEmail(e.target.value)}
                        className='border  border-gray-500 w-xl h-10 rounded-xl pl-2.5 mb-3' type="email" placeholder='Enter your Email..' />

                    </div>
                    <div>
                        <label className='block text-xl font-bold text-gray-500' htmlFor="">Password:</label>
                        <input
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className='border  border-gray-500 w-xl h-10 rounded-xl pl-2.5 mb-3' type="password" placeholder='Enter Password' />
                    </div>

                    <div className='flex justify-center items-center mt-8'>
                        <button 
                        onClick={handelSignUp}
                        className='bg-sky-300 text-white text-xl font-bold p-1.5 w-lg rounded-lg'>Signup</button>
                    </div>

                   <div className='flex justify-center mt-4 '>
                     <p>If you have an account than <span onClick={()=>navigate('/')} className='text-sky-300 font-bold cursor-pointer'>Login</span> </p>
                   </div>


                </form>

           
            </div>
        </div>
    )
}

export default Register

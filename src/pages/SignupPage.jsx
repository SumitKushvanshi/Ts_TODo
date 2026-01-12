import React, { useState } from 'react'
import { FaUserAltSlash } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router';
import api from '../ApiCall/axois';
import { registerRoute } from '../ApiCall/ApiRoutes';


function SignupPage() {
    const[name,setName]=useState('')
    const[email,setEmail]=useState("")
    const[password,setPassword]=useState("")
    const navigate=useNavigate()


    const handelSubmit=(e)=>{
        e.preventDefault()
    }

    const handelRegister=async()=>{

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
        <div className='bg-[#FF6767] h-full w-full'>
            <div className=' flex h-screen w-screen bg-[url(/images/background.png)] bg-cover bg-no-repeat justify-center items-center'>
                <div className='h- w-7xl bg-white mr-16 ml-16 flex rounded-2xl'>
                    <div className=' h-ful w-1/2'>
                        <img src='images\R 2.png' className='w-md p-5' />
                    </div>
                    <div className='ml-3 mt-16'>
                        <form onSubmit={handelSubmit}>
                            <p className='mt-6 text-2xl font-bold'>Sign up</p>
                            <div className='flex gap-2.5  items-center border h-11 w-96 pl-2.5 mt-8 rounded-md border-[#565454] '>
                                <FaUserAltSlash />

                                <input
                                value={name}
                                onChange={(e)=>setName(e.target.value)}
                                type="text" placeholder='Enter Your name' className='text-[#565454] outline-none' />
                            </div>


                            <div className='flex gap-2.5  items-center border h-11 w-96 pl-2.5 mt-8 rounded-md border-[#565454]'>
                                <MdEmail />

                                <input 
                                value={email}
                                onChange={(e)=>setEmail(e.target.value)}
                                type="email" placeholder='Enter Your Email' className='text-[#565454] outline-none' />
                            </div>


                            <div className='flex gap-2.5  items-center border h-11 w-96 pl-2.5 mt-8 rounded-md border-[#565454]'>
                                <FaLock />

                                <input 
                                value={password}
                                onChange={(e)=>setPassword(e.target.value)}
                                type="password" placeholder='Enter Your Password' className='text-[#565454] outline-none' />
                            </div>

                            <div className='mt-8 flex justify-center bg-[#FF6767] h-10 w-70 rounded-md'>
                                <button
                                onClick={handelRegister}
                                className='text-white font-bold'>Register</button>
                            </div>



                        </form>

                        <div className='mt-5'>
                            <p>Already have an account?<span className='text-sky-400 font-bold cursor-pointero' onClick={()=>navigate('/dashboard')}> Sign in</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>



    )
}

export default SignupPage

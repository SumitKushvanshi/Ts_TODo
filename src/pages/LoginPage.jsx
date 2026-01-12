import React from 'react'
import { FaUserAltSlash } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router';
import { useState } from 'react';
import api from '../ApiCall/axois';
import { loginRoute } from '../ApiCall/ApiRoutes';


function LoginPage() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const handelSubmit = (e) => {
        e.preventDefault()
    }


    const handelLogin = async () => {
        try {
            const response = await api({
                url: loginRoute.url,
                method: loginRoute.method,
                data: {
                    email,
                    password
                }
            })

            if (!email || !password) {
                alert("Fill all field")
                return
            }
            if (response.status !== 200) {
                alert(response.statusText)
                return
            }
            setEmail('')
            setPassword('')
            alert("User login successfully")


            localStorage.setItem('email', response.data.email)


            navigate('/dashTask')




        } catch (error) {

            console.log("Server side error", error)

        }

    }
    return (
        <div className='bg-[#FF6767] h-full w-full'>
            <div className=' flex h-screen w-screen bg-[url(/images/background.png)] bg-cover bg-no-repeat justify-center items-center'>
                <div className=' w-7xl bg-white mr-16 ml-16 flex justify-center  rounded-2xl px-20 py-20'>

                    <div className='flex justify-between items-center  w-[50%]'>
                        <form onSubmit={handelSubmit}>
                            <p className='mt-6 text-2xl font-bold'>Sign In</p>



                            <div className='flex gap-2.5  items-center border h-11 w-96 pl-2.5 mt-8 rounded-md border-[#565454]'>
                                <MdEmail />

                                <input
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email" placeholder='Enter Your Email' className='text-[#565454] outline-none' />
                            </div>


                            <div className='flex gap-2.5  items-center border h-11 w-96 pl-2.5 mt-8 rounded-md border-[#565454]'>
                                <FaLock />

                                <input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password" placeholder='Enter Your Password' className='text-[#565454] outline-none' />
                            </div>

                            <div className='mt-8 flex justify-center bg-[#FF6767] h-10 w-96 rounded-md'>
                                <button
                                    onClick={handelLogin}
                                    className='text-white font-bold'>Login</button>
                            </div>




                            <div className='mt-12'>
                                <div className='flex gap-3'>
                                    <p>Login with</p>
                                    <button>  <img src="/images/google.png" alt="Path is not valid" height={20} width={20} /></button>
                                    <button> <img src="/images/facebook.png" alt="Path is not valid" height={30} width={30} /></button>
                                    <button><img src="/images/X.png" alt="Path is not valid" height={30} width={30} /></button>
                                </div>
                            </div>

                            <div className='mt-5'>
                                <p>Already have an account?<span className='text-sky-400'
                                    onClick={() => navigate('/signup')}
                                > Sign in</span></p>
                            </div>
                        </form>

                    </div>

                    <div className=' flex justify-end w-[50%]'>
                        <img src='images\loginlogo.png' className='w-96 h-96' />
                    </div>
                </div>
            </div>
        </div>



    )
}

export default LoginPage

import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import api from '../ApiCall/axois'
import { loginRoute } from '../ApiCall/ApiRoutes'

function Login() {


    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const handelSubmit = (e) => {
        e.preventDefault()

    }

    const handelLogin = async() => {
        try {
            const response = await api({
                url:loginRoute.url,
                method:loginRoute.method,
                data:{
                    email,
                    password
                }
            })
         
            if(!email || !password){
                alert("Fill all field")
                return
            }
            if(response.status!==200){
                alert(response.statusText)
                return
            }
            setEmail('')
            setPassword('')
            alert("User login successfully")


            localStorage.setItem('token', response.data.token)
            
            navigate('/listTask')
          



        } catch (error) {

            console.log("Server side error", error)

        }

    }
    return (
        <div className='flex justify-center items-center'>
            <div className='flex justify-center items-center h-96 w-5xl  bg-white shadow-2xl rounded-2xl mt-8'>
                <form className='' onSubmit={handelSubmit}>

                    <div>
                        <label className='block text-xl font-bold text-gray-500' htmlFor="">Email:</label>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='border  border-gray-500 w-xl h-10 rounded-xl pl-2.5 mb-3' type="email" placeholder='Enter your Email..' />

                    </div>
                    <div>
                        <label className='block text-xl font-bold text-gray-500' htmlFor="">Password:</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='border  border-gray-500 w-xl h-10 rounded-xl pl-2.5 mb-3' type="password" placeholder='Enter Password' />
                    </div>

                    <div className='flex justify-center items-center mt-8'>
                        <button
                            onClick={handelLogin}
                            className='bg-sky-300 text-white text-xl font-bold p-1.5 w-lg rounded-lg'>Login</button>
                    </div>

                    <div className='flex justify-center mt-4 '>
                        <p>If you don't have an account than <span onClick={() => navigate('/signup')} className='text-sky-300 font-bold cursor-pointer'>create account</span> </p>
                    </div>


                </form>


            </div>
        </div>
    )
}

export default Login

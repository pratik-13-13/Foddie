import React from 'react'
import { useState } from 'react';
import { FaRegEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

function SignUp() {
    const primaryColor = "#ff4d2d";
    const hoverColver = "#e64323";
    const bgColor = "#fff9f6";
    const borderColor = "#ddd";
    const [showPassword, setShowPassword] = useState(false)
    const [role, setRole] = useState("user")
    return (
        <div className='min-h-screen w-full flex items-center justify-center p-4' style={{ backgroundColor: bgColor }}>
            <div className={`bg-white rounded-xl w-full max-w-md p-8 border-[1px]`}
                style={{
                    border: `1px solid ${borderColor}`
                }}>
                <h1 className={`text-3xl font-bold mb-2`} style={{ color: primaryColor }}>Foddiee</h1>
                <p className='text-gray-600 mb-8'>Create your account to get standard with delicious food deliveries</p>

                {/* fullname */}

                <div className=' mb-4'>
                    <label htmlFor="fullname" className='block text-gray-700 font-medium mb-1'>Full name</label>
                    <input type="text" className='w-full border rounded-lg px-3 py-2 focus:outline-none'
                        placeholder='Enter  your full name'
                        style={{
                            border: `1px solid ${borderColor}`
                        }} />
                </div>


                {/* email */}

                <div className=' mb-4'>
                    <label htmlFor="email" className='block text-gray-700 font-medium mb-1'>Email</label>
                    <input type="email" className='w-full border rounded-lg px-3 py-2 focus:outline-none'
                        placeholder='Enter  your email'
                        style={{
                            border: `1px solid ${borderColor}`
                        }} />
                </div>

                {/* mobile */}

                <div className=' mb-4'>
                    <label htmlFor="mobile" className='block text-gray-700 font-medium mb-1'>Mobile</label>
                    <input type="mobile" className='w-full border rounded-lg px-3 py-2 focus:outline-none '
                        placeholder='Enter your mobile number'
                        style={{
                            border: `1px solid ${borderColor}`
                        }} />
                </div>

                {/* Password */}

                <div className=' mb-4'>
                    <label htmlFor="password" className='block text-gray-700 font-medium mb-1'>Password</label>
                    <div className='relative'>
                        <input type={`${showPassword ? "text" : "password"}`} className='w-full border rounded-lg px-3 py-2 focus:outline-none pr-10'
                            placeholder='Enter your password'
                            style={{
                                border: `1px solid ${borderColor}`
                            }} />

                        <button className='absolute rigth-3 cursor-pointer top-[14px] text-gray-500' onClick={() => setShowPassword(prev => !prev)}>{!showPassword ? <FaRegEye /> : <FaEyeSlash />}</button>
                    </div>
                </div>

                {/* role */}

                <div className=' mb-4'>
                    <label htmlFor="Role" className='block text-gray-700 font-medium mb-1'>Role</label>
                    <div className='flex gap-2'>

                        {["User", "Owner", "Diliveryboy"].map((r)=>(
                           <button className='flex-1 border rounded-lg px-3 py-2 text-center font-medium transition-colors'>{r}</button> 
                        ))}

                    </div>
                </div>


            </div>

        </div>
    )
}

export default SignUp

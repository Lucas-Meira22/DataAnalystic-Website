import React from 'react'
import { ReactTyped, Typed } from "react-typed";

const Hero = () => {
  return (
    <div className='text-white'>
        <div className="flex flex-col text-center w-full h-screen mx-auto max-w-[800px] mt-[-95px] justify-center">
            <p className='font-bold text-[#00df9a] pb-3 uppercase'>Growing with data anlystic</p>

            <h1 className='md:text-7xl sm:text-6xl text-4xl font-bold md:py-5'>Grow with data</h1>
            <div className='flex justify-center'>
                <p className='md:text-5xl sm:text-4xl text-xl font-bold '>Fast, flexible financing for</p>
                <ReactTyped className="md:text-5xl sm:text-4xl text-xl font-bold pl-3" strings={['BSB','BTC',"SSAS"]} typeSpeed={120} backSpeed={140} loop/>  
            </div>
            <p className='pt-6 md:text-2xl  text-xl font-bold text-gray-500'>Monitoring your data analystic to increase your revenue for BTC,SSAS and BSB platforms</p>
            <button className='bg-[#00df9a] w-[150px] rounded-md font-medium my-6 mx-auto py-3 text-black'>Get Started</button>
        </div>
    </div>

  )
}

export default Hero
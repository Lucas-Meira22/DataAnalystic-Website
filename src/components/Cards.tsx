import React from 'react'

const Cards = () => {
  return (
    <div className=' flex w-full flex-wrap flex-col md:flex-row bg-[#2b9c72] py-16 px-4 max-w-[1240px] justify-center gap-x-4'>
        
        <div className=" flex flex-col  shadow justify-center text-center  w-[350px] h-[450px] bg-gray-700 rounded-lg hover:scale-105 duration-300">

            <img src="/src/assets/react.svg" alt="" className=' flex mx-auto -mt-8 w-20 h-25 pb-5  ' />

            <h1 className='font-bold text-2xl pt py-4'>Single User</h1>

            <p className='font-bold text-2xl pt-4'>$149</p>

            <ul className='pt-15' >
                <li className=' border-t-2 border-gray-50 w-40 mx-auto py-2 '>500 GB Storage</li>
                <li className='border-t-2 border-gray-50 w-40 mx-auto py-2'>1 User Allowed</li>
                <li className='border-t-2 border-b-2 border-gray-50 w-40 mx-auto py-2 '>Send up to 2 GB</li>
            </ul>
            <button className='bg-[#00df9a] w-[150px] rounded-md font-medium my-5 mx-auto py-3 text-black hover:bg-[#09b07b] transition-colors '>Start Trial</button>

        </div>

        
        <div className=" flex flex-col  shadow justify-center text-center  w-[350px] h-[450px] bg-gray-700 rounded-lg hover:scale-105 duration-300">

            <img src="/src/assets/react.svg" alt="" className=' flex mx-auto -mt-8 w-20 h-25 pb-5  ' />

            <h1 className='font-bold text-2xl pt py-4'>Partnership</h1>

            <p className='font-bold text-2xl pt-4'>$199</p>

            <ul className='pt-15' >
                <li className=' border-t-2 border-gray-50 w-40 mx-auto py-2 '>1 TB Storage</li>
                <li className='border-t-2 border-gray-50 w-40 mx-auto py-2'>3 User Allowed</li>
                <li className='border-t-2 border-b-2 border-gray-50 w-40 mx-auto py-2 '>Send up to 10 GB</li>
            </ul>
            <button className='bg-[#00df9a] w-[150px] rounded-md font-medium my-5 mx-auto py-3 text-black hover:bg-[#09b07b] transition-colors'>Start Trial</button>

        </div>

        
        <div className=" flex flex-col  shadow justify-center text-center  w-[350px] h-[450px] bg-gray-700 rounded-lg hover:scale-105 duration-300">

            <img src="/src/assets/react.svg" alt="" className=' flex mx-auto -mt-8 w-20 h-25 pb-5  ' />

            <h1 className='font-bold text-2xl pt py-4'>Group Account</h1>

            <p className='font-bold text-2xl pt-4'>$299</p>

            <ul className='pt-15' >
                <li className=' border-t-2 border-gray-50 w-40 mx-auto py-2 '>5 TB Storage</li>
                <li className='border-t-2 border-gray-50 w-40 mx-auto py-2'>10 User Allowed</li>
                <li className='border-t-2 border-b-2 border-gray-50 w-40 mx-auto py-2 '>Send up to 20 GB</li>
            </ul>
            <button className='bg-[#00df9a] w-[150px] rounded-md font-medium my-5 mx-auto py-3 text-black  hover:bg-[#09b07b] transition-colors'>Start Trial</button>

        </div>

        
    </div>
  )
}

export default Cards
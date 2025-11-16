import React from 'react'

const Newsletters = () => {
  return (
    <div className='w-full py-16 text-white'>
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-3">
            <div className='lg:col-span-2'>
                <h1 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2'>Want tips & tricks to optimize your flow?</h1>
                <p>Sign up to our Newsletters and stay up to date</p>
            </div>
            <div className="my-4">
                <div className="flex flex-col w-full sm:flex-row items-center justify-between full">
                    <input type="email" placeholder='Enter email' className='bg-[#00df9a] flex mx-3 rounded w-full p-3 text-black'/>
                    <button className='bg-[#00df9a] w-[150px] rounded-md font-medium my-6 mx-auto py-3 text-black  '>Notify me</button>
                </div>
                <p>We care bout the protection of your data.Read our <span className='text-[#00df9a]'>Privacy Policy</span> </p>
            </div>

            
        </div>
    </div>
  )
}

export default Newsletters
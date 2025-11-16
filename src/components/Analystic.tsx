import React from 'react'
import Laptop from '../assets/laptop.jpg' 
const Analystic = () => {
  return (
    <div className='w-full bg-[#2b9c72] py-16 px-4' >
        <div className="max-w-[1240px] mx-auto grid md:grid-cols-2">
            
            <div className="pr-4">
                <img src={Laptop} alt="img" />
            </div>
            <div className="flex flex-col text-left justify-center pb-5">
                <p className='text-[#00df9a] uppercase font-bold pb-2'>Data Analystic Dashboard </p>
                <h1 className='text-black font-black pb-2'>Manage Data Analystic Centrally</h1>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Amet officia odio et nobis, excepturi illum nesciunt reprehenderit quas tenetur exercitationem reiciendis aliquid eaque vero. Dolorum provident voluptatibus consequuntur quas ipsa?</p>
                <button className='text-[#00df9a] w-[150px] rounded-md font-medium my-6 mx-auto py-3 bg-black  '>Get Started</button>

            </div>
        </div>

    </div>
  )
}
// text-[#00df9a]
export default Analystic
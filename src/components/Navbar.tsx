import React, {useState} from 'react';
import {AiOutlineClose,AiOutlineMenu} from 'react-icons/ai'
const Navbar  = () =>{

    const [nav,setNav] = useState(true);

    const handleNav = () => {
        setNav(!nav);
    };

    return (
        <div className=" flex justify-between h-24 items-center text-white max-w-[1450px] mx-auto px-4">
            <h1 className='w-full text-3xl font-bold text-[#00df9a]'>REACT</h1>
        
            <ul className='hidden md:flex'>
                <li className='p-4'>Home</li>
                <li className='p-4'>Resources</li>
                <li className='p-4'>Company</li>
                <li className='p-4'>About</li>
                <li className='p-4'>Contact</li>
            </ul>
            <div onClick={handleNav} className='block md:hidden'>
                {!nav ? <AiOutlineClose size={20}></AiOutlineClose> : <AiOutlineMenu size={20}></AiOutlineMenu>}
            </div>
            <div className={!nav ? "fixed left-0 top-0 w-[60%] h-full border-r border-r-green-900  bg-[#000300] ease-in-out duration-500" : "fixed -left-full"}>
                <h1 className='w-full text-3xl font-bold text-[]'>REACT</h1>
                
                <ul className='pt-12 uppercase p-4'>
                    <li className='p-4 border-b' >Home</li>
                    <li className='p-4 border-b'>Resources</li>
                    <li className='p-4 border-b'>Company</li>
                    <li className='p-4 border-b'>About</li>
                    <li className='p-4 '>Contact</li>
                </ul>
            </div>
        </div>


    )
}

export default Navbar
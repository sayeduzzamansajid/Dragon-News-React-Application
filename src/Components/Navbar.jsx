import React from 'react';
import { NavLink } from 'react-router';
import profilePic from '../assets/user.png'

const Navbar = () => {
    return (
        <div className=' w flex justify-between items-center'> 
            <div className='w-[15vw]'>

            </div>
            <div className='flex gap-6 items-center text-gray-500 font-semibold'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='flex gap-6 items-center'>
                <div className='bg-black p-0.5 rounded-full'>
                    <img className='rounded-full' src={profilePic} alt="" />
                </div>
                <button className='btn btn-primary text-white px-7'>Login</button>
            </div>
        </div>
    );
};

export default Navbar;
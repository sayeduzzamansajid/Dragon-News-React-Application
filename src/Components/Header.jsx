import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
    return (
        <div className='flex flex-col justify-center items-center gap-3 mt-12'>
            <img  src={logo} alt="" />
            <h3 className='text-xl text-gray-400'>Jurnalism without fear and favour</h3>
            <p className='text-gray-500 font-semibold'>{format(new Date(),"EEEE, MMMM MM, yyyy")}</p>
        </div>
    );
};

export default Header;
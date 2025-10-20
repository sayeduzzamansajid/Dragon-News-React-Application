import React from 'react';
import swim from '../assets/swimming.png';
import classimg from '../assets/class.png';
import play from '../assets/playground.png';
const QZone = () => {
    return (
        <div className='pl-6 bg-stone-100 pt-4 rounded-lg'>
            <h1 className='font-semibold text-2xl my-5 '>Q-Zone</h1>
            <div className='space-y-5 pb-6'>
                <img src={swim} alt="" />
                <img src={classimg} alt="" />
                <img src={play} alt="" />
            </div>
            
        </div>
    );
};

export default QZone;
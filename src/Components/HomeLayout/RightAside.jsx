import React from 'react';
import SocialLogIn from './SocialLogIn';
import FindUs from '../FindUs';
import QZone from '../QZone';

const RightAside = () => {
    return (
        <div className='w-full'>
            <SocialLogIn/>
            <FindUs/>
            <QZone/>
        </div>
    );
};

export default RightAside;
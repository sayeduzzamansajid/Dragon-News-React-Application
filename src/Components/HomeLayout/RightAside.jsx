import React from 'react';
import SocialLogIn from './SocialLogIn';
import FindUs from '../FindUs';
import QZone from '../QZone';
import Ads from '../Ads';

const RightAside = () => {
    return (
        <div className='w-full'>
            <SocialLogIn/>
            <FindUs/>
            <QZone/>
            <Ads/>
        </div>
    );
};

export default RightAside;
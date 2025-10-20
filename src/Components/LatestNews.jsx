import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='w mx-auto my-4 flex gap-4 items-center bg-base-200 p-3'>
            <p className='bg-secondary text-base-100 px-3 py-2'>Latest</p>
            <Marquee className='flex gap-8' pauseOnHover={true}>
                <p className='font-bold'><strong>BREAKING:</strong> 7.2 magnitude earthquake shakes coastal metropolis — emergency services report widespread damage and ongoing rescue operations.</p>
                <p className='font-bold'><strong>BREAKING:</strong> Global markets tumble as major tech stocks plunge after unexpected earnings reports; regulators monitoring for broader fallout.</p>
                <p className='font-bold'><strong>BREAKING:</strong> World leaders announce landmark climate pact after overnight negotiations, committing to accelerated emissions cuts and green funding.</p>

            </Marquee>

        </div>
    );
};

export default LatestNews;
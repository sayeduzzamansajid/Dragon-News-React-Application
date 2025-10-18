import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='w mx-auto my-4 flex gap-4 items-center bg-base-200 p-3'>
            <p className='bg-secondary text-base-100 px-3 py-2'>Latest</p>
            <Marquee pauseOnHover={true}>
                <p className='font-semibold'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic qui cum non sed reiciendis? Nisi iure vel iste hic suscipit. Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum culpa recusandae voluptatem dolorem atque fuga voluptate porro doloribus inventore id. Excepturi esse harum expedita ipsam totam similique et numquam ad?</p>
            </Marquee>
            
        </div>
    );
};

export default LatestNews;
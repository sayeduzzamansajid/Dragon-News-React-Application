import React, { Suspense } from 'react';
import Categories from '../Categories';
import Loading from '../../Pages/Loading';

const LeftAside = () => {
    return (
        <div className=''>
            <Suspense fallback={<Loading></Loading>}>
                <Categories/>
            </Suspense>
        </div>
    );
};

export default LeftAside;
import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/HomeLayout/LeftAside';
import RightAside from '../Components/HomeLayout/RightAside';

const HomeLayout = () => {
    return (
        <div>
            <Header></Header>

            <section> <LatestNews/> </section>

            <nav> <Navbar/> </nav>

            <main className='w grid grid-cols-12 gap-3 '>

                <aside className='col-span-3 '> <LeftAside/> </aside>

                <section className="main col-span-6 ">
                    <Outlet />
                </section>

                <aside className='col-span-3'> <RightAside/></aside>
            </main>
        </div>
    );
};

export default HomeLayout;
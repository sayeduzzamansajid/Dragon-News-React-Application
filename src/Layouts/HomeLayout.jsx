import React from 'react';
import { Outlet } from 'react-router';
import Header from '../Components/Header';
import LatestNews from '../Components/LatestNews';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/HomeLayout/LeftAside';
import RightAside from '../Components/HomeLayout/RightAside';
import Footer from '../Components/Footer';

const HomeLayout = () => {
    return (
        <div>
            <Header></Header>

            <section> <LatestNews/> </section>

            <nav> <Navbar/> </nav>

            <main className='w grid grid-cols-12 gap-3 '>

                <aside className='col-span-3 sticky top-0 h-fit'> <LeftAside/> </aside>

                <section className="main col-span-6 ">
                    <Outlet />
                </section>

                <aside className='col-span-3 sticky top-0 h-fit'> <RightAside/></aside>
            </main>

            <Footer></Footer>
        </div>
    );
};

export default HomeLayout;
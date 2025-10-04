import { Outlet } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import LeftNavbar from '../components/layout-components/LeftNavbar';
import RightNavbar from '../components/layout-components/RightNavbar';
import Navbar from '../components/Navbar';

const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header />
            </header>

            <section className='w-11/12 mx-auto dragon-shade-bg p-3'>
                <LatestNews />
            </section>

            <nav className='w-11/12 mx-auto my-2'>
                <Navbar />
            </nav>

            <main className='w-11/12 mx-auto pt-5 grid grid-cols-12 gap-8'>
                <aside className='col-span-3'><LeftNavbar /></aside>
                <section className='col-span-6'><Outlet /></section>
                <aside className='col-span-3'> <RightNavbar /></aside>

            </main>
            <footer></footer>
        </div>
    );
};

export default HomeLayout; 
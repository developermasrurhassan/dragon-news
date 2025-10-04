import React from 'react';
import { NavLink } from 'react-router';
import user from '../assets/iamge/user.png'

const Navbar = () => {
    return (
        <div className='flex justify-between items-center p-3 '>
            {/* //a blank div  */}
            <div className="blank"></div>

            {/* //navlinks div  */}

            <div className="space-x-4 text-gray-400">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>

            {/* user profile div */}
            <div className="flex gap-3 items-center ">
                <div><img src={user} alt="" /></div>
                <button className='btn bg-black text-amber-50 px-10 py-2 '>Login</button>
            </div>

        </div>
    );
};

export default Navbar;
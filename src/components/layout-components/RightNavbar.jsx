import React from 'react';
import SocialLogin from './SocialLogin';
import Findus from './Findus';

const RightNavbar = () => {
    return (
        <div className='space-y-6'>
            <div className='space-y-3'>
                <h2 className="text-xl font-semibold">Log in with</h2>
                <SocialLogin />
            </div>

            {/* //log in section */}

            <div className='space-y-3'>
                <h2 className="text-xl font-semibold">Find Us On</h2>
                <Findus />
            </div>

            {/* //social media section */}


            {/* //QZ section */}
        </div>
    );
};

export default RightNavbar;
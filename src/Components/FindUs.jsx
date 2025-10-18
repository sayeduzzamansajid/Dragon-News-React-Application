import React from 'react';
import { CiFacebook } from 'react-icons/ci';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div className='mt-10'>
            <h2 className='font-semibold mb-5 text-2xl pl-5'>Find Us On</h2>
            <div className="join join-vertical w-full p-5">
                <button className="btn join-item flex pl-0 bg-base-100  fbtn">
                    <CiFacebook />
                    <span>Facebook</span>
                </button>
                <button className="btn join-item flex pl-0 bg-base-100  fbtn">
                    <FaTwitter />
                    <span>Twitter</span>
                </button>
                <button className="btn join-item flex pl-0 bg-base-100  fbtn">
                    <FaInstagram />
                    <span>Instagram</span>
                </button>
            </div>
        </div>
    );
};

export default FindUs;
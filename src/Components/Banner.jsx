import React from 'react';
import heroImage from '../assets/hero.png'
import { FaAppStoreIos, FaGooglePlay } from 'react-icons/fa';

const Banner = () => {
    return (
        <div className='lg:max-w-[1024px] mx-auto text-[#001931] text-center mt-[80px] p-3 pb-0 md:p-0'>
            <h1 className='text-6xl lg:text-7xl font-bold'>We Build <br /> <span className='text-[#632EE3]'>Productive</span> Apps</h1>
            <p className='text-[#627382] mt-4 mb-10'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='mb-10'>
                <a href='https://play.google.com/store/apps?hl=en' target='_blank' className="btn btn-outline mr-5 border-gray-400 transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"><FaGooglePlay></FaGooglePlay> Google Play</a>
                <a href='https://www.apple.com/app-store/' target='_blank' className="btn btn-outline border-gray-400 transform transition duration-300 hover:-translate-y-1 hover:shadow-lg"><FaAppStoreIos></FaAppStoreIos> App Store</a>
            </div>
            <div>
                <img src={heroImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;
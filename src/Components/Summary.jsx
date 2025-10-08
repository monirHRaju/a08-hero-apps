import React from 'react';

const Summary = () => {
    return (
        <div className='py-[80px] text-white text-center bg-linear-to-b from-[#632EE3] to-[#9F62F2]'>
            <h1 className=' text-5xl font-semibold'>Trusted by Millions, Built for You</h1>
            <div className='flex justify-around flex-col md:flex-row'>
                <div className='mt-10'>
                    <p className='font-thin'>Total Downloads</p>
                    <h1 className='text-6xl font-extrabold my-5'>29.6M</h1>
                    <p className='font-thin'>21% more than last month</p>
                </div>
                
                <div className='mt-10'>
                    <p className='font-thin'>Total Reviews</p>
                    <h1 className='text-6xl font-extrabold my-5'>906K</h1>
                    <p className='font-thin'>46% more than last month</p>
                </div>
                <div className='mt-10'>
                    <p className='font-thin'>Active Apps</p>
                    <h1 className='text-6xl font-extrabold my-5'>132+</h1>
                    <p className='font-thin'>31 more will Launch</p>
                </div>

            </div>
        </div>
    );
};

export default Summary;
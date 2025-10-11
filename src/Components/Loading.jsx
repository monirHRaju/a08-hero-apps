import React from 'react';

const Loading = () => {
    return (
        <div className='h-full flex flex-col content-center'>
            <img src="../assets/logo.png" className='w-[200px] animate-spin' alt="" />
            <h1 className='text-5xl font-bold'>Loading...</h1>
        </div>
    );
};

export default Loading;
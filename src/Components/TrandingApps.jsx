import React from 'react';
import Card from './Card';
import { Link } from 'react-router';
const TrandingApps = ({trendingApps}) => {

    // console.log(trendingApps)
    

    return (
        <div className='md:max-w-[1440px] mx-auto text-center my-[80px] p-3 lg:p-0'>
            <h1 className='text-5xl font-bold text-[#001931]'>Trending Apps</h1>
            <p className='text-[#627382] mt-4'>Explore All Trending Apps on the Market developed by us</p>
            <div className='cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:max-w-[1440px] mx-auto gap-4 my-10'>

                {
                    trendingApps.map(app => <Card key={app.id} app={app}></Card>)
                }


                
                
                
             

            </div>
            <Link to={'/apps'} className='btn bg-linear-to-b from-[#632EE3] to-[#9F62F2] text-white px-5 py-6' >
                Show All
            </Link>
           
        </div>
    );
};

export default TrandingApps;
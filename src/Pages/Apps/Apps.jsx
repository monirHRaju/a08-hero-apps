import React, { useState } from 'react';
import { useLoaderData } from 'react-router';
import Card from '../../Components/Card';
import NotFound from '../../Components/NotFound';

const Apps = () => {
    const initialData = useLoaderData()
    
    const [data, setData] = useState(initialData)



    const handleChange = e => {
        const keyword = e.target.value.toLowerCase()

        
        if(keyword === ""){
            setData(initialData)
            return
        }

        const filteredData = data.filter((app) =>
        app.title.toLowerCase().includes(keyword));
        
        setData(filteredData)
        
    }


    return (
        <div className='md:max-w-[1440px] mx-auto text-center my-[80px] p-3 lg:p-0'>
            <h1 className='text-5xl font-bold text-[#001931]'>Our All Applications</h1>
            <p className='text-[#627382] mt-4'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <div className='text-left flex justify-between'>
                <h2 className='text-2xl font-semibold text-[#001931]'>{data.length} Apps Found</h2>
                <label className="input">
                    <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                        <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                        >
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                        </g>
                    </svg>
                    <input type="search" required placeholder="Search app" onChange={handleChange} />
                </label>
                
            </div>
            <div className='cards grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:max-w-[1440px] mx-auto gap-4 my-10'>

                {
                    data.length > 0
                    ? data.map(app => <Card key={app.id} app={app}></Card>)
                    : <NotFound setData={setData} initialData={initialData}></NotFound>
                }


                
                
                
             

            </div>
           
           
        </div>
        
    );
};

export default Apps;
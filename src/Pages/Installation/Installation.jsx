import React, { useEffect, useState } from 'react';
import { getFromLS } from '../../Utility/LocalStorageData';
import { useLoaderData } from 'react-router';
import InstalledAppDetails from '../../Components/InstalledAppDetails';


const Installation = () => {

    const [installed, setInstalled] = useState([])
    const [sort, setSort] = useState("")

    const data = useLoaderData()

    useEffect(() => {
        const  installedApps = getFromLS();
        const converted = installedApps.map(id => parseInt(id));
        const myInstalledAppList = data.filter(app => converted.includes(app.id));

        setInstalled(myInstalledAppList)
    }, [])


    const handleSort =(type) => {
        setSort(type)

        if(type === "download") {
            const sortedByDownload = [...installed].sort((a,b) => b.downloads-a.downloads)
            setInstalled(sortedByDownload)
        }

        if(type === "rating"){
            const sortedByRating = [...installed].sort((a,b)=> b.ratingAvg - a.ratingAvg)

            setInstalled(sortedByRating)
        }
    }

    return (
         <div className='md:max-w-[1440px] mx-auto text-center my-[80px] p-3 lg:p-0'>
            <title>Hero Apps A08 | Installation </title>
            <h1 className='text-5xl font-bold text-[#272829]'>Your Installed Apps</h1>
            <p className='text-[#627382] mt-4'>Explore All Trending Apps on the Market developed by us </p>
            <div className='text-left flex justify-between mt-12'>
                <h2 className='text-2xl font-semibold text-[#001931]'>({installed.length}) Apps Found</h2>
                
                <div className="dropdown dropdown-bottom dropdown-center">
                    <div tabIndex={0} role="button" className="btn m-1">Sort by {sort? sort : ''}</div>
                    <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={()=> handleSort("download")}>Sort by download</a></li>
                        <li><a onClick={()=> handleSort("rating")}>Sort by rating</a></li>
                    </ul>
                    </div>
                    
            </div>
            <div className='cards lg:max-w-[1440px] mx-auto gap-4 my-10'>
                

            {
                installed.map(installedApp => <InstalledAppDetails key={installedApp.id} installedApp={installedApp}></InstalledAppDetails>)
            }

               
            
            
            
            </div>

        </div>
        
)};

export default Installation;
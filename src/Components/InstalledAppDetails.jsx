import React from 'react';
import iconDownload from '../assets/icon-downloads.png'
import iconRating from '../assets/icon-ratings.png'

const InstalledAppDetails = ({installedApp}) => {

    const {image, title, downloads, ratingAvg, size} = installedApp
    return (
         <div className='flex justify-between items-center gap-5 bg-white rounded-lg p-4 mb-5'>
                   <div className='flex items-center gap-5'>
                     <figure className='h-[100px] flex items-center'>
                        <img src={image} alt=""  className='w-[100px] rounded-lg'/>
                    </figure>
                    <div>
                        <h2 className='text-2xl font-medium'>{title}</h2>
                        <div className='flex flex-start gap-3 items-center'>
                            <div className='flex gap-2 items-center'>
                                <img src={iconDownload} className='w-3 text-green-500' alt="" />
                                <p className='text-green-500'>{downloads/10000} M</p>
                            </div>
                            
                            <div className='flex gap-2 items-center'>
                                <img src={iconRating} className='w-3' alt="" />
                                <p className='text-gray-400 my-4'>{ratingAvg}</p>
                            </div>
                            <p className='text-gray-400'>258 MB</p>
                        </div>

                    </div>
                   </div>
                    <div>
                        <button className='btn btn-success text-white'>Uninstall</button>
                    </div>

                </div>
    );
};

export default InstalledAppDetails;
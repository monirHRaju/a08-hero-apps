import React from 'react';
import iconDownload from '../../assets/icon-downloads.png'
import iconRating from '../../assets/icon-ratings.png'
import iconReview from '../../assets/icon-review.png'
import { useLoaderData, useParams } from 'react-router';
import { addToLS, getFromLS } from '../../Utility/LocalStorageData';
import { ToastContainer, toast } from 'react-toastify';
import { LiaEqualsSolid } from 'react-icons/lia';

const AppDetails = () => {
    const {id} = useParams();
    const appId = parseInt(id);
    const apps = useLoaderData()
    const currentApp = apps.find(app => app.id === appId)

    const {image, title, companyName, description, size, reviews, ratingAvg, downloads} = currentApp;

  
    const handleInstall = (id) => {
        const message = addToLS(id)
    
            if(message == 'success'){
                toast(`${title} Installed Successfully!`);
            } else if (message == 'failed'){

                toast(`${title} Already Installed!`);
            }
    }

    const getLsData =  getFromLS()
    const idFromLS = getLsData.find(lsAppId => lsAppId === id)
    // console.log(idFromLS)
    return (
        <div>
            <div className='flex py-[80px] gap-16 ml-20'>
                <div>
                   <figure className='w-[350px] p-3'>
                    <img src={image} className='h-[350px]' alt="" />
                   </figure>
                </div>
                <div>
                    
                    <title>Hero Apps A08 | {title} </title>
                    
                    <h2 className='text-3xl font-bold'>{title}</h2>
                    <p className='text-gray-400 my-4'>Developed by: <span className='bg-gradient-to-b from-[#632EE3] to-[#9F62F2] text-white '>{companyName}</span></p>
                    <div className='flex gap-2 flex-start py-6 border-t-2 border-gray-300'>
                        <div className='p-2'>
                            <img src={iconDownload} className='w-10' alt="" />
                            <p className='text-gray-400 my-4'>Downloads</p>
                            <h1 className='font-extrabold text-4xl'>{downloads/10000}M</h1>              
                        </div>
                        
                        <div className='p-2'>
                            <img src={iconRating} className='w-10' alt="" />
                            <p className='text-gray-400 my-4'>Average Ratings</p>
                            <h1 className='font-extrabold text-4xl'>{ratingAvg}</h1>
                        </div>
                        
                        <div className='p-2'>
                            <img src={iconReview} className='w-10' alt="" />
                            <p className='text-gray-400 my-4'>Total Reviews</p>
                            <h1 className='font-extrabold text-4xl'>{reviews/1000}K</h1>
                        </div>
                        
                        
                    </div>
                    <button className={idFromLS == id ? 'btn btn-disabled' : 'btn btn-success text-white'} onClick={() => handleInstall(id)}>
                        
                        
                          {
                            idFromLS == id ? "Installed" : `Install ${size} MB`  
                          }


                        
                        
                        
                        
                        </button>
                </div>
            </div>
            <ToastContainer></ToastContainer>
            <div className="p-3 border-y border-gray-300">
                <h2 className='text-[#001931] text-2xl font-semibold'>Ratings</h2>
                <div>
                    {/* {ratings} */}
                </div>
            </div>
            <div className="description p-3">
                <h2 className='text-[#001931] text-2xl font-semibold'>Description</h2>
                <p className='text-[#627382]'>{description}</p>
            </div>
        </div>
    );
};

export default AppDetails;
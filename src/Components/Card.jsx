import React from 'react';
import { FaDownload, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const Card = ({app}) => {
     const {id, title, ratingAvg, downloads, image} = app;

    return (
        <Link to={`/apps/${id}`}>
            <div className='transform transition duration-300 hover:-translate-y-2 hover:shadow-2xl'>
                <div className='text-center bg-white rounded-lg shadow-lg'>
                <figure className='p-4 w-2/3 mx-auto'>
                    <img className='h-[166px]'
                    src={image}
                    alt="Shoes" />
                </figure>
                <h3 className='text-[20px] font-medium text-[#001931] mt-3'>{title}</h3>
                <div className='p-5 flex flex-col md:flex-row justify-between gap-2'>
                    <button className='btn btn-soft text-green-500'><FaDownload></FaDownload> {downloads/10000} M</button>
                    <button className='btn btn-soft bg-orange-100 text-orange-400'><FaStar></FaStar>{ratingAvg}</button>
                </div>
            </div>
            </div>
        </Link>
    );
};

export default Card;


// {
//     "image": "/apps/taskflow.png",
//     "title": "TaskFlow Pro",
//     "companyName": "CodeWave Studios",
//     "id": 1,
//     "description": "TaskFlow Pro helps individuals and teams stay organized with advanced task tracking, reminders, and collaboration tools. It integrates seamlessly with calendars and communication apps, allowing users to manage projects efficiently and never miss deadlines, whether working remotely or in an office setting.",
//     "size": 45,
//     "reviews": 1320,
//     "ratingAvg": 4.6,
//     "downloads": 105000,
//     "ratings": [
//         {
//             "name": "1 star",
//             "count": 50
//         },
//         {
//             "name": "2 star",
//             "count": 70
//         },
//         {
//             "name": "3 star",
//             "count": 200
//         },
//         {
//             "name": "4 star",
//             "count": 400
//         },
//         {
//             "name": "5 star",
//             "count": 600
//         }
//     ]
// }
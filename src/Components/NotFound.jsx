import React from 'react';

const NotFound = ({setData, initialData}) => {
    // const navigate = useNavigate();

    const handleNevigate = () => {
        setData(initialData)
    }
    return (
        <div className='w-[1440px] '>
            <h1 className='text-5xl font-bold mb-8'>No Apps Found</h1>
            
            <button onClick={handleNevigate} className='btn btn-primary'>Show All Apps</button>
        </div>
    );
};

export default NotFound;
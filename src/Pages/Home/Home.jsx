import React, { Suspense } from 'react';
import Banner from '../../Components/Banner';
import Summary from '../../Components/Summary';
import TrandingApps from '../../Components/TrandingApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const allApps = useLoaderData()
    const trendingApps = allApps.slice(0,8)
    

    return (
        <div>
            <Banner></Banner>
            <Summary></Summary>
            <Suspense fallback={<p>Loading...</p>}>
                <TrandingApps trendingApps={trendingApps}></TrandingApps>
            </Suspense>
        </div>
    );
};

export default Home;
import React, { Suspense, useEffect, useState } from 'react';
import Banner from '../../Components/Banner';
import Summary from '../../Components/Summary';
import TrandingApps from '../../Components/TrandingApps';
import Loading from '../../Components/Loading';
// import { useLoaderData } from 'react-router';

const Home = () => {
    // const allApps = useLoaderData()

    const [apps, setApps] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/appsData.json")
        .then((res) => res.json())
        .then((data) => {
            setApps(data);
            setLoading(false);
        })
        .catch((error) => {
            console.error("Error loading data:", error);
            setLoading(false);
        });
    }, []);

  const trendingApps = apps.slice(0,8)
  
  if (loading) return <Loading></Loading>;

    return (
        <div>
            <Banner></Banner>
            <Summary></Summary>
            <Suspense fallback={<Loading></Loading>}>
                <TrandingApps trendingApps={trendingApps}></TrandingApps>
            </Suspense>
        </div>
    );
};

export default Home;
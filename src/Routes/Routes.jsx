import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home/Home";
import Installation from "../Pages/Installation/Installation";
import Apps from "../Pages/Apps/Apps";
import Error from "../Pages/Error/Error";
import AppDetails from "../Pages/AppDetails/AppDetails";


export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <Error></Error>,
        children: [
            {
                index: true, 
                loader: () => fetch('appsData.json'),
                Component: Home 
            },
            {
                path: '/apps', 
                loader: () => fetch('appsData.json'),
                Component: Apps
            },
            {path: '/installation', Component: Installation},
            {path: '/appDetails/:id', Component: AppDetails}
        ]
    }
])
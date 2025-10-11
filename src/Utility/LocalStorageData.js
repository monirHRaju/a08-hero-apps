import React from 'react';

const getFromLS = () => {
    const installedAppStr = localStorage.getItem('installedApp');

    if(installedAppStr){
        const installedAppData = JSON.parse(installedAppStr)
        return installedAppData
    } else {
        return [];
    }
}


const addToLS = (id) => {
    const installedAppData = getFromLS();

    if(installedAppData.includes(id)){
        return 'failed'
    } else {
        installedAppData.push(id)
        const data = JSON.stringify(installedAppData);

        localStorage.setItem('installedApp', data)

       return 'success'
    }
}

const removeFromLS = (id) => {
    const installedAppData = getFromLS();

    if(installedAppData.includes(id)){
        installedAppData.pop(id)
        const data = JSON.stringify(installedAppData);

        localStorage.setItem('installedApp', data)

       return 'uninstalled'
    } 
}



export {getFromLS, addToLS, removeFromLS}
import React from 'react';
import { Outlet } from 'react-router';
import Home from '../Components/Home';
import Header from '../Components/Header';

const Main_Layout = () => {
    return (
        <div>
            <Header></Header>
            <div className='max-w-7xl mx-auto'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Main_Layout;
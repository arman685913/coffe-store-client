import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div className='flex gap-6 justify-center items-center p-8 bg-gray-700'>
            <NavLink className="btn" to="/">Home</NavLink>
            <NavLink className="btn" to="/addCoffee">Add-Coffee</NavLink>
            <NavLink className="btn" to="/login">Login</NavLink>
            <NavLink className="btn" to="/users">Users</NavLink>
        </div>
    );
};

export default Header;
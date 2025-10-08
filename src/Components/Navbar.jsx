import React from 'react';
import logo from '../assets/logo.png'
import githubLogo from '../assets/github-log.png'
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
            <div className="navbar-start lg:ml-4">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li><NavLink to={'/'}>Home</NavLink></li>
                    <li><NavLink to={'/apps'}>Apps</NavLink></li>
                    <li><NavLink to={'/installation'}>Installation</NavLink></li>
                </ul>
                </div>
                <NavLink to={'/'} className='flex gap-2 items-center'>
                    <img src={logo} className='w-[50px]' alt="" />
                    <span className="text-xl font-semibold text-[#632EE3]">HERO.IO</span>
                </NavLink>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                <li><NavLink to={'/'}>Home</NavLink></li>
                <li><NavLink to={'/apps'}>Apps</NavLink></li>
                <li><NavLink to={'/installation'}>Installation</NavLink></li>
                </ul>
            </div>
            <div className="navbar-end lg:mr-4">
                <a href='https://github.com/monirHRaju' target='_blank' className="btn bg-linear-to-b from-[#632EE3] to-[#9F62F2] text-white px-5 py-6"> <img src={githubLogo} width='30px' className='invert' alt="" />Contribute</a>
            </div>
            </div>
        </div>
    );
};

export default Navbar;
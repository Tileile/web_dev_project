import React from 'react';
import logo from '../../assets/mpIsxXda.jpg';
import { Link } from 'react-router-dom';

interface HeaderProps {
    loggedIn: boolean;
}

const Header: React.FC<HeaderProps> = ({loggedIn}) => {
    return (
        <nav className="sticky z-50 top-0 flex items-center justify-between p-4 bg-dark-green text-white w-full ">
            <a href="/"><img className="w-[50px] h-[50px] rounded-full"src={logo} alt="company-logo" /></a>
            <div className="flex items-center ml-auto space-x-4">
                {loggedIn ? (
                    // Render when loggedIn is true
                    <div className='flex flex-col md:flex-row m-2'>
                    // Render when loggedIn is true
                    <a href="/profile" className="flex items-center bg-light-green rounded-md px-3 py-1 m-2 text-2xl font-bold">Profile</a>
                    <Link
                    to="/make-listing"
                    className="flex font-bold text-2xl items-center bg-orange-600 rounded-md px-3 py-1 m-2 text-2xl font-bold"
                    >Make a Listing</Link>
                    </div>) : (
                    // Render when loggedIn is false
                    <>
                        <a href="/login" className="flex items-center bg-light-green rounded-md px-3 py-1 text-2xl font-bold">Login</a>
                        
                        <Link
                        to="/sign-up"
                        className='className="flex font-bold text-2xl items-center bg-orange-600 rounded-md px-3 py-1 text-2xl font-bold"'
                        >Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Header;

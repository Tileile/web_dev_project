import React from 'react';
import logo from '../assets/react.svg';

interface NavbarProps {
    loggedIn: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ loggedIn }) => {
    return (
        <nav className="sticky z-50 top-0 flex items-center justify-between p-4 bg-dark-green text-white w-full ">
            <a href="/"><img src={logo} alt="company-logo" /></a>
            <div className="flex items-center ml-auto space-x-4">
                {loggedIn ? (
                    // Render when loggedIn is true
                    <a href="/profile" className="flex items-center bg-light-green rounded-md px-3 py-1 text-2xl font-bold">Profile</a>
                ) : (
                    // Render when loggedIn is false
                    <>
                        <a href="/login" className="flex items-center bg-light-green rounded-md px-3 py-1 text-2xl font-bold">Login</a>
                        <a href="/sign-up" className="flex items-center bg-orange-600 rounded-md px-3 py-1 text-2xl font-bold">Sign up</a>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;

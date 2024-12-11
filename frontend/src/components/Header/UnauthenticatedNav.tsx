import { useState } from "react";
import { Link } from "react-router-dom";

const UnauthenticatedNav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);
    return (
        <>
            {/* Mobile menu button */}
            <div className="md:hidden">
            <button onClick={toggleMenu} className="text-2xl" aria-label="Toggle menu">
                <i className="fa-solid fa-bars" aria-hidden="true"></i>
            </button>
            {isOpen && (
                <div className={`absolute z-[-1] bg-avg-green dark:bg-dark-green rounded-b space-y-4 py-4 px-4 transition-all ease-in duration-300 top-full
                ${isOpen ? 'translate-y-0' : 'translate-y-[-100%]'} right-0`}>
                {/* Login link */}
                <Link to="/login" className="block px-4 py-2 text-sm dark:text-white text-black hover:bg-gray-100" aria-label="Login">
                    Login
                </Link>
                {/* Sign Up link */}
                <Link
                    to="/sign-up"
                    className="block px-4 py-2 text-sm dark:text-white text-black hover:bg-gray-100" aria-label="Sign Up"
                >
                    Sign Up
                </Link>
                </div>
            )}
            </div>
            {/* Desktop menu */}
            <div className="hidden md:flex">
            {/* Login link */}
            <Link to="/login" className="flex max-h-[60px] items-center rounded-md px-3 py-1 mr-5 text-xs md:text-2xl font-bold bg-light-green dark:bg-avg-green" aria-label="Login">
                Login
            </Link>
            {/* Sign Up link */}
            <Link
                to="/sign-up"
                className="flex max-h-[60px] items-center rounded-md px-3 py-1 text-xs md:text-2xl font-bold bg-orange-600" aria-label="Sign Up"
            >
                Sign Up
            </Link>
            </div>
        </>
    );

};

export default UnauthenticatedNav;


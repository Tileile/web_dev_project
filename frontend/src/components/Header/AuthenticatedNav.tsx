import { Link } from "react-router-dom";
import { useLogout } from "../../hooks/useLogout";
import { useState } from "react";

const AuthenticatedNav = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { logout } = useLogout()
    const menuToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <div className="flex flex-row shrink-0 m-2">

            <div className="flex items-center rounded-full relative">
                <Link to = "/messages" className="hidden md:flex max-h-[40px] rounded-md px-3 py-1 m-2 text-2xl font-bold bg-orange-600 ">Messages</Link>
                <img
                    onClick={menuToggle}
                    className="h-[40px] w-[40px]"
                    src="https://avatar.iran.liara.run/public/37"
                    alt=""
                />
                <ul
                    className={`absolute bg-dark-green rounded-b space-y-4 py-4 px-4 opacity-0 transition-all ease-in duration-500
                    ${isMenuOpen ? 'top-full opacity-100' : 'top-[-400px] opacity-0'} right-0`}
                >
                    <li>
                        <Link to="/profile">
                            Profile
                        </Link>
                    </li>
                    <li>
                        <button onClick={logout}>Logout</button>
                    </li>
                </ul>
            </div>
            <Link
                to="/make-listing"
                className="hidden md:flex max-h-[40px] rounded-md px-3 py-1 m-2 text-2xl font-bold bg-orange-600 ">
                Make a Listing
            </Link>
            <Link
                to="/make-listing"
                className="flex max-h-[40px] rounded-md px-3 m-2 text-3xl font-black bg-orange-600 md:hidden">
                +
            </Link>
        </div>
    );
}

export default AuthenticatedNav;

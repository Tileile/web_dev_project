import { Link } from "react-router-dom";
import { useLogout } from "../../hooks/useLogout";
import { useReducer } from "react";
import { useNotification } from "../../hooks/useNotification";

import user_img from '../../assets/user-image.svg';
import ThemeToggler from "./ThemeToggler";

const AuthenticatedNav = () => {
    const [isMenuOpen, menuToggle] = useReducer((s) => !s, false); // Toggle menu open/close state
    const { logout } = useLogout(); // Logout hook
    const { unreadCount } = useNotification(); // Notification hook

    return (
        <>
            <div className="relative">
                <img
                    onClick={menuToggle} // Toggle menu on click
                    className="h-[40px] w-[40px] cursor-pointer"
                    src={user_img}
                    alt="User menu"
                    aria-label="User menu"
                />
                {unreadCount > 0 && ( // Show unread count if greater than 0
                    <span className="absolute bottom-0 right-0 inline-flex items-center justify-center min-w-[16px] min-h-[16px] px-[2px] py-[2px] text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                        {unreadCount > 999 ? `${(unreadCount / 1000).toFixed(1)}k` : unreadCount}
                    </span>
                )}
                <ul
                    className={`absolute z-[-1] bg-avg-green dark:bg-dark-green rounded-b space-y-4 py-4 px-4 transition-all ease-in duration-300 top-full
                    ${isMenuOpen ? 'translate-y-0' : 'translate-y-[-100%]'} right-0`} // Menu visibility based on isMenuOpen
                    onClick={menuToggle} // Close menu on click
                    aria-label="User menu options"
                >
                    <li>
                        <Link to="/profile" aria-label="Profile">
                            Profile
                        </Link>
                    </li>
                    <li>
                        <Link to="/profile/messages" className="flex flex-row" aria-label="Messages">
                            Messages
                            {unreadCount > 0 && ( // Show unread count in messages link if greater than 0
                                <span className="ml-4 inline-flex items-center justify-center min-w-[16px] min-h-[16px] px-[5px] py-[1px] text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                                    {unreadCount > 999 ? `${(unreadCount / 1000).toFixed(1)}k` : unreadCount}
                                </span>
                            )}
                        </Link>
                    </li>
                    <li className="sm:hidden">
                        <Link to="/make-listing" aria-label="New Listing">
                            New Listing
                        </Link>
                    </li>
                    <li>
                        <button onClick={logout} aria-label="Logout">Logout</button> // Logout button
                    </li>
                </ul>
            </div>
            <Link
                to="/make-listing"
                className="hidden md:flex max-h-[40px] rounded-md px-3 py-1 m-2 text-2xl font-bold bg-orange-600 "
                aria-label="Make a Listing"
            >
                Make a Listing
            </Link>
            <Link
                to="/make-listing"
                className="hidden sm:flex max-h-[40px] rounded-md px-3 m-2 text-3xl font-black bg-orange-600 md:hidden"
                aria-label="Make a Listing"
            >
                +
            </Link>
        </>
    );
}

export default AuthenticatedNav;

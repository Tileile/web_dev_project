import React, { useContext } from 'react';
import Logo from './Logo';
import AuthenticatedNav from './AuthenticatedNav';
import UnauthenticatedNav from './UnauthenticatedNav';

import { UserContext } from '../../app/App'

interface HeaderProps {
    loggedIn: boolean;
}

const Header: React.FC<HeaderProps> = ({ loggedIn: _ }) => {
    const { loggedIn } = useContext(UserContext);

    return (
        <nav className="sticky z-50 top-0 flex items-center justify-between p-4 bg-dark-green text-white w-full max-h-[60px]">
            <Logo />
            <div className="flex items-center ml-auto space-x-4">
                {loggedIn ? <AuthenticatedNav /> : <UnauthenticatedNav />}
            </div>
        </nav>
    );
};
export default Header;

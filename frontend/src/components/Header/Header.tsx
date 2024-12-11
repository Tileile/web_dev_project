import Logo from './Logo';
import AuthenticatedNav from './AuthenticatedNav';
import UnauthenticatedNav from './UnauthenticatedNav';
import { useAuthContext } from '../../hooks/useAuthContext';




const Header = () => {
    const { data: { loggedIn } } = useAuthContext();

    return (
        <nav className="sticky z-50 top-0">
            <div className="relative flex items-center justify-between p-4 bg-dark-green text-white w-full max-h-[60px]">
                <Logo aria-label="Home"/>
                <div className="flex items-center ml-auto space-x-4">
                    {/* If user is logged in, show AuthenticatedNav, else show UnauthenticatedNav */}   
                    {loggedIn ? <AuthenticatedNav /> : <UnauthenticatedNav />}
                </div>
            </div>
        </nav>
    );
};
export default Header;

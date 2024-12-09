import Logo from './Logo';
import AuthenticatedNav from './AuthenticatedNav';
import UnauthenticatedNav from './UnauthenticatedNav';
import { useAuthContext } from '../../hooks/useAuthContext';
import ThemeToggler from './ThemeToggler';



const Header = () => {
    const { data: { loggedIn } } = useAuthContext();

    return (
        <nav className="sticky z-50 top-0">
            <div className='relative flex items-center justify-between p-4 bg-avg-green dark:bg-dark-green text-white w-full max-h-[60px]'>
                <Logo />
                
                <ThemeToggler />
                <div className="flex items-center ml-auto space-x-4">
                    {loggedIn ? <AuthenticatedNav /> : <UnauthenticatedNav />}
                </div>
            </div>
        </nav>
    );
};
export default Header;

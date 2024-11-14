import logo from '../assets/react.svg'

interface NavbarProps {
    openMakeAListing: () => void;
}

const Navbar = ({ openMakeAListing }: NavbarProps) => {
    return(
        <nav className="flex items-center justify-between p-4 bg-dark-green text-white"> 
            <a href="/"><img src={logo} alt="company-logo" /></a>
            <div className="flex items-center ml-auto space-x-4">

            <button onClick={openMakeAListing} className="flex items-center bg-orange-600 rounded-md px-3 py-1 text-2xl font-bold">
                Make a listing
            </button>

            <a href="/login" className="flex items-center bg-light-green rounded-md px-3 py-1 text-2xl font-bold">Login</a>
            
            <a href="/sign-up" className="flex items-center bg-orange-600 rounded-md px-3 py-1 text-2xl font-bold">Sign up</a>

            </div>
        </nav>
    );
};

export default Navbar;

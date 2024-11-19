import { Link } from "react-router-dom";

const AuthenticatedNav = () => {
    
    return (
        <div className="flex flex-row shrink-0 m-2">


            <a href="/profile" className="flex items-center max-h-[40px] rounded-md px-3 py-1 m-2 text-2xl font-bold bg-light-green">
                Profile
            </a>
            <Link
                to="/make-listing"
                className="flex max-h-[40px] items-center rounded-md px-3 py-1 m-2 text-2xl font-bold bg-orange-600">
                Make a Listing
            </Link>
        </div>
    );
}

export default AuthenticatedNav;

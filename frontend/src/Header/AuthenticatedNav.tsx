import { Link } from "react-router-dom";

const AuthenticatedNav = () => {
    
    return (
        <div className="flex flex-row shrink-0 m-2">


            <a href="/profile" className="flex items-center rounded-full">
                <img className="h-[40px] w-[40px]"src="https://avatar.iran.liara.run/public/37" alt="" />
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

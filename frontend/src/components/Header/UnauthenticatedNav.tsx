import { Link } from "react-router-dom";

const UnauthenticatedNav = () => (
    <>
        <a href="/login" className="flex max-h-[60px] items-center rounded-md px-3 py-1 text-2xl font-bold bg-light-green dark:bg-avg-green">
            Login
        </a>
        <Link
            to="/sign-up"
            className="flex max-h-[60px] items-center rounded-md px-3 py-1 text-2xl font-bold bg-orange-600"
        >
            Sign Up
        </Link>
    </>
);

export default UnauthenticatedNav;

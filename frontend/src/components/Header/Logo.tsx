import { Link } from "react-router-dom";

const Logo = ({ logo }:any) => (
    <Link to="/">
        <img className="h-10" src={logo} alt="SwapSpace" />
    </Link>
);

export default Logo;

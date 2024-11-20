import { Link } from "react-router-dom";
import logo from '../../assets/fulllogo.svg';

const Logo = () => (
    <Link to="/">
        <img className="h-10" src={logo} alt="SwapSpace" />
    </Link>
);

export default Logo;

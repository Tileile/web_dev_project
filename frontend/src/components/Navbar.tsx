import logo from '../assets/react.svg'


function Navbar(){

    return(
        <>
            <nav className="bg-black">
                <img src={logo}></img>
            </nav>
        </>
    );
}

export default Navbar;
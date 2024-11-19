import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "../../Header/Header";



function Base({ loggedIn, openSignUp }: any) {
    return (
      <>
        <Header loggedIn={loggedIn} />
        <Outlet />
        <Footer openSignUp={openSignUp} />
      </>
    );
  }

export default Base;
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "../Header/Header";



function Base({ openSignUp }: any) {
  return (
    <>
      <Header />
      <Outlet />
      <Footer openSignUp={openSignUp} />
    </>
  );
}

export default Base;
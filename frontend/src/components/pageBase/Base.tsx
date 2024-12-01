import { Outlet } from "react-router-dom";

import Footer from "./Footer";
import Header from "../Header/Header";


function Base() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

export default Base;
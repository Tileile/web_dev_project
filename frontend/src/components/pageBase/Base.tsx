import { Outlet } from "react-router-dom";

import Footer from "./Footer";
import Header from "../Header/Header";


function Base() {
  return (
    <div className="bg-hint-of-green dark:bg-light-green">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default Base;
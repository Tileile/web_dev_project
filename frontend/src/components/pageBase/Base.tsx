import { Outlet } from "react-router-dom";

import Footer from "./Footer";
import Header from "../Header/Header";


function Base() {
  return (
    <div className="min-h-screen flex flex-col bg-hint-of-green dark:bg-light-green">
      <Header />
      <Outlet />

      {/* this div expands to push the footer down if the page content is not long enough to do that on its own */}
      <div className="flex-1"></div>
      <Footer />
    </div>
  );
}

export default Base;
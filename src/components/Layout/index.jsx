import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

function Layout({ title, children }) {
  useEffect(() => {
    document.title = `MovieApp | ${title ? title : "Loading"}`;
  });
  return (
    <div>
      <Navbar />
      {children || <Outlet />}
    </div>
  );
}

export default Layout;

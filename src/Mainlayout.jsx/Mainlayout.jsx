import React from "react";
import { Outlet } from "react-router-dom";
import Profile from "../component/Profile";
import Headers from "../component/Header";

function Mainlayout() {
  return (
    <div>
      {/* Navbar */}
      <Headers />

      {/* Sidebar / Profile */}
      <Profile />

      {/* Page Content */}
      <Outlet />
    </div>
  );
}

export default Mainlayout;

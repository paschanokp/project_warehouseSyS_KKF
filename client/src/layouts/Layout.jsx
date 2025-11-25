import React from "react";
import { Outlet } from "react-router-dom";
import MainNav from "../components/MainNav";

const layout = () => {
  return (
    <div>
      <MainNav />

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default layout;

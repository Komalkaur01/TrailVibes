import React from "react";
import { Header } from "../../components/Header";
import { Outlet } from "react-router-dom";

const DefaultLayout = () => {
  return (
    <>
      <Header />

      <div className="outlet-style">
        <Outlet />
      </div>
    </>
  );
};

export default DefaultLayout;

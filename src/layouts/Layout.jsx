import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Layout.css";

const Layout = () => {
  return (
    <main className="layout">
      <Sidebar />

      <section className="content">
        <Outlet />
      </section>
    </main>
  );
};

export default Layout;
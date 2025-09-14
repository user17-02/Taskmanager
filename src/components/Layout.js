import React, { useState } from "react";   
import { Outlet } from "react-router-dom"; 
import Sidebar from "./Sidebar";        
import Header from "./Header";      

export default function Layout() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  return (
    <div className="tm-app">
      <Sidebar />
      <main className="tm-main">
        <Header
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />
        <Outlet context={{ search, filter }} />
      </main>
    </div>
  );
}

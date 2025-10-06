import React from "react";
import { Outlet, Link } from "@tanstack/react-router";

const App: React.FC = () => {
  return (
    <div style={{ maxWidth: 900, margin: "24px auto", fontFamily: "sans-serif" }}>
      <header style={{ marginBottom: 24 }}>
        <nav>
        <Link to="/">Rick & Morty Characters</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
};

export default App;
git add .
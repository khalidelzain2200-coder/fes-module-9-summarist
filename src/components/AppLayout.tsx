import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { SearchBar } from "./SearchBar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="wrapper">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <SearchBar onOpenSidebar={() => setSidebarOpen(true)} />
      <main className="main__content">{children}</main>
    </div>
  );
};

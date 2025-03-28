import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import { Menu, User, PieChart, Package, ShoppingCart, Utensils, Truck, BarChart, Settings } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

type DashboardLayoutProps = {
  children: React.ReactNode;
  title?: string;
};

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  title = "Dashboard"
}) => {
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`sidebar bg-sidebar text-sidebar-foreground w-60 h-full fixed left-0 top-0 transition-all duration-300 z-10 overflow-y-auto overflow-x-hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="sidebar-header p-4 text-center border-b border-white/10 whitespace-nowrap">
          <h1 className="text-sidebar-foreground text-xl font-semibold m-0 overflow-hidden">
            Chef's Dashboard
          </h1>
        </div>
        
        <nav className="sidebar-nav flex-grow pt-5">
          <ul>
            <li>
              <a
                href="/"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md active"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <PieChart size={18} />
                </span>
                <span>Dashboard</span>
              </a>
            </li>
            <li>
              <a
                href="/inventory"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <Package size={18} />
                </span>
                <span>Inventory</span>
              </a>
            </li>
            <li>
              <a
                href="/orders"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <ShoppingCart size={18} />
                </span>
                <span>Orders</span>
              </a>
            </li>
            <li>
              <a
                href="/menu"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <Utensils size={18} />
                </span>
                <span>Menu Items</span>
              </a>
            </li>
            <li>
              <a
                href="/suppliers"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <Truck size={18} />
                </span>
                <span>Suppliers</span>
              </a>
            </li>
            <li>
              <a
                href="/reports"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <BarChart size={18} />
                </span>
                <span>Reports</span>
              </a>
            </li>
            <li>
              <a
                href="/settings"
                className="flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md"
              >
                <span className="w-5 mr-4 text-center text-lg">
                  <Settings size={18} />
                </span>
                <span>Settings</span>
              </a>
            </li>
          </ul>
        </nav>
        
        <div className="sidebar-footer p-4 border-t border-white/10 mt-auto">
          <div className="text-sm text-sidebar-foreground/70">
            <p>Restaurant Dashboard v1.0</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div
        className={`main-content flex-grow flex flex-col h-full transition-all duration-300 ${
          sidebarOpen ? "ml-60" : "ml-0"
        }`}
      >
        {/* Header */}
        <header className="bg-card border-b border-border h-15 flex items-center justify-between px-6 py-3 flex-shrink-0">
          <div className="header-title text-xl font-semibold text-heading flex items-center">
            <button
              onClick={toggleSidebar}
              className="mr-4 text-gray-500 hover:text-primary transition-colors"
            >
              <Menu size={20} />
            </button>
            <span>{title}</span>
          </div>
          <div className="user-profile flex items-center">
            <span className="mr-3 font-medium hidden sm:inline">Chef Maria</span>
            <div className="avatar w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center font-bold cursor-pointer">
              <User size={18} />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="content-area flex-grow p-6 overflow-y-auto bg-background">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;

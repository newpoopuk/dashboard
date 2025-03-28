import React from "react";
import { Link, useLocation } from "wouter";
import {
  PieChart,
  Package,
  ShoppingCart,
  Utensils,
  Truck,
  BarChart,
  Settings
} from "lucide-react";

type SidebarLinkProps = {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  isActive: boolean;
};

const SidebarLink: React.FC<SidebarLinkProps> = ({ 
  href, 
  icon, 
  children, 
  isActive 
}) => {
  return (
    <li>
      <Link href={href}>
        <a 
          className={`flex items-center px-5 py-3 text-sidebar-foreground hover:bg-sidebar-primary transition-colors duration-200 rounded-r-md ${
            isActive ? "bg-sidebar-primary font-semibold" : ""
          }`}
        >
          <span className="w-5 mr-4 text-center text-lg">{icon}</span>
          <span>{children}</span>
        </a>
      </Link>
    </li>
  );
};

const Sidebar: React.FC = () => {
  const [location] = useLocation();

  return (
    <div className="bg-sidebar fixed left-0 top-0 w-60 h-full flex flex-col z-10 overflow-y-auto overflow-x-hidden transform transition-transform duration-300 md:translate-x-0 -translate-x-full">
      <div className="sidebar-header p-4 text-center border-b border-white/10 whitespace-nowrap">
        <h1 className="text-sidebar-foreground text-xl font-semibold m-0 overflow-hidden">
          Chef's Dashboard
        </h1>
      </div>
      
      <nav className="sidebar-nav flex-grow pt-5">
        <ul>
          <SidebarLink href="/" icon={<PieChart size={18} />} isActive={location === "/"}>
            Dashboard
          </SidebarLink>
          
          <SidebarLink href="/inventory" icon={<Package size={18} />} isActive={location === "/inventory"}>
            Inventory
          </SidebarLink>
          
          <SidebarLink href="/orders" icon={<ShoppingCart size={18} />} isActive={location === "/orders"}>
            Orders
          </SidebarLink>
          
          <SidebarLink href="/menu" icon={<Utensils size={18} />} isActive={location === "/menu"}>
            Menu Items
          </SidebarLink>
          
          <SidebarLink href="/suppliers" icon={<Truck size={18} />} isActive={location === "/suppliers"}>
            Suppliers
          </SidebarLink>
          
          <SidebarLink href="/reports" icon={<BarChart size={18} />} isActive={location === "/reports"}>
            Reports
          </SidebarLink>
          
          <SidebarLink href="/settings" icon={<Settings size={18} />} isActive={location === "/settings"}>
            Settings
          </SidebarLink>
        </ul>
      </nav>
      
      <div className="sidebar-footer p-4 border-t border-white/10 mt-auto">
        <div className="text-sm text-sidebar-foreground/70">
          <p>Restaurant Dashboard v1.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

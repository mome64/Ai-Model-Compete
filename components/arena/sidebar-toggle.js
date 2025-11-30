"use client";

import { useSidebar } from "@/contexts/sidebar-context.jsx";
import { ChevronLeft, Menu } from "lucide-react"; // Added imports

export default function SidebarToggle() {
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  return (
    <button
      onClick={() => setSidebarOpen(!sidebarOpen)}
      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 mr-4"
    >
      {sidebarOpen ? (
        <ChevronLeft className="h-5 w-5" />
      ) : (
        <Menu className="h-5 w-5" />
      )}
    </button>
  );
}

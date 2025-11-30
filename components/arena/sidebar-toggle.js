'use client';

import { useSidebar } from "@/contexts/sidebar-context";

export default function SidebarToggle() {
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  return (
    <button
      onClick={() => setSidebarOpen(!sidebarOpen)}
      className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 mr-4"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
  );
}
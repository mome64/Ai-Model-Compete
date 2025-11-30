"use client";

import Navigation from "@/components/arena/navigation";
import SidebarToggleButton from "@/components/arena/sidebar-toggle-button";
import ThemeToggle from "@/components/arena/theme-toggle";
import { useSidebar } from "@/contexts/sidebar-context.jsx";

export default function ArenaLayout({ children }) {
  const { sidebarOpen } = useSidebar();
  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } transition-all duration-300 ease-in-out`}
      >
        <Navigation />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-background/50 border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <SidebarToggleButton />
              <h1 className="text-xl font-semibold">AI Model Arena</h1>
            </div>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <button className="p-2 rounded-lg bg-muted hover:bg-accent">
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
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
              </button>
              <div className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600"></div>
                <span className="text-sm font-medium">User</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}

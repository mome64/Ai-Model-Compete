"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Trophy,
  BarChart3,
  Settings,
  Home,
  Users,
  Calendar,
  Library,
} from "lucide-react";
import { useSidebar } from "@/contexts/sidebar-context.jsx";
import SidebarToggleButton from "@/components/arena/sidebar-toggle-button";

const Navigation = () => {
  const pathname = usePathname();
  const { sidebarOpen } = useSidebar();

  const navItems = [
    { name: "Dashboard", href: "/arena", icon: Home },
    { name: "Competition", href: "/arena/competition", icon: Zap },
    { name: "Battle", href: "/arena/battle", icon: Trophy },
    { name: "Leaderboard", href: "/arena/leaderboard", icon: BarChart3 },
    { name: "Analytics", href: "/arena/analytics", icon: Calendar },
    { name: "Tournaments", href: "/arena/tournaments", icon: Users },
    { name: "Models", href: "/arena/models", icon: Library },
    { name: "Settings", href: "/arena/settings", icon: Settings },
  ];

  return (
    <nav
      className={`flex flex-col h-full bg-background/50 border-r border-border ${
        sidebarOpen ? "w-64" : "w-20"
      }`}
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2
          className={`text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent ${
            !sidebarOpen && "hidden"
          }`}
        >
          AI Arena
        </h2>
        <SidebarToggleButton />
      </div>

      <div className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={`w-full justify-start ${
                      isActive
                        ? "bg-primary/20 text-primary hover:bg-primary/30"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {sidebarOpen && (
                      <>
                        <span className="ml-3">{item.name}</span>
                      </>
                    )}
                  </Button>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 border-t border-border">
        {sidebarOpen && (
          <div className="text-xs text-muted-foreground">
            AI Model Evaluation Arena v1.0
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

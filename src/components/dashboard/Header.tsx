import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Settings } from "lucide-react";

interface HeaderProps {
  onLogout?: () => void;
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

export function Header({ onLogout, currentPage = "dashboard", onNavigate }: HeaderProps) {
  const navigationTabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "sensors", label: "Sensors" },
    { id: "alerts", label: "Alerts" },
    { id: "reports", label: "Reports" },
    { id: "settings", label: "Settings" }
  ];

  const handleNavigate = (tabId: string) => {
    if (onNavigate) {
      onNavigate(tabId);
    }
  };

  return (
    <header className="bg-card border-b border-border/40 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                <span className="text-lg font-bold text-white">RS</span>
              </div>
              <div>
                <h1 className="text-xl font-bold">RockSentinel AI</h1>
                <p className="text-xs text-muted-foreground">Mining Safety Intelligence</p>
              </div>
            </div>
            
            {/* System Status */}
            <div className="hidden md:flex items-center gap-2">
              <Badge variant="outline" className="text-green-600 border-green-600">
                System Online
              </Badge>
              <Badge variant="secondary">
                24 Sensors Active
              </Badge>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {navigationTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={currentPage === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigate(tab.id)}
                className="px-4"
              >
                {tab.label}
              </Button>
            ))}
          </nav>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium">Mine Administrator</p>
              <p className="text-xs text-muted-foreground">Last login: Today 09:15</p>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>MA</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden border-t border-border/40">
          <div className="flex items-center gap-1 py-2 overflow-x-auto">
            {navigationTabs.map((tab) => (
              <Button
                key={tab.id}
                variant={currentPage === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigate(tab.id)}
                className="px-3 text-xs whitespace-nowrap"
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
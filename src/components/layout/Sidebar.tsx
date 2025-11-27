import {
  LayoutDashboard,
  ShieldCheck,
  Settings,
  Users,
  FileText,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";
import {
  Sidebar as SidebarContainer,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

export function Sidebar({ className }: React.HTMLAttributes<HTMLDivElement>) {
  const { expanded } = useSidebar();

  return (
    <SidebarContainer className={className}>
      <SidebarHeader
        className={cn("justify-between", !expanded && "justify-center px-2")}
      >
        {expanded ? (
          <span className="font-semibold tracking-tight">Vendor Security</span>
        ) : (
          <span className="font-bold">VS</span>
        )}
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <div className="space-y-1">
            <NavLink to="/dashboard">
              {({ isActive }) => (
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    !expanded && "justify-center px-2"
                  )}
                  title={!expanded ? "Dashboard" : undefined}
                >
                  <LayoutDashboard
                    className={cn("h-4 w-4", expanded && "mr-2")}
                  />
                  {expanded && "Dashboard"}
                </Button>
              )}
            </NavLink>
            <NavLink to="/vendors">
              {({ isActive }) => (
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    !expanded && "justify-center px-2"
                  )}
                  title={!expanded ? "Vendors" : undefined}
                >
                  <ShieldCheck className={cn("h-4 w-4", expanded && "mr-2")} />
                  {expanded && "Vendors"}
                </Button>
              )}
            </NavLink>
            <NavLink to="/team">
              {({ isActive }) => (
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    !expanded && "justify-center px-2"
                  )}
                  title={!expanded ? "Team" : undefined}
                >
                  <Users className={cn("h-4 w-4", expanded && "mr-2")} />
                  {expanded && "Team"}
                </Button>
              )}
            </NavLink>
            <NavLink to="/reports">
              {({ isActive }) => (
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    !expanded && "justify-center px-2"
                  )}
                  title={!expanded ? "Reports" : undefined}
                >
                  <FileText className={cn("h-4 w-4", expanded && "mr-2")} />
                  {expanded && "Reports"}
                </Button>
              )}
            </NavLink>
            <NavLink to="/settings">
              {({ isActive }) => (
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start",
                    !expanded && "justify-center px-2"
                  )}
                  title={!expanded ? "Settings" : undefined}
                >
                  <Settings className={cn("h-4 w-4", expanded && "mr-2")} />
                  {expanded && "Settings"}
                </Button>
              )}
            </NavLink>
          </div>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className={cn(!expanded && "justify-center px-2")}>
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start",
            !expanded && "justify-center px-2"
          )}
        >
          <LogOut className={cn("h-4 w-4", expanded && "mr-2")} />
          {expanded && "Logout"}
        </Button>
      </SidebarFooter>
    </SidebarContainer>
  );
}

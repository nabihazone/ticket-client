"use client";

import { UserRole } from "@/types/role";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import Link from "next/link";
import { filterNavByRole } from "@/utiles/filterNav";
import { NAV_MAIN, NAV_SECONDARY } from "./nav-config";
import { NavMain } from "./NavMain";
import { NavSecondary } from "./NavSecondary";
import { NavUser } from "./NavUser";

export function AppSidebar() {
  //  replace with real auth
  const user: { role: UserRole; email: string; avatar: string; name: string } =
    {
      name: "Md Rifat Hossain",
      role: "ADMIN",
      email: "mdrifathossainsinfo@gmail.com",
      avatar: "https://i.pravatar.cc/100",
    };
  if (!user) return null;
  const navMain = filterNavByRole(NAV_MAIN, user.role);
  const navSecondary = filterNavByRole(NAV_SECONDARY, user.role);

  return (
    <Sidebar collapsible="offcanvas">
      {/* HEADER */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/dashboard" className="mb-4" />}
            >
              <span className="text-xl font-bold text-green-900">
                E-Ticket
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent>
        <NavMain items={navMain} />

        {/* push bottom */}
        <div className="mt-auto">
          <NavSecondary items={navSecondary} />
        </div>
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
    </Sidebar>
  );
}

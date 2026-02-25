"use client"

import * as React from "react"
import { Building2, LayoutDashboard, Settings2, Users } from "lucide-react"

import { NavMain } from "@/components/sidebar/nav-main"
import { OrganizationDisplay } from "@/components/sidebar/organization-display"
import { NavUser } from "@/components/sidebar/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Sarah Chen",
    email: "sarah.chen@ethara.ai",
    avatar: "/avatars/avatar.png",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        { title: "Overview", url: "/" },
      ],
    },
    {
      title: "Employees",
      url: "/employees",
      icon: Users,
      items: [
        { title: "All Employees", url: "/employees" },
      ],
    },
    {
      title: "Departments",
      url: "/employees",
      icon: Building2,
      items: [
        { title: "HR", url: "/employees" },
        { title: "Engineering", url: "/employees" },
        { title: "Operations", url: "/employees" },
      ],
      isActive: false,
    },
    {
      title: "Settings",
      url: "/",
      icon: Settings2,
      items: [
        { title: "General", url: "/" },
        { title: "Team", url: "/" },
        { title: "Billing", url: "/" },
      ],
      isActive: false,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <OrganizationDisplay />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
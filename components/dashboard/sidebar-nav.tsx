"use client"

import * as React from "react"
import {
  LayoutDashboard,
  Bot,
  Building2,
  Activity,
  Settings,
  BarChart3,
  FileText,
  Users,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const navigation = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        url: "/",
        icon: LayoutDashboard,
      },
      {
        title: "Agents",
        url: "/agents",
        icon: Bot,
      },
      {
        title: "Deployments",
        url: "/deployments",
        icon: Building2,
      },
    ],
  },
  {
    title: "Analytics",
    items: [
      {
        title: "Performance",
        url: "/performance",
        icon: BarChart3,
      },
      {
        title: "Activity",
        url: "/activity",
        icon: Activity,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Projects",
        url: "/projects",
        icon: FileText,
      },
      {
        title: "Team",
        url: "/team",
        icon: Users,
      },
      {
        title: "Settings",
        url: "/settings",
        icon: Settings,
      },
    ],
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <>
      {navigation.map((group) => (
        <SidebarGroup key={group.title}>
          <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
          <SidebarMenu>
            {group.items.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.url
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={isActive}
                  >
                    <Link href={item.url}>
                      <Icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </>
  )
}


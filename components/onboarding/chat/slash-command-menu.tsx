"use client"

import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, FileText, Calendar, Users, Package, Settings, Search } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CommandCategory {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  submenu?: CommandSubItem[]
}

export interface CommandSubItem {
  id: string
  label: string
  description?: string
}

const commandCategories: CommandCategory[] = [
  {
    id: "materials",
    label: "Materials",
    icon: Package,
    submenu: [
      { id: "search", label: "Search materials", description: "Find materials by name or ID" },
      { id: "add", label: "Add material", description: "Create a new material" },
      { id: "list", label: "List all materials", description: "View all materials" },
      { id: "by-division", label: "By CSI division", description: "Filter by division" },
    ],
  },
  {
    id: "schedule",
    label: "Schedule",
    icon: Calendar,
    submenu: [
      { id: "view", label: "View schedule", description: "See project timeline" },
      { id: "activities", label: "List activities", description: "View all activities" },
      { id: "upcoming", label: "Upcoming tasks", description: "Tasks starting soon" },
      { id: "critical-path", label: "Critical path", description: "View critical path" },
    ],
  },
  {
    id: "users",
    label: "Users",
    icon: Users,
    submenu: [
      { id: "list", label: "List users", description: "View all team members" },
      { id: "invite", label: "Invite user", description: "Send invitation" },
      { id: "roles", label: "Manage roles", description: "Edit permissions" },
    ],
  },
  {
    id: "files",
    label: "Files",
    icon: FileText,
    submenu: [
      { id: "upload", label: "Upload file", description: "Add new file" },
      { id: "recent", label: "Recent files", description: "Recently accessed" },
      { id: "search", label: "Search files", description: "Find by name" },
    ],
  },
  {
    id: "search",
    label: "Search",
    icon: Search,
    submenu: [
      { id: "all", label: "Search all", description: "Search everything" },
      { id: "materials", label: "Materials only", description: "Search materials" },
      { id: "activities", label: "Activities only", description: "Search activities" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    submenu: [
      { id: "project", label: "Project settings", description: "Configure project" },
      { id: "notifications", label: "Notifications", description: "Manage alerts" },
      { id: "integrations", label: "Integrations", description: "Connect services" },
    ],
  },
]

interface SlashCommandMenuProps {
  onSelect: (category: string, subItem?: string) => void
  onClose: () => void
}

export function SlashCommandMenu({ onSelect, onClose }: SlashCommandMenuProps) {
  const [hoveredCategory, setHoveredCategory] = React.useState<string | null>(null)
  const [hoveredSubmenu, setHoveredSubmenu] = React.useState<string | null>(null)

  const handleCategoryClick = (category: CommandCategory) => {
    if (category.submenu && category.submenu.length > 0) {
      // Don't close, just show submenu on hover
      return
    }
    onSelect(category.id)
    onClose()
  }

  const handleSubItemClick = (categoryId: string, subItemId: string) => {
    onSelect(categoryId, subItemId)
    onClose()
  }

  const hoveredCategoryData = commandCategories.find((c) => c.id === hoveredCategory)

  return (
    <div className="relative">
      <Card className="w-64 shadow-lg border border-gray-200 bg-white !py-2">
        <CardContent className="p-2">
          <div className="text-xs font-semibold text-gray-500 px-2 py-1.5 mb-1">
            Commands
          </div>
          <div className="space-y-0.5">
            {commandCategories.map((category) => {
              const Icon = category.icon
              const isHovered = hoveredCategory === category.id
              const hasSubmenu = category.submenu && category.submenu.length > 0

              return (
                <div
                  key={category.id}
                  className="relative"
                  onMouseEnter={() => {
                    setHoveredCategory(category.id)
                    if (hasSubmenu) {
                      setHoveredSubmenu(category.id)
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredCategory(null)
                    setHoveredSubmenu(null)
                  }}
                >
                  <button
                    onClick={() => handleCategoryClick(category)}
                    className={cn(
                      "w-full flex items-center justify-between px-2 py-1.5 rounded text-sm transition-colors",
                      isHovered ? "bg-gray-100" : "hover:bg-gray-50"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-gray-600" />
                      <span className="text-[#1e293b]">{category.label}</span>
                    </div>
                    {hasSubmenu && (
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    )}
                  </button>

                  {/* Submenu appears on hover */}
                  {isHovered && hasSubmenu && category.submenu && (
                    <Card className="absolute left-full top-0 ml-1 w-64 shadow-lg border border-gray-200 bg-white z-50 !py-2">
                      <CardContent className="p-2">
                        <div className="text-xs font-semibold text-gray-500 px-2 py-1.5 mb-1">
                          {category.label}
                        </div>
                        <div className="space-y-0.5">
                          {category.submenu.map((subItem) => (
                            <button
                              key={subItem.id}
                              onClick={() => handleSubItemClick(category.id, subItem.id)}
                              className="w-full flex flex-col items-start px-2 py-1.5 rounded text-sm hover:bg-gray-50 transition-colors text-left"
                            >
                              <span className="text-[#1e293b] font-medium">{subItem.label}</span>
                              {subItem.description && (
                                <span className="text-xs text-gray-500 mt-0.5">
                                  {subItem.description}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


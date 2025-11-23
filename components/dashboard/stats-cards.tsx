"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  Building2,
  Activity,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

const stats = [
  {
    title: "Total Agents",
    value: "247",
    change: "+12.5%",
    trend: "up",
    icon: Bot,
    description: "Active across all sites",
  },
  {
    title: "Deployments",
    value: "89",
    change: "+8.2%",
    trend: "up",
    icon: Building2,
    description: "Active construction sites",
  },
  {
    title: "Tasks Completed",
    value: "1,429",
    change: "+23.1%",
    trend: "up",
    icon: Activity,
    description: "This month",
  },
  {
    title: "Efficiency Score",
    value: "94.2%",
    change: "+2.4%",
    trend: "up",
    icon: TrendingUp,
    description: "Overall performance",
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        const TrendIcon = stat.trend === "up" ? ArrowUpRight : ArrowDownRight
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <Badge
                  variant={stat.trend === "up" ? "default" : "secondary"}
                  className="gap-1"
                >
                  <TrendIcon className="h-3 w-3" />
                  {stat.change}
                </Badge>
                <span className="text-muted-foreground">{stat.description}</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}


"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, AlertTriangle, Info, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  {
    id: 1,
    type: "success",
    title: "Safety Inspector Bot completed site inspection",
    site: "Downtown Tower",
    time: "2 minutes ago",
    icon: CheckCircle2,
  },
  {
    id: 2,
    type: "info",
    title: "New deployment initiated",
    site: "Riverside Plaza",
    time: "15 minutes ago",
    icon: Info,
  },
  {
    id: 3,
    type: "warning",
    title: "Material Tracker detected low inventory",
    site: "Parkview Complex",
    time: "1 hour ago",
    icon: AlertTriangle,
  },
  {
    id: 4,
    type: "info",
    title: "Progress Monitor updated milestones",
    site: "Downtown Tower",
    time: "2 hours ago",
    icon: Clock,
  },
  {
    id: 5,
    type: "success",
    title: "Quality Assurance approved phase 2 completion",
    site: "Riverside Plaza",
    time: "3 hours ago",
    icon: CheckCircle2,
  },
]

const typeColors = {
  success: "text-green-600 dark:text-green-400",
  warning: "text-yellow-600 dark:text-yellow-400",
  info: "text-blue-600 dark:text-blue-400",
  error: "text-red-600 dark:text-red-400",
}

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <div key={activity.id}>
                <div className="flex items-start gap-3">
                  <Icon
                    className={cn(
                      "mt-0.5 h-5 w-5 flex-shrink-0",
                      typeColors[activity.type as keyof typeof typeColors] ||
                        typeColors.info
                    )}
                  />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {activity.title}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {activity.site}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                </div>
                {index < activities.length - 1 && (
                  <Separator className="mt-4" />
                )}
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}


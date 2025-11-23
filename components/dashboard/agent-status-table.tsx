"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const agents = [
  {
    id: "AG-001",
    name: "Safety Inspector Bot",
    site: "Downtown Tower",
    status: "active",
    tasks: 12,
    efficiency: 96,
  },
  {
    id: "AG-002",
    name: "Material Tracker",
    site: "Riverside Plaza",
    status: "active",
    tasks: 8,
    efficiency: 94,
  },
  {
    id: "AG-003",
    name: "Progress Monitor",
    site: "Downtown Tower",
    status: "active",
    tasks: 15,
    efficiency: 98,
  },
  {
    id: "AG-004",
    name: "Quality Assurance",
    site: "Parkview Complex",
    status: "maintenance",
    tasks: 0,
    efficiency: 92,
  },
  {
    id: "AG-005",
    name: "Equipment Manager",
    site: "Riverside Plaza",
    status: "active",
    tasks: 6,
    efficiency: 95,
  },
  {
    id: "AG-006",
    name: "Compliance Checker",
    site: "Downtown Tower",
    status: "active",
    tasks: 10,
    efficiency: 97,
  },
]

const statusColors = {
  active: "default",
  maintenance: "secondary",
  offline: "outline",
} as const

const getInitials = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function AgentStatusTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Agent Status</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Agent</TableHead>
              <TableHead>Site</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Active Tasks</TableHead>
              <TableHead>Efficiency</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((agent) => (
              <TableRow key={agent.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{getInitials(agent.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-sm text-muted-foreground">{agent.id}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>{agent.site}</TableCell>
                <TableCell>
                  <Badge variant={statusColors[agent.status as keyof typeof statusColors]}>
                    {agent.status}
                  </Badge>
                </TableCell>
                <TableCell>{agent.tasks}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{agent.efficiency}%</span>
                    <div className="h-2 w-16 rounded-full bg-muted">
                      <div
                        className="h-2 rounded-full bg-primary"
                        style={{ width: `${agent.efficiency}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}


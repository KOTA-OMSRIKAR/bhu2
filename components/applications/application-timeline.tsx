"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, AlertCircle, XCircle, Bookmark } from "lucide-react"
import type { Application } from "@/lib/types"

interface ApplicationTimelineProps {
  applications: (Application & {
    job: {
      title: string
      company: string
      location: string
    }
  })[]
}

const statusIcons = {
  saved: Bookmark,
  applied: Clock,
  interview: AlertCircle,
  offer: CheckCircle,
  rejected: XCircle,
}

const statusColors = {
  saved: "text-gray-500",
  applied: "text-blue-500",
  interview: "text-yellow-500",
  offer: "text-green-500",
  rejected: "text-red-500",
}

export function ApplicationTimeline({ applications }: ApplicationTimelineProps) {
  const sortedApplications = [...applications].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
  )

  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedApplications.map((application, index) => {
            const StatusIcon = statusIcons[application.status]
            return (
              <div key={application._id} className="flex items-start gap-3">
                <div className={`p-2 rounded-full bg-muted ${statusColors[application.status]}`}>
                  <StatusIcon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-medium truncate">{application.job.title}</p>
                    <Badge variant="outline" className="text-xs">
                      {application.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{application.job.company}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(application.updatedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )
          })}
          {applications.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No applications yet</p>
              <p className="text-sm">Start applying to jobs to see your timeline here</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

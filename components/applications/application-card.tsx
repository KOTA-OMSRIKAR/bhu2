"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Building, MapPin, Calendar, MoreVertical, ExternalLink, Edit3, Trash2 } from "lucide-react"
import { useState } from "react"
import type { Application } from "@/lib/types"

interface ApplicationCardProps {
  application: Application & {
    job: {
      title: string
      company: string
      location: string
      link: string
    }
  }
  onStatusChange: (applicationId: string, status: Application["status"]) => void
  onNotesUpdate: (applicationId: string, notes: string) => void
  onDelete: (applicationId: string) => void
}

const statusColors = {
  saved: "bg-gray-100 text-gray-800",
  applied: "bg-blue-100 text-blue-800",
  interview: "bg-yellow-100 text-yellow-800",
  offer: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
}

const statusLabels = {
  saved: "Saved",
  applied: "Applied",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
}

export function ApplicationCard({ application, onStatusChange, onNotesUpdate, onDelete }: ApplicationCardProps) {
  const [isEditingNotes, setIsEditingNotes] = useState(false)
  const [notes, setNotes] = useState(application.notes || "")

  const handleSaveNotes = () => {
    onNotesUpdate(application._id!, notes)
    setIsEditingNotes(false)
  }

  const handleStatusChange = (newStatus: Application["status"]) => {
    onStatusChange(application._id!, newStatus)
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-lg leading-tight mb-2">{application.job.title}</h3>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                {application.job.company}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {application.job.location}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={statusColors[application.status]}>{statusLabels[application.status]}</Badge>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                Applied {new Date(application.appliedAt).toLocaleDateString()}
              </div>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => window.open(application.job.link, "_blank")}>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Job
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsEditingNotes(true)}>
                <Edit3 className="h-4 w-4 mr-2" />
                Edit Notes
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(application._id!)} className="text-destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Status Update Buttons */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(statusLabels).map(([status, label]) => (
              <Button
                key={status}
                variant={application.status === status ? "default" : "outline"}
                size="sm"
                onClick={() => handleStatusChange(status as Application["status"])}
                className={application.status !== status ? "bg-transparent" : ""}
              >
                {label}
              </Button>
            ))}
          </div>

          {/* Notes Section */}
          <div>
            <h4 className="text-sm font-medium mb-2">Notes</h4>
            {isEditingNotes ? (
              <div className="space-y-2">
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add notes about this application..."
                  className="min-h-20"
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveNotes}>
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingNotes(false)}
                    className="bg-transparent"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                onClick={() => setIsEditingNotes(true)}
              >
                {application.notes || "Click to add notes..."}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

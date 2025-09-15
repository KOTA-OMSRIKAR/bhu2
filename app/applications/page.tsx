"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Navigation } from "@/components/layout/navigation"
import { ApplicationCard } from "@/components/applications/application-card"
import { ApplicationTimeline } from "@/components/applications/application-timeline"
import { ApplicationStats } from "@/components/applications/application-stats"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Plus, Filter } from "lucide-react"
import type { Application } from "@/lib/types"

export default function ApplicationsPage() {
  const { user } = useAuth()
  const [applications, setApplications] = useState<
    (Application & {
      job: {
        title: string
        company: string
        location: string
        link: string
      }
    })[]
  >([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<Application["status"] | "all">("all")

  useEffect(() => {
    if (user) {
      fetchApplications()
    }
  }, [user])

  const fetchApplications = async () => {
    try {
      const response = await fetch("/api/applications")
      const data = await response.json()
      if (data.success) {
        setApplications(data.data.applications)
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (applicationId: string, status: Application["status"]) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        setApplications((prev) =>
          prev.map((app) => (app._id === applicationId ? { ...app, status, updatedAt: new Date() } : app)),
        )
      }
    } catch (error) {
      console.error("Failed to update application status:", error)
    }
  }

  const handleNotesUpdate = async (applicationId: string, notes: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      })

      if (response.ok) {
        setApplications((prev) =>
          prev.map((app) => (app._id === applicationId ? { ...app, notes, updatedAt: new Date() } : app)),
        )
      }
    } catch (error) {
      console.error("Failed to update application notes:", error)
    }
  }

  const handleDelete = async (applicationId: string) => {
    try {
      const response = await fetch(`/api/applications/${applicationId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setApplications((prev) => prev.filter((app) => app._id !== applicationId))
      }
    } catch (error) {
      console.error("Failed to delete application:", error)
    }
  }

  if (!user) {
    return <div>Loading...</div>
  }

  const filteredApplications = filter === "all" ? applications : applications.filter((app) => app.status === filter)

  const statusCounts = {
    all: applications.length,
    saved: applications.filter((app) => app.status === "saved").length,
    applied: applications.filter((app) => app.status === "applied").length,
    interview: applications.filter((app) => app.status === "interview").length,
    offer: applications.filter((app) => app.status === "offer").length,
    rejected: applications.filter((app) => app.status === "rejected").length,
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div>Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-balance mb-2">Application Tracker</h1>
            <p className="text-muted-foreground">Monitor your job applications and track your progress</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Application
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="mb-8">
          <ApplicationStats applications={applications} />
        </div>

        <Tabs defaultValue="grid" className="space-y-6">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="grid">Grid View</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
            </TabsList>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <div className="flex gap-1">
                {Object.entries(statusCounts).map(([status, count]) => (
                  <Button
                    key={status}
                    variant={filter === status ? "default" : "outline"}
                    size="sm"
                    onClick={() => setFilter(status as Application["status"] | "all")}
                    className={filter !== status ? "bg-transparent" : ""}
                  >
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                    <Badge variant="secondary" className="ml-2">
                      {count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          <TabsContent value="grid">
            {filteredApplications.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredApplications.map((application) => (
                  <ApplicationCard
                    key={application._id}
                    application={application}
                    onStatusChange={handleStatusChange}
                    onNotesUpdate={handleNotesUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-muted-foreground">
                  <Plus className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg mb-2">No applications found</p>
                  <p className="text-sm">Start applying to jobs to track your progress here</p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="timeline">
            <ApplicationTimeline applications={filteredApplications} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

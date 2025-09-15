"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { FileText, Upload, LinkIcon, Eye, TrendingUp, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function DashboardPage() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push("/auth")
    }
  }, [user, router])

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div>Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-balance mb-2">Welcome back, {user.name}!</h1>
          <p className="text-muted-foreground">
            {"Let's help you land your dream job with AI-powered resume optimization."}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Upload className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Upload Resume</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Upload your existing resume to get started with AI optimization
              </CardDescription>
              <Button className="w-full" asChild>
                <Link href="/editor">Upload & Edit</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Create New Resume</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">Start from scratch with our AI-guided resume builder</CardDescription>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/editor">Start Creating</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <LinkIcon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Paste Job Link</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">
                Get personalized job recommendations and tailor your resume
              </CardDescription>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/jobs">Find Jobs</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-lg">Track Applications</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">Monitor your job applications and interview progress</CardDescription>
              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/applications">View Tracker</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Resume Score Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Resume Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">ATS Compatibility</span>
                    <Badge variant="secondary">75%</Badge>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Keyword Match</span>
                    <Badge variant="secondary">60%</Badge>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Improve Score
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Job Alerts Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Job Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-1 rounded">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Senior Developer at TechCorp</p>
                    <p className="text-xs text-muted-foreground">95% match • 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-1 rounded">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">Product Manager at StartupXYZ</p>
                    <p className="text-xs text-muted-foreground">88% match • 5 hours ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View All Alerts
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity Widget */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="bg-muted p-1 rounded">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Updated resume for Data Scientist role</p>
                    <p className="text-xs text-muted-foreground">Yesterday</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-muted p-1 rounded">
                    <Eye className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Applied to Software Engineer position</p>
                    <p className="text-xs text-muted-foreground">2 days ago</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

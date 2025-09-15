"use client"
import { useRouter } from "next/navigation"
import { FileText, Sparkles, Target, TrendingUp, ArrowRight, Upload, Link2, Users, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/components/auth/auth-provider"
import { useEffect } from "react"

export default function HomePage() {
  const router = useRouter()
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const handleStartDemo = () => {
    router.push("/demo")
  }

  const handleGetStarted = () => {
    router.push("/auth")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            AI-Powered Resume Optimization
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold text-balance mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Resumeify
          </h1>

          <p className="text-xl lg:text-2xl text-muted-foreground text-pretty mb-8 max-w-4xl mx-auto leading-relaxed">
            Transform your resume with AI. Upload your current resume, provide job details, and let our AI handle the
            rest.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={handleGetStarted} size="lg" className="text-lg px-8 py-4 h-14">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              onClick={handleStartDemo}
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4 h-14 bg-transparent"
            >
              Try Demo
            </Button>
          </div>
        </div>

        {/* Upload Preview Section */}
        <div className="max-w-6xl mx-auto mb-20">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Start Optimizing Your Resume</h2>
              <p className="text-lg text-muted-foreground">
                Upload your current resume and provide the job details. Our AI will handle the rest.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Resume */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Upload className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">Upload Resume</h3>
                </div>

                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center bg-muted/30 hover:bg-muted/50 transition-colors">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Drop your resume here</p>
                  <p className="text-sm text-muted-foreground mb-4">or click to browse files</p>
                  <p className="text-xs text-muted-foreground">Supports PDF and DOCX files</p>
                </div>
              </div>

              {/* Job Details */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-secondary mb-4">
                  <Link2 className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">Job Details</h3>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Job Posting URL</label>
                    <div className="mt-2 p-4 border rounded-lg bg-background">
                      <p className="text-muted-foreground">https://company.com/job-posting</p>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground">We'll automatically extract the job requirements</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Smart Resume Editor</h3>
            <p className="text-sm text-muted-foreground">Professional editor with live preview and AI suggestions</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-primary/10 p-3 rounded-lg w-fit mb-4">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">AI Optimization</h3>
            <p className="text-sm text-muted-foreground">ATS-friendly formatting and keyword optimization</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-secondary/10 p-3 rounded-lg w-fit mb-4">
              <Target className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">Job Matching</h3>
            <p className="text-sm text-muted-foreground">Personalized job recommendations based on your skills</p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-secondary/10 p-3 rounded-lg w-fit mb-4">
              <TrendingUp className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">Application Tracking</h3>
            <p className="text-sm text-muted-foreground">Monitor your job applications and interview progress</p>
          </Card>
        </div>

        {/* Social Proof */}
        <div className="text-center mb-20">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>10,000+ resumes optimized</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>Privacy-first approach</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              <span>85% higher response rate</span>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Card className="p-8 bg-primary/5 border-primary/20">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Resume?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Join thousands of professionals who have improved their job prospects with AI-powered resume optimization.
            </p>
            <Button onClick={handleGetStarted} size="lg" className="text-lg px-8 py-4 h-14">
              Start Your Free Account
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}

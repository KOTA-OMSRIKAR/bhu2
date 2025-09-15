"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, Target, CheckCircle, AlertCircle, MessageSquare, Briefcase, ExternalLink, Wand2 } from "lucide-react"

interface AIOptimizationPanelProps {
  content: string
  onOptimizedContent: (content: string) => void
}

export function AIOptimizationPanel({ content, onOptimizedContent }: AIOptimizationPanelProps) {
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [jobDescription, setJobDescription] = useState("")
  const [customPrompt, setCustomPrompt] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [atsScore, setAtsScore] = useState(75)
  const [optimizedContent, setOptimizedContent] = useState("")
  
  // AI Edit functionality state
  const [aiEditPrompt, setAiEditPrompt] = useState("")
  const [aiEditEmail, setAiEditEmail] = useState("")
  const [isSendingToN8N, setIsSendingToN8N] = useState(false)

  const handleOptimize = async (type: "job" | "custom") => {
    if (!content.trim()) return

    setIsOptimizing(true)
    try {
      const response = await fetch("/api/resumes/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content,
          jobDescription: type === "job" ? jobDescription : undefined,
          customPrompt: type === "custom" ? customPrompt : undefined,
          optimizationType: type,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setOptimizedContent(data.data.optimizedContent)
        setSuggestions(data.data.suggestions)
        setAtsScore(data.data.atsScore)
      }
    } catch (error) {
      console.error("Optimization failed:", error)
    } finally {
      setIsOptimizing(false)
    }
  }

  const handleApplyOptimization = () => {
    onOptimizedContent(optimizedContent)
    setOptimizedContent("")
  }

  // AI Edit functionality
  const handleAIEdit = async () => {
    if (!aiEditPrompt.trim() || !aiEditEmail.trim()) {
      alert("Please fill in both prompt and email fields")
      return
    }

    setIsSendingToN8N(true)
    try {
      // Send data to N8N webhook
      const webhookData = {
        prompt: aiEditPrompt,
        email: aiEditEmail,
        resumeContent: content,
        timestamp: new Date().toISOString(),
        source: "resume-editor"
      }

      const response = await fetch("https://y22cs13.app.n8n.cloud/webhook/3668ff9f-5535-4790-af42-6fa99209a8e2", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(webhookData)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const responseData = await response.json()
      console.log("N8N Response:", responseData)

      // Redirect to the resume builder with parameters
      const resumeBuilderUrl = new URL("https://v0-resume-builder-web-app-three.vercel.app/")
      resumeBuilderUrl.searchParams.set("prompt", aiEditPrompt)
      resumeBuilderUrl.searchParams.set("email", aiEditEmail)
      
      // Open in new tab
      window.open(resumeBuilderUrl.toString(), "_blank")

      // Clear the form
      setAiEditPrompt("")
      setAiEditEmail("")

    } catch (error) {
      console.error("AI Edit request failed:", error)
      alert("Failed to send data to AI service. Please try again.")
    } finally {
      setIsSendingToN8N(false)
    }
  }

  const promptTemplates = [
    "Make this resume more concise and impactful",
    "Emphasize leadership and management experience",
    "Highlight technical skills and achievements",
    "Focus on quantifiable results and metrics",
    "Tailor for a senior-level position",
    "Optimize for career change to tech industry",
  ]

  return (
    <div className="space-y-4">
      {/* ATS Score */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5 text-primary" />
            ATS Compatibility Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Score</span>
              <Badge variant={atsScore >= 80 ? "default" : atsScore >= 60 ? "secondary" : "destructive"}>
                {atsScore}%
              </Badge>
            </div>
            <Progress value={atsScore} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {atsScore >= 80
                ? "Excellent ATS compatibility"
                : atsScore >= 60
                  ? "Good ATS compatibility"
                  : "Needs improvement"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* AI Edit Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Wand2 className="h-5 w-5 text-primary" />
            AI Resume Editor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={aiEditEmail}
                onChange={(e) => setAiEditEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Editing Instructions</label>
              <Textarea
                placeholder="Describe how you want your resume to be improved (e.g., 'Make it more technical', 'Focus on leadership experience', 'Optimize for marketing roles')..."
                value={aiEditPrompt}
                onChange={(e) => setAiEditPrompt(e.target.value)}
                className="min-h-20"
              />
            </div>
            <Button
              onClick={handleAIEdit}
              disabled={isSendingToN8N || !aiEditPrompt.trim() || !aiEditEmail.trim()}
              className="w-full"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {isSendingToN8N ? "Processing..." : "AI Edit Resume"}
            </Button>
            <p className="text-xs text-muted-foreground">
              This will send your resume and instructions to our advanced AI editor and open the results in a new tab.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">AI Resume Optimization</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="job" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="job" className="gap-2">
                <Briefcase className="h-4 w-4" />
                Job-Specific
              </TabsTrigger>
              <TabsTrigger value="custom" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Custom Prompt
              </TabsTrigger>
            </TabsList>

            <TabsContent value="job" className="space-y-3 mt-4">
              <Textarea
                placeholder="Paste the job description here to get tailored optimization suggestions..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-24"
              />
              <Button
                onClick={() => handleOptimize("job")}
                disabled={isOptimizing || !content.trim() || !jobDescription.trim()}
                className="w-full"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isOptimizing ? "Optimizing..." : "Optimize for Job"}
              </Button>
            </TabsContent>

            <TabsContent value="custom" className="space-y-3 mt-4">
              <div className="space-y-2">
                <Textarea
                  placeholder="Enter your custom instructions for the AI (e.g., 'Make this resume more concise', 'Emphasize leadership experience', 'Add more technical keywords')..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  className="min-h-24"
                />
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium mb-1">Quick templates:</p>
                  <div className="flex flex-wrap gap-1">
                    {promptTemplates.map((template, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="sm"
                        className="text-xs h-6 px-2 bg-transparent"
                        onClick={() => setCustomPrompt(template)}
                      >
                        {template}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
              <Button
                onClick={() => handleOptimize("custom")}
                disabled={isOptimizing || !content.trim() || !customPrompt.trim()}
                className="w-full"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                {isOptimizing ? "Optimizing..." : "Apply Custom Optimization"}
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertCircle className="h-5 w-5 text-primary" />
              AI Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{suggestion}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Optimized Content Preview */}
      {optimizedContent && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Optimized Version</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="max-h-40 overflow-y-auto p-3 bg-muted/30 rounded-lg">
                <pre className="text-sm whitespace-pre-wrap font-mono">{optimizedContent}</pre>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleApplyOptimization} className="flex-1">
                  Apply Optimization
                </Button>
                <Button variant="outline" onClick={() => setOptimizedContent("")}>
                  Discard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

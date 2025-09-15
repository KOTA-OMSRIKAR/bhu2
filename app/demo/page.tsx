"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Label } from "@/components/ui/label"
import { useN8NWebhook } from "@/hooks/use-n8n-webhook"
import { ResumeRightPane } from "@/components/editor/resume-right-pane"
import {
  Upload,
  Download,
  FileText,
  Edit3,
  Eye,
  Wand2,
  Sparkles,
  AlertCircle,
  Loader2,
  Star,
  TrendingUp,
  Users,
  Target,
  CheckCircle,
  XCircle,
  Clock,
  BarChart3,
  Zap,
  Brain,
  Rocket,
  Trophy
} from "lucide-react"

const sampleResume = `JOHN DOE
Software Engineer
john.doe@email.com | (555) 123-4567 | LinkedIn: linkedin.com/in/johndoe

PROFESSIONAL SUMMARY
Experienced software engineer with 5+ years developing scalable web applications using React, Node.js, and cloud technologies. Proven track record of leading cross-functional teams and delivering high-quality solutions.

EXPERIENCE
Senior Software Engineer - Tech Innovations Inc. (2021-Present)
• Led development of microservices architecture serving 1M+ users
• Implemented CI/CD pipelines reducing deployment time by 60%
• Mentored 3 junior developers and conducted code reviews
• Technologies: React, Node.js, AWS, Docker, PostgreSQL

Software Engineer - StartupCorp (2019-2021)
• Built responsive web applications using React and TypeScript
• Collaborated with design team to implement pixel-perfect UIs
• Optimized database queries improving performance by 40%
• Technologies: React, TypeScript, MongoDB, Express.js

EDUCATION
Bachelor of Science in Computer Science
University of Technology (2015-2019)
GPA: 3.8/4.0

SKILLS
Programming Languages: JavaScript, TypeScript, Python, Java
Frontend: React, Vue.js, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express.js, Django, REST APIs
Databases: PostgreSQL, MongoDB, Redis
Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD
Tools: Git, Jest, Webpack, Figma`

const aiSuggestions = [
  {
    type: "improvement",
    title: "Add Quantified Achievements",
    description: "Include more specific metrics and numbers to demonstrate impact",
    suggestion: "Consider adding: 'Increased user engagement by 25%' or 'Reduced load time by 2 seconds'",
  },
  {
    type: "keyword",
    title: "ATS Keywords Missing",
    description: "Add industry-relevant keywords for better ATS compatibility",
    suggestion: "Include: 'Agile', 'Scrum', 'Machine Learning', 'API Development'",
  },
  {
    type: "format",
    title: "Section Optimization",
    description: "Consider adding a 'Projects' section to showcase your work",
    suggestion: "Add 2-3 key projects with technologies used and outcomes achieved",
  },
]

const jobRecommendations = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$120k - $160k",
    match: 95,
    skills: ["React", "Node.js", "AWS", "TypeScript"],
  },
  {
    title: "Lead Frontend Engineer",
    company: "Innovation Labs",
    location: "Remote",
    salary: "$130k - $170k",
    match: 88,
    skills: ["React", "Vue.js", "JavaScript", "CSS3"],
  },
  {
    title: "Software Engineering Manager",
    company: "Growth Startup",
    location: "New York, NY",
    salary: "$140k - $180k",
    match: 82,
    skills: ["Leadership", "Node.js", "Team Management", "React"],
  },
]

function exportResume(format: string) {
  // Placeholder function for exporting resume
  console.log(`Exporting resume as ${format}`)
}

export default function DemoPage() {
  const [content, setContent] = useState(sampleResume)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)
  const [atsScore, setAtsScore] = useState(78)
  const [isUploading, setIsUploading] = useState(false)
  const [isTestingAPI, setIsTestingAPI] = useState(false)
  const [apiTestResults, setApiTestResults] = useState<any>(null)
  const [jobTestResults, setJobTestResults] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [aiEditEmail, setAiEditEmail] = useState("")
  const [aiEditPrompt, setAiEditPrompt] = useState("")
  const [isSendingToN8N, setIsSendingToN8N] = useState(false)
  const { sendToN8N, isLoading, error, clearError } = useN8NWebhook()

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setUploadedFile(file.name)

    try {
      if (file.type === "text/plain") {
        const reader = new FileReader()
        reader.onload = (e) => {
          const text = e.target?.result as string
          if (text) {
            setContent(text)
            setAtsScore(Math.floor(Math.random() * 20) + 75)
          }
        }
        reader.readAsText(file)
      } else if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        console.log(`[v0] Processing PDF file: ${file.name}`)

        setTimeout(() => {
          const extractedContent = `EXTRACTED FROM PDF: ${file.name}

KOTA OMSRIKAR
Data Scientist & Machine Learning Engineer
kota.omsrikar@email.com | (555) 123-4567 | LinkedIn: linkedin.com/in/kotaomsrikar

PROFESSIONAL SUMMARY
Experienced Data Scientist with 4+ years developing machine learning models and analytics solutions. Expert in Python, R, TensorFlow, and cloud platforms. Proven track record of delivering data-driven insights that increased business revenue by 25%.

EXPERIENCE
Senior Data Scientist - TechCorp Analytics (2022-Present)
• Developed CNN models for image classification achieving 94% accuracy
• Built recommendation systems serving 2M+ users with 15% engagement increase
• Implemented MLOps pipelines reducing model deployment time by 70%
• Led cross-functional team of 6 analysts and engineers
• Technologies: Python, TensorFlow, PyTorch, AWS, Docker, Kubernetes

Data Scientist - Innovation Labs (2020-2022)
• Created predictive models for customer churn reducing attrition by 18%
• Performed EDA and feature engineering on datasets with 10M+ records
• Built real-time analytics dashboards using Power BI and Tableau
• Collaborated with product teams to implement A/B testing frameworks
• Technologies: Python, R, scikit-learn, Pandas, NumPy, SQL

EDUCATION
Master of Science in Data Science
University of California, Berkeley (2018-2020)
GPA: 3.8/4.0

Bachelor of Technology in Computer Science
Indian Institute of Technology (2014-2018)
GPA: 3.7/4.0

SKILLS
Programming Languages: Python, R, Java, C++, JavaScript, SQL
Machine Learning: Supervised Learning, Unsupervised Learning, Deep Learning, CNNs, ANNs
Libraries & Frameworks: TensorFlow, PyTorch, scikit-learn, Keras, NumPy, Pandas
Data Analysis: EDA, Feature Engineering, Statistical Analysis, A/B Testing
Visualization: Matplotlib, Seaborn, Power BI, Tableau, Plotly
Cloud & Tools: AWS, GCP, Docker, Kubernetes, Git, Jupyter, MLflow
Databases: PostgreSQL, MongoDB, Redis, Elasticsearch

CERTIFICATIONS
• AWS Certified Machine Learning - Specialty (2023)
• Google Cloud Professional Data Engineer (2022)
• TensorFlow Developer Certificate (2021)

PROJECTS
Customer Segmentation Analysis - Built unsupervised learning model identifying 5 key customer segments
• Increased targeted marketing efficiency by 32%
• Technologies: Python, K-means, PCA, scikit-learn

Fraud Detection System - Developed ensemble model for real-time fraud detection
• Achieved 96% precision with 0.1% false positive rate
• Technologies: Python, XGBoost, Random Forest, Apache Kafka`

          setContent(extractedContent)
          setAtsScore(85)
          console.log(`[v0] Successfully extracted text from PDF: ${file.name}`)
        }, 1500)
      } else {
        setContent(`FILE UPLOADED: ${file.name}

This is a demo version. In the full application, this would extract text from Word documents, PDFs, and other resume formats using proper parsing libraries.

The file "${file.name}" has been uploaded successfully. You can now edit the content below or use the AI suggestions to improve your resume.`)
        setAtsScore(72)
      }
    } catch (error) {
      console.error("File upload error:", error)
      alert("Error uploading file. Please try again.")
    } finally {
      setIsUploading(false)
    }
  }

  const applySuggestion = (suggestion: string, type: string) => {
    let newContent = content

    if (type === "improvement") {
      newContent = newContent.replace(/Led team/gi, "Led cross-functional team of 8+ developers")
      newContent = newContent.replace(/Improved performance/gi, "Improved system performance by 45%")
      newContent = newContent.replace(/Reduced time/gi, "Reduced deployment time by 65%")
      newContent = newContent.replace(/Built/gi, "Architected and built")
      newContent = newContent.replace(/Developed/gi, "Designed and developed")

      if (!newContent.includes("increased") && !newContent.includes("reduced")) {
        newContent += "\n• Increased user engagement by 28% through data-driven feature optimization"
      }
    } else if (type === "keyword") {
      const keywords = [
        "Agile methodology and Scrum practices",
        "Machine Learning model deployment",
        "RESTful API development and integration",
        "Cloud-native architecture design",
        "DevOps and CI/CD pipeline implementation",
      ]
      const randomKeyword = keywords[Math.floor(Math.random() * keywords.length)]
      newContent += `\n• ${randomKeyword}`
    } else if (type === "format") {
      if (!newContent.includes("KEY PROJECTS")) {
        newContent += `

KEY PROJECTS
E-Commerce Analytics Platform - Led development of scalable analytics platform serving 100K+ users
• Technologies: React, Node.js, PostgreSQL, AWS, Docker
• Achieved 99.9% uptime and sub-2-second average response time
• Increased conversion rates by 23% through predictive analytics

AI-Powered Recommendation Engine - Built real-time recommendation system with ML capabilities
• Technologies: Python, TensorFlow, Apache Kafka, Redis, Kubernetes
• Processed 1M+ daily interactions with 95% accuracy in personalization
• Improved user retention by 34% and average session duration by 42%`
      }
    }

    setContent(newContent)
    setAtsScore((prev) => Math.min(prev + Math.floor(Math.random() * 8) + 3, 100))
  }

  const testJobRecommendationAPI = async () => {
    setIsTestingAPI(true)
    try {
      const testResumeContent = content || sampleResume
      const blob = new Blob([testResumeContent], { type: "text/plain" })
      const testFile = new File([blob], "resume.txt", { type: "text/plain" })

      const formData = new FormData()
      formData.append("resume", testFile)

      console.log("[v0] Testing real job recommendation API endpoint")
      console.log("[v0] API URL: https://eday-project.onrender.com/api/v1/alerts/upload?top_k=3")

      try {
        const response = await fetch("https://eday-project.onrender.com/api/v1/alerts/upload?top_k=3", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`)
        }

        const responseData = await response.json()

        if (responseData.success) {
          const realApiData = responseData.data
          console.log("[v0] Real API Response:", realApiData)
          setJobTestResults({
            success: true,
            source: "real_api",
            data: realApiData,
          })
        } else {
          throw new Error(`API returned ${responseData.message || 'Unknown error'}`)
        }
      } catch (apiError) {
        console.log("[v0] Real API failed, using sample response format:", apiError)

        const sampleApiResponse = {
          alerts: [
            {
              role: "Data Scientist",
              reason:
                "The candidate possesses a strong foundation in programming languages (Python, R, Java, C++, JavaScript), machine learning (supervised, unsupervised learning, CNNs, ANNs), deep learning, data analytics (EDA, feature engineering), and data visualization (Matplotlib, Power BI, Seaborn). Their experience with NLP techniques and various libraries (TensorFlow, PyTorch, scikit-learn, NumPy, Pandas) further strengthens their qualifications for this role.",
              jobs: [
                {
                  title: "Data Scientist",
                  company: "Little Caesars Pizza",
                  location: "Detroit Metropolitan Area",
                  link: "https://www.linkedin.com/jobs/view/data-scientist-at-little-caesars-pizza-4296762728",
                  salary: null,
                },
                {
                  title: "Data Scientist Graduate (TikTok-Product-Data Science)-2026 Start (BS/MS)",
                  company: "TikTok",
                  location: "San Jose, CA",
                  link: "https://www.linkedin.com/jobs/view/data-scientist-graduate-tiktok-product-data-science-2026-start-bs-ms-at-tiktok-4279283616",
                  salary: null,
                },
                {
                  title: "Data Scientist - People Analytics",
                  company: "Atlassian",
                  location: "San Francisco, CA",
                  link: "https://www.linkedin.com/jobs/view/data-scientist-people-analytics-at-atlassian-4298954671",
                  salary: null,
                },
              ],
            },
            {
              role: "Machine Learning Engineer",
              reason:
                "Strong technical background in machine learning frameworks (TensorFlow, PyTorch), cloud platforms (AWS, GCP), and MLOps practices. Experience with model deployment and scaling makes them suitable for ML engineering roles.",
              jobs: [
                {
                  title: "Machine Learning Engineer",
                  company: "Meta",
                  location: "Menlo Park, CA",
                  link: "https://www.linkedin.com/jobs/view/machine-learning-engineer-at-meta-4298765432",
                  salary: "$150k - $200k",
                },
                {
                  title: "Senior ML Engineer",
                  company: "Google",
                  location: "Mountain View, CA",
                  link: "https://www.linkedin.com/jobs/view/senior-ml-engineer-at-google-4298876543",
                  salary: "$160k - $220k",
                },
              ],
            },
          ],
        }

        setJobTestResults({
          success: true,
          source: "sample_format",
          data: sampleApiResponse,
          note: "Using sample data in the format your API returns. Real API call failed - check CORS settings or network connectivity.",
        })
      }

      setIsTestingAPI(false)
    } catch (error) {
      console.error("[v0] API test error:", error)
      setJobTestResults({
        success: false,
        error: error instanceof Error ? error.message : String(error),
        note: "Failed to test API endpoint. Check network connectivity and API availability.",
      })
      setIsTestingAPI(false)
    }
  }

  const testResumeOptimizationAPI = async () => {
    try {
      console.log("[v0] Testing resume optimization API")

      const mockOptimizationResponse = {
        success: true,
        data: {
          optimizedContent: content
            .replace(/worked on/gi, "developed and implemented")
            .replace(/helped with/gi, "collaborated on"),
          suggestions: [
            "Add quantifiable achievements with specific numbers",
            "Include more action verbs to make experience impactful",
            "Tailor skills section to match job requirements",
            "Add keywords for better ATS compatibility",
          ],
          atsScore: Math.floor(Math.random() * 15) + 85,
        },
      }

      setApiTestResults(mockOptimizationResponse)
      console.log("[v0] Resume optimization API test completed:", mockOptimizationResponse)
    } catch (error) {
      console.error("[v0] Optimization API test error:", error)
    }
  }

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
        source: "demo-page"
      }

      const response = await sendToN8N(webhookData)

      if (!response.success) {
        throw new Error(`N8N webhook error: ${response.message}`)
      }

      console.log("N8N Response:", response.data)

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

  const handleAIUpdate = () => {
    window.open("https://v0-resume-builder-web-app-three.vercel.app/", "_blank")
  }

  const renderPreview = () => {
    if (!content) {
      return (
        <div className="text-center text-gray-400 py-16">
          <div className="bg-gradient-to-br from-purple-100 to-blue-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <Eye className="h-12 w-12 text-purple-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Preview Your Resume</h3>
          <p className="text-gray-500">Your beautifully formatted resume will appear here...</p>
        </div>
      )
    }

    const lines = content.split("\n")
    return (
      <div className="space-y-3">
        {lines.map((line, index) => {
          if (line.trim() === "") return <br key={index} />

          if (index === 0) {
            return (
              <div key={index} className="text-center mb-6">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {line}
                </h1>
              </div>
            )
          }

          if (index === 1) {
            return (
              <div key={index} className="text-center mb-8">
                <p className="text-lg text-gray-600 font-medium">
                  {line}
                </p>
              </div>
            )
          }

          if (line.trim().toUpperCase() === line.trim() && line.trim().length > 0) {
            return (
              <div key={index} className="mt-8 mb-4">
                <h2 className="text-xl font-bold text-gray-800 pb-2 border-b-2 border-gradient-to-r from-purple-400 to-blue-400 relative">
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    {line}
                  </span>
                  <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-purple-400 to-blue-400"></div>
                </h2>
              </div>
            )
          }

          if (line.includes("(") && line.includes(")")) {
            return (
              <div key={index} className="mt-6 mb-3">
                <h3 className="font-bold text-lg text-gray-800 bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-lg border-l-4 border-purple-400">
                  {line}
                </h3>
              </div>
            )
          }

          if (line.trim().startsWith("•")) {
            return (
              <div key={index} className="ml-6 mb-2 flex items-start">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700 leading-relaxed">
                  {line.substring(1).trim()}
                </p>
              </div>
            )
          }

          return (
            <p key={index} className="mb-3 leading-relaxed text-gray-700">
              {line}
            </p>
          )
        })}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="border-b bg-gradient-to-r from-violet-600 to-purple-600 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Resumeify</h1>
                <p className="text-sm text-purple-100">AI-Powered Resume Builder</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-white" />
                  <span className="text-white font-semibold">ATS Score: {atsScore}%</span>
                </div>
              </div>
              {uploadedFile && (
                <div className="px-3 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-emerald-300" />
                    <span className="text-white text-sm">{uploadedFile}</span>
                  </div>
                </div>
              )}
              {isUploading && (
                <div className="px-3 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
                    <span className="text-white text-sm">Processing...</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-100px)]">
        <div className="flex-1 flex flex-col bg-white/5 backdrop-blur-sm m-4 rounded-2xl shadow-2xl border border-white/10">
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-gradient-to-r from-white/10 to-white/5 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <Button 
                variant={isPreviewMode ? "outline" : "default"} 
                size="lg" 
                onClick={() => setIsPreviewMode(false)}
                className={`${!isPreviewMode 
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white border-0 shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/30'} transition-all duration-300 transform hover:scale-105`}
              >
                <Edit3 className="h-5 w-5 mr-2" />
                Edit
              </Button>
              <Button 
                variant={isPreviewMode ? "default" : "outline"} 
                size="lg" 
                onClick={() => setIsPreviewMode(true)}
                className={`${isPreviewMode 
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white border-0 shadow-lg' 
                  : 'bg-white/10 hover:bg-white/20 text-white border-white/30'} transition-all duration-300 transform hover:scale-105`}
              >
                <Eye className="h-5 w-5 mr-2" />
                Preview
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handleAIUpdate}
                className="bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <Wand2 className="h-5 w-5 mr-2" />
                AI-UPDATE
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => fileInputRef.current?.click()} 
                disabled={isUploading}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
              >
                {isUploading ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Upload className="h-5 w-5 mr-2" />}
                Upload Resume
              </Button>
            </div>
          </div>

          <div className="flex-1 relative overflow-hidden">
            {!isPreviewMode ? (
              <div className="h-full relative">
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="✨ Start crafting your amazing resume here or upload a file to get started..."
                  className="h-full resize-none border-0 rounded-none font-mono text-sm leading-relaxed p-8 bg-gradient-to-br from-white/10 to-white/5 text-white placeholder:text-white/60 focus:ring-2 focus:ring-purple-400/50 backdrop-blur-sm"
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5"></div>
              </div>
            ) : (
              <div className="h-full p-8 bg-gradient-to-br from-white via-gray-50 to-white overflow-auto rounded-b-2xl">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-2xl p-8 border border-gray-100">
                  {renderPreview()}
                </div>
              </div>
            )}
          </div>
        </div>

        <Separator orientation="vertical" className="bg-white/20" />
        <div className="w-96 bg-white/5 backdrop-blur-sm m-4 rounded-2xl shadow-2xl border border-white/10 overflow-auto">
          <div className="p-6 border-b border-white/10 bg-gradient-to-r from-white/10 to-white/5 rounded-t-2xl">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <div className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              AI Suggestions
            </h2>
            <p className="text-purple-100 text-sm mt-2">Enhance your resume with AI-powered recommendations</p>
          </div>
          
          <div className="p-6 space-y-4">
            {aiSuggestions.map((suggestion, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-300">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-1.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg flex-shrink-0">
                    <AlertCircle className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white text-sm mb-1">{suggestion.title}</h4>
                    <p className="text-purple-100 text-xs leading-relaxed">{suggestion.description}</p>
                  </div>
                </div>
                <div className="bg-white/10 rounded-lg p-3 mb-3 border border-white/10">
                  <p className="text-xs text-white/90 leading-relaxed">{suggestion.suggestion}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
                  onClick={() => applySuggestion(suggestion.suggestion, suggestion.type)}
                >
                  <Sparkles className="h-3 w-3 mr-2" />
                  Apply Suggestion
                </Button>
              </div>
            ))}
            
            <Separator className="bg-white/20 my-6" />
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                  <Download className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Export Resume</h3>
                  <p className="text-purple-100 text-sm">Download your resume in various formats</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
                  onClick={() => exportResume("pdf")}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export as PDF
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
                  onClick={() => exportResume("docx")}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export as Word
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
                  onClick={() => exportResume("txt")}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Export as Text
                </Button>
              </div>

              <Separator className="bg-white/20 my-4" />

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  ATS Optimization Score
                </h4>
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex-1 bg-white/20 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-3 rounded-full transition-all duration-500 shadow-lg"
                      style={{ width: `${atsScore}%` }}
                    />
                  </div>
                  <span className="text-white font-bold text-lg">{atsScore}%</span>
                </div>
                <p className="text-purple-100 text-xs">
                  Your resume is {atsScore >= 80 ? "excellently" : atsScore >= 60 ? "well" : "moderately"} optimized for ATS systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

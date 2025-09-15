import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { content, jobDescription, customPrompt, optimizationType = "job" } = await request.json()

    if (!content) {
      return NextResponse.json({ success: false, error: "No content provided" }, { status: 400 })
    }

    // Mock AI optimization - in production, integrate with actual AI service
    const optimizedContent = await mockAIOptimization(content, jobDescription, customPrompt, optimizationType)
    const suggestions = await mockAISuggestions(content, jobDescription, customPrompt, optimizationType)

    return NextResponse.json({
      success: true,
      data: {
        optimizedContent,
        suggestions,
        atsScore: Math.floor(Math.random() * 30) + 70, // Mock ATS score 70-100
      },
    })
  } catch (error) {
    console.error("Resume optimization error:", error)
    return NextResponse.json({ success: false, error: "Failed to optimize resume" }, { status: 500 })
  }
}

async function mockAIOptimization(
  content: string,
  jobDescription?: string,
  customPrompt?: string,
  optimizationType = "job",
): Promise<string> {
  let optimized = content

  if (optimizationType === "custom" && customPrompt) {
    // Handle custom prompt optimization
    if (customPrompt.toLowerCase().includes("concise")) {
      optimized = optimized.replace(/\n\n/g, "\n").replace(/\s+/g, " ")
    }
    if (customPrompt.toLowerCase().includes("leadership")) {
      optimized = optimized.replace(/worked/gi, "led")
      optimized = optimized.replace(/helped/gi, "guided and mentored")
    }
    if (customPrompt.toLowerCase().includes("technical")) {
      optimized +=
        "\n\nTECHNICAL SKILLS\n• Advanced proficiency in relevant technologies\n• Strong problem-solving and analytical abilities"
    }
    if (customPrompt.toLowerCase().includes("quantifiable") || customPrompt.toLowerCase().includes("metrics")) {
      optimized = optimized.replace(/improved/gi, "improved by 25%")
      optimized = optimized.replace(/increased/gi, "increased by 30%")
      optimized = optimized.replace(/reduced/gi, "reduced by 20%")
    }
  } else {
    // Original job description optimization
    optimized = optimized.replace(/improved/gi, "improved by 25%")
    optimized = optimized.replace(/increased/gi, "increased by 30%")
    optimized = optimized.replace(/managed/gi, "successfully managed")
    optimized = optimized.replace(/worked on/gi, "developed and implemented")
    optimized = optimized.replace(/helped with/gi, "collaborated on")

    if (jobDescription) {
      const keywords = ["leadership", "collaboration", "innovation", "results-driven"]
      keywords.forEach((keyword) => {
        if (jobDescription.toLowerCase().includes(keyword) && !optimized.toLowerCase().includes(keyword)) {
          optimized += `\n• Demonstrated ${keyword} in previous roles`
        }
      })
    }
  }

  return optimized
}

async function mockAISuggestions(
  content: string,
  jobDescription?: string,
  customPrompt?: string,
  optimizationType = "job",
): Promise<string[]> {
  let suggestions = [
    "Add quantifiable achievements with specific numbers and percentages",
    "Include more action verbs to make your experience more impactful",
    "Consider adding a professional summary section at the top",
    "Ensure your contact information is prominently displayed",
  ]

  if (optimizationType === "custom" && customPrompt) {
    suggestions = [
      `Applied custom optimization: "${customPrompt}"`,
      "Review the changes to ensure they align with your goals",
      "Consider combining this with job-specific optimization for best results",
    ]
  } else if (jobDescription) {
    suggestions.push("Tailor your skills section to match the job requirements")
    suggestions.push("Add keywords from the job description to improve ATS compatibility")
  }

  if (!content.includes("@")) {
    suggestions.push("Add your email address for better contact visibility")
  }

  if (!content.includes("linkedin")) {
    suggestions.push("Consider adding your LinkedIn profile URL")
  }

  return suggestions.slice(0, 5)
}

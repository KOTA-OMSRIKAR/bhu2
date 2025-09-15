import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import type { JobAlert } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const resumeFile = formData.get("resume") as File

    if (!resumeFile) {
      return NextResponse.json({ success: false, error: "No resume file provided" }, { status: 400 })
    }

    // Create FormData for external API
    const externalFormData = new FormData()
    externalFormData.append("resume", resumeFile)

    // Call external API with 700-second timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 700000) // 700 seconds

    try {
      const response = await fetch("https://eday-project.onrender.com/api/v1/alerts/upload?top_k=3", {
        method: "POST",
        body: externalFormData,
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`)
      }

      const data = await response.json()

      // Transform the response to match our JobAlert interface
      const jobAlerts: JobAlert[] = data.alerts || []

      return NextResponse.json({
        success: true,
        data: { alerts: jobAlerts },
      })
    } catch (error) {
      clearTimeout(timeoutId)
      if (error instanceof Error && error.name === "AbortError") {
        return NextResponse.json({ success: false, error: "Request timeout - please try again" }, { status: 408 })
      }
      throw error
    }
  } catch (error) {
    console.error("Job recommendation error:", error)
    return NextResponse.json({ success: false, error: "Failed to get job recommendations" }, { status: 500 })
  }
}

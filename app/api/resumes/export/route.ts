import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { content, format = "pdf", title = "resume" } = await request.json()

    if (!content) {
      return NextResponse.json({ success: false, error: "No content provided" }, { status: 400 })
    }

    // Mock export functionality - in production, use libraries like Puppeteer for PDF or docx for Word
    const exportData = await mockExportResume(content, format, title)

    return NextResponse.json({
      success: true,
      data: exportData,
    })
  } catch (error) {
    console.error("Resume export error:", error)
    return NextResponse.json({ success: false, error: "Failed to export resume" }, { status: 500 })
  }
}

async function mockExportResume(content: string, format: string, title: string) {
  // Mock export - in production, generate actual files
  const timestamp = new Date().toISOString().split("T")[0]
  const filename = `${title}_${timestamp}.${format}`

  // For demo purposes, return a data URL with the content
  const blob = new Blob([content], { type: "text/plain" })
  const base64 = Buffer.from(content).toString("base64")

  return {
    filename,
    downloadUrl: `data:text/plain;base64,${base64}`,
    format,
    size: content.length,
  }
}

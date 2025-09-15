import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { content, title = "resume" } = await request.json()

    if (!content) {
      return NextResponse.json({ success: false, error: "No content provided" }, { status: 400 })
    }

    const shareId = generateShareId()
    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/shared/${shareId}`

    // In production, you would store the content in database with the shareId
    // await storeSharedResume(shareId, content, title, authUser.id)

    return NextResponse.json({
      success: true,
      data: {
        shareUrl,
        shareId,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    })
  } catch (error) {
    console.error("Resume share error:", error)
    return NextResponse.json({ success: false, error: "Failed to create share link" }, { status: 500 })
  }
}

function generateShareId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

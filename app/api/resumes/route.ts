import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import type { Resume } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const resumes = db.collection<Resume>("resumes")

    const userResumes = await resumes.find({ userId: authUser.userId }).sort({ updatedAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      data: { resumes: userResumes },
    })
  } catch (error) {
    console.error("Get resumes error:", error)
    return NextResponse.json({ success: false, error: "Failed to get resumes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { title, content, jobId } = await request.json()

    const db = await getDatabase()
    const resumes = db.collection<Resume>("resumes")

    const resume: Resume = {
      userId: authUser.userId,
      title: title || "Untitled Resume",
      content,
      isAtsOptimized: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      jobId,
    }

    const result = await resumes.insertOne(resume)

    return NextResponse.json({
      success: true,
      data: { resumeId: result.insertedId },
    })
  } catch (error) {
    console.error("Create resume error:", error)
    return NextResponse.json({ success: false, error: "Failed to create resume" }, { status: 500 })
  }
}

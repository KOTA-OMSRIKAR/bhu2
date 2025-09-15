import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"

export async function GET(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const jobs = db.collection("saved_jobs")

    const savedJobs = await jobs.find({ userId: authUser.userId }).sort({ createdAt: -1 }).toArray()

    return NextResponse.json({
      success: true,
      data: { jobs: savedJobs },
    })
  } catch (error) {
    console.error("Get saved jobs error:", error)
    return NextResponse.json({ success: false, error: "Failed to get saved jobs" }, { status: 500 })
  }
}

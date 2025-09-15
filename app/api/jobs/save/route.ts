import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import type { Job } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const jobData: Job = await request.json()

    const db = await getDatabase()
    const jobs = db.collection<Job>("saved_jobs")

    // Check if job is already saved by this user
    const existingJob = await jobs.findOne({
      userId: authUser.userId,
      link: jobData.link,
    })

    if (existingJob) {
      return NextResponse.json({ success: false, error: "Job already saved" }, { status: 400 })
    }

    // Save the job
    const job: Job = {
      ...jobData,
      userId: authUser.userId,
      createdAt: new Date(),
    }

    const result = await jobs.insertOne(job)

    return NextResponse.json({
      success: true,
      data: { jobId: result.insertedId },
    })
  } catch (error) {
    console.error("Save job error:", error)
    return NextResponse.json({ success: false, error: "Failed to save job" }, { status: 500 })
  }
}

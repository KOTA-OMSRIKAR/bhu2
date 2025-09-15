import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import type { Application } from "@/lib/types"

export async function GET(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const applications = db.collection("applications")

    // Aggregate to join with jobs collection
    const userApplications = await applications
      .aggregate([
        { $match: { userId: authUser.userId } },
        {
          $lookup: {
            from: "saved_jobs",
            localField: "jobId",
            foreignField: "_id",
            as: "job",
          },
        },
        { $unwind: "$job" },
        { $sort: { updatedAt: -1 } },
      ])
      .toArray()

    return NextResponse.json({
      success: true,
      data: { applications: userApplications },
    })
  } catch (error) {
    console.error("Get applications error:", error)
    return NextResponse.json({ success: false, error: "Failed to get applications" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { jobId, resumeId, status = "saved" } = await request.json()

    const db = await getDatabase()
    const applications = db.collection<Application>("applications")

    const application: Application = {
      userId: authUser.userId,
      jobId,
      resumeId,
      status,
      appliedAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await applications.insertOne(application)

    return NextResponse.json({
      success: true,
      data: { applicationId: result.insertedId },
    })
  } catch (error) {
    console.error("Create application error:", error)
    return NextResponse.json({ success: false, error: "Failed to create application" }, { status: 500 })
  }
}

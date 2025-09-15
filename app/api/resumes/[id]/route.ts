import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const resumes = db.collection("resumes")

    const resume = await resumes.findOne({ _id: new ObjectId(params.id), userId: authUser.userId })

    if (!resume) {
      return NextResponse.json({ success: false, error: "Resume not found" }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      data: { resume },
    })
  } catch (error) {
    console.error("Get resume error:", error)
    return NextResponse.json({ success: false, error: "Failed to get resume" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { title, content, isAtsOptimized } = await request.json()

    const db = await getDatabase()
    const resumes = db.collection("resumes")

    const updateData: any = { updatedAt: new Date() }
    if (title) updateData.title = title
    if (content) updateData.content = content
    if (isAtsOptimized !== undefined) updateData.isAtsOptimized = isAtsOptimized

    const result = await resumes.updateOne(
      { _id: new ObjectId(params.id), userId: authUser.userId },
      { $set: updateData },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Resume not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Update resume error:", error)
    return NextResponse.json({ success: false, error: "Failed to update resume" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const db = await getDatabase()
    const resumes = db.collection("resumes")

    const result = await resumes.deleteOne({
      _id: new ObjectId(params.id),
      userId: authUser.userId,
    })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Resume not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete resume error:", error)
    return NextResponse.json({ success: false, error: "Failed to delete resume" }, { status: 500 })
  }
}

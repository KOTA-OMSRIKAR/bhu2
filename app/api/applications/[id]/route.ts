import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const { status, notes } = await request.json()
    const applicationId = params.id

    const db = await getDatabase()
    const applications = db.collection("applications")

    const updateData: any = { updatedAt: new Date() }
    if (status) updateData.status = status
    if (notes !== undefined) updateData.notes = notes

    const result = await applications.updateOne(
      { _id: new ObjectId(applicationId), userId: authUser.userId },
      { $set: updateData },
    )

    if (result.matchedCount === 0) {
      return NextResponse.json({ success: false, error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Update application error:", error)
    return NextResponse.json({ success: false, error: "Failed to update application" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const authUser = await getUserFromRequest(request)
    if (!authUser) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
    }

    const applicationId = params.id

    const db = await getDatabase()
    const applications = db.collection("applications")

    const result = await applications.deleteOne({ _id: new ObjectId(applicationId), userId: authUser.userId })

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Application not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete application error:", error)
    return NextResponse.json({ success: false, error: "Failed to delete application" }, { status: 500 })
  }
}

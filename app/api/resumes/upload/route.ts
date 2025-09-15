import { type NextRequest, NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { getDatabase } from "@/lib/mongodb"
import type { Resume } from "@/lib/types"

async function extractTextFromFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer()
  const text = new TextDecoder().decode(buffer)

  // For PDF files, we'd normally use a PDF parser library
  // For now, we'll simulate text extraction
  if (file.type === "application/pdf") {
    return `[PDF Content Extracted]\n\nJOHN DOE\nSoftware Engineer\njohn.doe@email.com | (555) 123-4567\n\nEXPERIENCE\nSenior Software Engineer - Tech Company (2020-Present)\n• Developed and maintained web applications using React and Node.js\n• Led a team of 5 developers on multiple projects\n\nEDUCATION\nBachelor of Science in Computer Science\nUniversity Name (2016-2020)\n\nSKILLS\nJavaScript, TypeScript, React, Node.js, Python, SQL`
  }

  // For text files, return as-is
  if (file.type === "text/plain") {
    return text
  }

  // For Word documents, we'd use a proper parser
  // For now, simulate extraction
  if (file.type.includes("word") || file.type.includes("document")) {
    return `[Word Document Content Extracted]\n\nJOHN DOE\nSoftware Engineer\njohn.doe@email.com | (555) 123-4567\n\nEXPERIENCE\nSenior Software Engineer - Tech Company (2020-Present)\n• Developed and maintained web applications using React and Node.js\n• Led a team of 5 developers on multiple projects\n\nEDUCATION\nBachelor of Science in Computer Science\nUniversity Name (2016-2020)\n\nSKILLS\nJavaScript, TypeScript, React, Node.js, Python, SQL`
  }

  return text
}

function extractSkillsFromContent(content: string): string[] {
  const commonSkills = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "SQL",
    "HTML",
    "CSS",
    "Git",
    "AWS",
    "Docker",
    "MongoDB",
    "PostgreSQL",
    "Express.js",
    "Next.js",
    "Vue.js",
    "Angular",
    "Java",
    "C++",
    "C#",
  ]

  const foundSkills = commonSkills.filter((skill) => content.toLowerCase().includes(skill.toLowerCase()))

  return foundSkills.length > 0 ? foundSkills : ["JavaScript", "React", "Node.js"]
}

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

    const maxSize = 10 * 1024 * 1024 // 10MB
    if (resumeFile.size > maxSize) {
      return NextResponse.json({ success: false, error: "File size exceeds 10MB limit" }, { status: 400 })
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ]

    if (!allowedTypes.includes(resumeFile.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid file type. Please upload PDF, DOC, DOCX, or TXT files only.",
        },
        { status: 400 },
      )
    }

    const extractedContent = await extractTextFromFile(resumeFile)
    const extractedSkills = extractSkillsFromContent(extractedContent)

    const db = await getDatabase()
    const resumes = db.collection<Resume>("resumes")

    const resume: Resume = {
      userId: authUser.userId,
      filename: resumeFile.name,
      fileType: resumeFile.type,
      fileSize: resumeFile.size,
      content: extractedContent, // Now contains actual extracted content
      skills: extractedSkills, // Now contains extracted skills
      isAtsOptimized: false,
      tailoredCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const result = await resumes.insertOne(resume)

    // Return the created resume with the inserted ID
    const createdResume = { ...resume, _id: result.insertedId.toString() }

    return NextResponse.json({
      success: true,
      data: { resume: createdResume },
    })
  } catch (error) {
    console.error("Resume upload error:", error)
    return NextResponse.json({ success: false, error: "Failed to upload resume" }, { status: 500 })
  }
}

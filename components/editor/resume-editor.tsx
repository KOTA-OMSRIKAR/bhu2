"use client"
import { CollaborativeEditor } from "./collaborative-editor"

interface ResumeEditorProps {
  initialContent?: string
  onSave?: (content: string) => void
  onUpload?: (file: File) => void
}

export function ResumeEditor({ initialContent = "", onSave, onUpload }: ResumeEditorProps) {
  return <CollaborativeEditor initialContent={initialContent} onSave={onSave} onUpload={onUpload} />
}

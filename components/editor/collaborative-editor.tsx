"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AIOptimizationPanel } from "./ai-optimization-panel"
import { ExportPanel } from "./export-panel"
import { VersionControlPanel } from "./version-control-panel"
import { DocumentSharingPanel } from "./document-sharing-panel"
import { EnhancedCommentsPanel } from "./enhanced-comments-panel"
import { LivePreviewPanel } from "./live-preview-panel"
import { useAutoSave } from "@/hooks/use-auto-save"
import {
  Save,
  Upload,
  Eye,
  Edit3,
  Sparkles,
  Download,
  Users,
  MessageCircle,
  Share2,
  Clock,
  GitBranch,
} from "lucide-react"

interface CollaborativeEditorProps {
  initialContent?: string
  documentId?: string
  onSave?: (content: string) => void
  onUpload?: (file: File) => void
}

interface Collaborator {
  id: string
  name: string
  email: string
  avatar?: string
  isOnline: boolean
  cursor?: { line: number; column: number }
  role?: "owner" | "editor" | "viewer"
  joinedAt?: Date
  lastActive?: Date
}

interface Comment {
  id: string
  userId: string
  userName: string
  content: string
  timestamp: Date
  line?: number
  resolved: boolean
  isPinned: boolean
  reactions: string[]
  replies: Comment[]
}

interface VersionHistory {
  id: string
  content: string
  timestamp: Date
  userId: string
  userName: string
  changes: string
  label?: string
}

export function CollaborativeEditor({
  initialContent = "",
  documentId = "default",
  onSave,
  onUpload,
}: CollaborativeEditorProps) {
  const [content, setContent] = useState(initialContent)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      isOnline: true,
      cursor: { line: 5, column: 10 },
      role: "owner",
      joinedAt: new Date(Date.now() - 7200000),
      lastActive: new Date(Date.now() - 3600000),
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      isOnline: true,
      cursor: { line: 12, column: 5 },
      role: "editor",
      joinedAt: new Date(Date.now() - 3600000),
      lastActive: new Date(),
    },
    {
      id: "3",
      name: "Mike Johnson",
      email: "mike@example.com",
      isOnline: false,
      role: "viewer",
      joinedAt: new Date(Date.now() - 7200000),
      lastActive: new Date(Date.now() - 7200000),
    },
  ])
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      userId: "2",
      userName: "Jane Smith",
      content: "Consider adding more specific metrics to this experience section",
      timestamp: new Date(Date.now() - 3600000),
      line: 8,
      resolved: false,
      isPinned: false,
      reactions: [],
      replies: [],
    },
    {
      id: "2",
      userId: "1",
      userName: "John Doe",
      content: "The skills section looks great! Maybe add Python as well?",
      timestamp: new Date(Date.now() - 1800000),
      line: 15,
      resolved: false,
      isPinned: false,
      reactions: [],
      replies: [],
    },
  ])
  const [newComment, setNewComment] = useState("")
  const [shareEmail, setShareEmail] = useState("")
  const [versionHistory, setVersionHistory] = useState<VersionHistory[]>([
    {
      id: "1",
      content: initialContent,
      timestamp: new Date(Date.now() - 7200000),
      userId: "1",
      userName: "John Doe",
      changes: "Initial document creation",
    },
    {
      id: "2",
      content: initialContent + "\n\nAdded skills section",
      timestamp: new Date(Date.now() - 3600000),
      userId: "2",
      userName: "Jane Smith",
      changes: "Added skills section and contact information",
    },
  ])

  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const { save: autoSave, isSaving: isAutoSaving } = useAutoSave(content, {
    delay: 30000, // 30 seconds
    onSave: async (content) => {
      if (onSave) {
        await onSave(content)
        setLastSaved(new Date())
      }
    },
    enabled: true,
  })

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/resumes/upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()
      if (data.success) {
        setContent(data.data.content)
        // Add to version history
        const newVersion: VersionHistory = {
          id: Date.now().toString(),
          content: data.data.content,
          timestamp: new Date(),
          userId: "current-user",
          userName: "You",
          changes: `Uploaded file: ${file.name}`,
        }
        setVersionHistory((prev) => [newVersion, ...prev])
      }
    } catch (error) {
      console.error("File upload failed:", error)
    }

    if (onUpload) {
      onUpload(file)
    }
  }

  const handleSave = async () => {
    if (!onSave) return

    setIsSaving(true)
    try {
      await onSave(content)
      setLastSaved(new Date())

      // Add to version history
      const newVersion: VersionHistory = {
        id: Date.now().toString(),
        content,
        timestamp: new Date(),
        userId: "current-user",
        userName: "You",
        changes: "Manual save",
      }
      setVersionHistory((prev) => [newVersion, ...prev])
    } finally {
      setIsSaving(false)
    }
  }

  const handleOptimizedContent = (optimizedContent: string) => {
    setContent(optimizedContent)

    // Add to version history
    const newVersion: VersionHistory = {
      id: Date.now().toString(),
      content: optimizedContent,
      timestamp: new Date(),
      userId: "ai-assistant",
      userName: "AI Assistant",
      changes: "AI optimization applied",
    }
    setVersionHistory((prev) => [newVersion, ...prev])
  }

  const handleRestoreVersion = (version: VersionHistory) => {
    setContent(version.content)

    // Add restoration to version history
    const newVersion: VersionHistory = {
      id: Date.now().toString(),
      content: version.content,
      timestamp: new Date(),
      userId: "current-user",
      userName: "You",
      changes: `Restored to version: ${version.label || version.id}`,
    }
    setVersionHistory((prev) => [newVersion, ...prev])
  }

  const handleLabelVersion = (versionId: string, label: string) => {
    setVersionHistory((prev) => prev.map((version) => (version.id === versionId ? { ...version, label } : version)))
  }

  const handleCreateVersion = (changes: string) => {
    const newVersion: VersionHistory = {
      id: Date.now().toString(),
      content,
      timestamp: new Date(),
      userId: "current-user",
      userName: "You",
      changes,
    }
    setVersionHistory((prev) => [newVersion, ...prev])
  }

  return (
    <div className="h-full flex flex-col">
      {/* Editor Toolbar */}
      <div className="flex items-center justify-between p-4 border-b bg-card">
        <div className="flex items-center gap-2">
          <Button variant={isPreviewMode ? "outline" : "default"} size="sm" onClick={() => setIsPreviewMode(false)}>
            <Edit3 className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant={isPreviewMode ? "default" : "outline"} size="sm" onClick={() => setIsPreviewMode(true)}>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>

          <Separator orientation="vertical" className="h-6 mx-2" />

          {/* Collaborators */}
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {collaborators.slice(0, 3).map((collaborator) => (
                <Avatar key={collaborator.id} className="h-8 w-8 border-2 border-background">
                  <AvatarImage src={collaborator.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-xs">
                    {collaborator.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              ))}
              {collaborators.length > 3 && (
                <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                  <span className="text-xs font-medium">+{collaborators.length - 3}</span>
                </div>
              )}
            </div>
            <Badge variant="secondary" className="gap-1">
              <Users className="h-3 w-3" />
              {collaborators.filter((c) => c.isOnline).length} online
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(lastSaved || isAutoSaving) && (
            <span className="text-xs text-muted-foreground">
              <Clock className="h-3 w-3 inline mr-1" />
              {isAutoSaving ? "Auto-saving..." : `Saved ${lastSaved?.toLocaleTimeString()}`}
            </span>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <Button size="sm" onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Main Editor/Preview Panel */}
        <div className="flex-1 flex flex-col">
          {!isPreviewMode ? (
            <Textarea
              ref={textareaRef}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start typing your resume content here, or upload an existing resume to get started...

Example format:
JOHN DOE
Software Engineer
john.doe@email.com | (555) 123-4567

EXPERIENCE
Senior Software Engineer - Tech Company (2020-Present)
• Developed and maintained web applications using React and Node.js
• Led a team of 5 developers on multiple projects

EDUCATION
Bachelor of Science in Computer Science
University Name (2016-2020)"
              className="flex-1 resize-none border-0 rounded-none font-mono text-sm leading-relaxed p-6"
            />
          ) : (
            <div className="flex-1">
              <LivePreviewPanel
                content={content}
                isFullscreen={isFullscreenPreview}
                onToggleFullscreen={() => setIsFullscreenPreview(!isFullscreenPreview)}
                onExport={(format) => {
                  // Handle export functionality
                  console.log(`Exporting as ${format}`)
                }}
              />
            </div>
          )}
        </div>

        {/* Collaboration & Tools Sidebar */}
        {!isFullscreenPreview && (
          <>
            <Separator orientation="vertical" />
            <div className="w-80 bg-muted/30 overflow-auto">
              <Tabs defaultValue="ai" className="h-full">
                <TabsList className="grid w-full grid-cols-6 m-4 text-xs">
                  <TabsTrigger value="ai" className="gap-1">
                    <Sparkles className="h-3 w-3" />
                    AI
                  </TabsTrigger>
                  <TabsTrigger value="comments" className="gap-1">
                    <MessageCircle className="h-3 w-3" />
                    Chat
                  </TabsTrigger>
                  <TabsTrigger value="versions" className="gap-1">
                    <GitBranch className="h-3 w-3" />
                    History
                  </TabsTrigger>
                  <TabsTrigger value="share" className="gap-1">
                    <Share2 className="h-3 w-3" />
                    Share
                  </TabsTrigger>
                  <TabsTrigger value="preview" className="gap-1">
                    <Eye className="h-3 w-3" />
                    Preview
                  </TabsTrigger>
                  <TabsTrigger value="export" className="gap-1">
                    <Download className="h-3 w-3" />
                    Export
                  </TabsTrigger>
                </TabsList>

                <div className="px-4 pb-4">
                  <TabsContent value="ai" className="mt-0">
                    <AIOptimizationPanel content={content} onOptimizedContent={handleOptimizedContent} />
                  </TabsContent>

                  <TabsContent value="comments" className="mt-0">
                    <EnhancedCommentsPanel
                      comments={comments}
                      currentUserId="current-user"
                      onAddComment={(content, line) => {
                        const comment = {
                          id: Date.now().toString(),
                          userId: "current-user",
                          userName: "You",
                          content,
                          timestamp: new Date(),
                          line,
                          resolved: false,
                          isPinned: false,
                          reactions: [],
                          replies: [],
                        }
                        setComments((prev) => [comment, ...prev])
                      }}
                      onReplyToComment={(commentId, content) => {
                        // Handle reply logic
                      }}
                      onResolveComment={(commentId) => {
                        setComments((prev) =>
                          prev.map((comment) =>
                            comment.id === commentId ? { ...comment, resolved: !comment.resolved } : comment,
                          ),
                        )
                      }}
                      onPinComment={(commentId) => {
                        setComments((prev) =>
                          prev.map((comment) =>
                            comment.id === commentId ? { ...comment, isPinned: !comment.isPinned } : comment,
                          ),
                        )
                      }}
                      onEditComment={(commentId, content) => {
                        setComments((prev) =>
                          prev.map((comment) => (comment.id === commentId ? { ...comment, content } : comment)),
                        )
                      }}
                      onDeleteComment={(commentId) => {
                        setComments((prev) => prev.filter((comment) => comment.id !== commentId))
                      }}
                      onReactToComment={(commentId, emoji) => {
                        // Handle reaction logic
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="versions" className="mt-0">
                    <VersionControlPanel
                      versions={versionHistory}
                      currentContent={content}
                      onRestoreVersion={handleRestoreVersion}
                      onLabelVersion={handleLabelVersion}
                      onCreateVersion={handleCreateVersion}
                    />
                  </TabsContent>

                  <TabsContent value="share" className="mt-0">
                    <DocumentSharingPanel
                      documentId={documentId}
                      collaborators={collaborators}
                      shareSettings={{
                        isPublic: false,
                        allowComments: true,
                        allowDownload: true,
                        requireAuth: false,
                      }}
                      onInviteUser={(email, role, message) => {
                        const newCollaborator = {
                          id: Date.now().toString(),
                          name: email.split("@")[0],
                          email,
                          isOnline: false,
                          role: role as "owner" | "editor" | "viewer",
                          joinedAt: new Date(),
                          lastActive: new Date(),
                        }
                        setCollaborators((prev) => [...prev, newCollaborator])
                      }}
                      onUpdateUserRole={(userId, role) => {
                        setCollaborators((prev) =>
                          prev.map((collab) =>
                            collab.id === userId ? { ...collab, role: role as "owner" | "editor" | "viewer" } : collab,
                          ),
                        )
                      }}
                      onRemoveUser={(userId) => {
                        setCollaborators((prev) => prev.filter((collab) => collab.id !== userId))
                      }}
                      onUpdateShareSettings={(settings) => {
                        // Handle share settings update
                      }}
                      onGenerateShareLink={() => {
                        return `${window.location.origin}/shared/${documentId}`
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="preview" className="mt-0">
                    <LivePreviewPanel
                      content={content}
                      onExport={(format) => {
                        console.log(`Exporting as ${format}`)
                      }}
                    />
                  </TabsContent>

                  <TabsContent value="export" className="mt-0">
                    <ExportPanel content={content} />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

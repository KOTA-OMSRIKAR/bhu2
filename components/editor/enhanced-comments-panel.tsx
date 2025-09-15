"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { MessageCircle, Send, Reply, Check, Pin, Edit, Trash2, Heart, ThumbsUp } from "lucide-react"

interface Comment {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: Date
  line?: number
  resolved: boolean
  isPinned: boolean
  reactions: { emoji: string; count: number; users: string[] }[]
  replies: CommentReply[]
  isEditing?: boolean
}

interface CommentReply {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  content: string
  timestamp: Date
}

interface EnhancedCommentsPanelProps {
  comments: Comment[]
  currentUserId: string
  onAddComment: (content: string, line?: number) => void
  onReplyToComment: (commentId: string, content: string) => void
  onResolveComment: (commentId: string) => void
  onPinComment: (commentId: string) => void
  onEditComment: (commentId: string, content: string) => void
  onDeleteComment: (commentId: string) => void
  onReactToComment: (commentId: string, emoji: string) => void
}

export function EnhancedCommentsPanel({
  comments,
  currentUserId,
  onAddComment,
  onReplyToComment,
  onResolveComment,
  onPinComment,
  onEditComment,
  onDeleteComment,
  onReactToComment,
}: EnhancedCommentsPanelProps) {
  const [newComment, setNewComment] = useState("")
  const [selectedLine, setSelectedLine] = useState<number | undefined>()
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [editingComment, setEditingComment] = useState<string | null>(null)
  const [editContent, setEditContent] = useState("")
  const [filter, setFilter] = useState<"all" | "unresolved" | "pinned">("all")

  const handleAddComment = () => {
    if (!newComment.trim()) return

    onAddComment(newComment, selectedLine)
    setNewComment("")
    setSelectedLine(undefined)
  }

  const handleReply = (commentId: string) => {
    if (!replyContent.trim()) return

    onReplyToComment(commentId, replyContent)
    setReplyContent("")
    setReplyingTo(null)
  }

  const handleEditComment = (commentId: string) => {
    if (!editContent.trim()) return

    onEditComment(commentId, editContent)
    setEditContent("")
    setEditingComment(null)
  }

  const startEditing = (comment: Comment) => {
    setEditingComment(comment.id)
    setEditContent(comment.content)
  }

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return timestamp.toLocaleDateString()
  }

  const filteredComments = comments.filter((comment) => {
    switch (filter) {
      case "unresolved":
        return !comment.resolved
      case "pinned":
        return comment.isPinned
      default:
        return true
    }
  })

  const sortedComments = [...filteredComments].sort((a, b) => {
    // Pinned comments first
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    // Then by timestamp (newest first)
    return b.timestamp.getTime() - a.timestamp.getTime()
  })

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Comments ({comments.length})
          </CardTitle>
          <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
            <SelectTrigger className="w-24 h-6 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="unresolved">Open</SelectItem>
              <SelectItem value="pinned">Pinned</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <CardDescription className="text-xs">Collaborate with comments and feedback</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Add New Comment */}
        <div className="space-y-2">
          <div className="flex gap-2">
            <Input
              placeholder="Line number (optional)"
              type="number"
              value={selectedLine || ""}
              onChange={(e) => setSelectedLine(e.target.value ? Number.parseInt(e.target.value) : undefined)}
              className="w-20 text-xs"
            />
            <Input
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleAddComment()}
              className="text-xs"
            />
            <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()}>
              <Send className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <Separator />

        {/* Comments List */}
        <ScrollArea className="h-80">
          <div className="space-y-4">
            {sortedComments.map((comment) => (
              <div
                key={comment.id}
                className={`p-3 rounded-lg border transition-colors ${
                  comment.resolved
                    ? "bg-green-50 border-green-200"
                    : comment.isPinned
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-background"
                }`}
              >
                {/* Comment Header */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={comment.userAvatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {comment.userName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-medium">{comment.userName}</p>
                      <p className="text-xs text-muted-foreground">{formatTimestamp(comment.timestamp)}</p>
                    </div>
                    {comment.line && (
                      <Badge variant="outline" className="text-xs">
                        Line {comment.line}
                      </Badge>
                    )}
                    {comment.isPinned && <Pin className="h-3 w-3 text-yellow-500" />}
                    {comment.resolved && <Check className="h-3 w-3 text-green-500" />}
                  </div>

                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" className="h-5 w-5 p-0" onClick={() => onPinComment(comment.id)}>
                      <Pin className={`h-3 w-3 ${comment.isPinned ? "text-yellow-500" : ""}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-5 w-5 p-0"
                      onClick={() => onResolveComment(comment.id)}
                    >
                      <Check className={`h-3 w-3 ${comment.resolved ? "text-green-500" : ""}`} />
                    </Button>
                    {comment.userId === currentUserId && (
                      <>
                        <Button variant="ghost" size="sm" className="h-5 w-5 p-0" onClick={() => startEditing(comment)}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-5 w-5 p-0"
                          onClick={() => onDeleteComment(comment.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Comment Content */}
                {editingComment === comment.id ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="text-xs"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleEditComment(comment.id)}>
                        Save
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setEditingComment(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground mb-2">{comment.content}</p>
                )}

                {/* Reactions */}
                {comment.reactions.length > 0 && (
                  <div className="flex items-center gap-1 mb-2">
                    {comment.reactions.map((reaction, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => onReactToComment(comment.id, reaction.emoji)}
                      >
                        {reaction.emoji} {reaction.count}
                      </Button>
                    ))}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={() => onReactToComment(comment.id, "👍")}
                    >
                      <ThumbsUp className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={() => onReactToComment(comment.id, "❤️")}
                    >
                      <Heart className="h-3 w-3" />
                    </Button>
                  </div>
                )}

                {/* Replies */}
                {comment.replies.length > 0 && (
                  <div className="ml-4 space-y-2 border-l-2 border-muted pl-3">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="bg-muted/50 rounded p-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Avatar className="h-4 w-4">
                            <AvatarImage src={reply.userAvatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-xs">
                              {reply.userName
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <p className="text-xs font-medium">{reply.userName}</p>
                          <p className="text-xs text-muted-foreground">{formatTimestamp(reply.timestamp)}</p>
                        </div>
                        <p className="text-xs text-muted-foreground">{reply.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Input */}
                {replyingTo === comment.id ? (
                  <div className="mt-2 space-y-2">
                    <Textarea
                      placeholder="Write a reply..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      className="text-xs"
                    />
                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => handleReply(comment.id)}>
                        Reply
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => setReplyingTo(null)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 h-6 px-2 text-xs"
                    onClick={() => setReplyingTo(comment.id)}
                  >
                    <Reply className="h-3 w-3 mr-1" />
                    Reply
                  </Button>
                )}
              </div>
            ))}

            {sortedComments.length === 0 && (
              <div className="text-center text-muted-foreground py-8">
                <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No comments yet</p>
                <p className="text-xs">Start a conversation by adding the first comment</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

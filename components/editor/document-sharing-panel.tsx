"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { UserPlus, Share2, Link, Copy, Mail, Settings, Crown, Edit, Eye, Trash2, Check } from "lucide-react"

interface Collaborator {
  id: string
  name: string
  email: string
  avatar?: string
  isOnline: boolean
  role: "owner" | "editor" | "viewer"
  joinedAt: Date
  lastActive: Date
}

interface ShareSettings {
  isPublic: boolean
  allowComments: boolean
  allowDownload: boolean
  requireAuth: boolean
  expiresAt?: Date
}

interface DocumentSharingPanelProps {
  documentId: string
  collaborators: Collaborator[]
  shareSettings: ShareSettings
  onInviteUser: (email: string, role: string, message?: string) => void
  onUpdateUserRole: (userId: string, role: string) => void
  onRemoveUser: (userId: string) => void
  onUpdateShareSettings: (settings: ShareSettings) => void
  onGenerateShareLink: () => string
}

export function DocumentSharingPanel({
  documentId,
  collaborators,
  shareSettings,
  onInviteUser,
  onUpdateUserRole,
  onRemoveUser,
  onUpdateShareSettings,
  onGenerateShareLink,
}: DocumentSharingPanelProps) {
  const [inviteEmail, setInviteEmail] = useState("")
  const [inviteRole, setInviteRole] = useState("editor")
  const [inviteMessage, setInviteMessage] = useState("")
  const [shareLink, setShareLink] = useState("")
  const [linkCopied, setLinkCopied] = useState(false)
  const [showInviteDialog, setShowInviteDialog] = useState(false)

  const handleInviteUser = () => {
    if (!inviteEmail.trim()) return

    onInviteUser(inviteEmail, inviteRole, inviteMessage)
    setInviteEmail("")
    setInviteMessage("")
    setShowInviteDialog(false)
  }

  const handleGenerateShareLink = () => {
    const link = onGenerateShareLink()
    setShareLink(link)
  }

  const handleCopyLink = async () => {
    if (shareLink) {
      await navigator.clipboard.writeText(shareLink)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    }
  }

  const formatLastActive = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    if (days < 7) return `${days}d ago`
    return date.toLocaleDateString()
  }

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "owner":
        return <Crown className="h-3 w-3 text-yellow-500" />
      case "editor":
        return <Edit className="h-3 w-3 text-blue-500" />
      case "viewer":
        return <Eye className="h-3 w-3 text-gray-500" />
      default:
        return null
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "owner":
        return "bg-yellow-100 text-yellow-800"
      case "editor":
        return "bg-blue-100 text-blue-800"
      case "viewer":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-4">
      {/* Invite Users */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <UserPlus className="h-4 w-4" />
            Invite Collaborators
          </CardTitle>
          <CardDescription className="text-xs">
            Share this resume with others for feedback and collaboration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Enter email address"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              className="text-xs"
            />
            <Select value={inviteRole} onValueChange={setInviteRole}>
              <SelectTrigger className="w-24 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="editor">Editor</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
            <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
              <DialogTrigger asChild>
                <Button size="sm" disabled={!inviteEmail.trim()}>
                  <Mail className="h-3 w-3" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Invite {inviteEmail}</DialogTitle>
                  <DialogDescription>Add a personal message to your invitation (optional)</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <Select value={inviteRole} onValueChange={setInviteRole}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="editor">Editor - Can edit and comment</SelectItem>
                        <SelectItem value="viewer">Viewer - Can view and comment only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="message">Personal Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Hi! I'd like to share my resume with you for feedback..."
                      value={inviteMessage}
                      onChange={(e) => setInviteMessage(e.target.value)}
                      className="text-sm"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowInviteDialog(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleInviteUser}>Send Invitation</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Share Link */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Link className="h-4 w-4" />
            Share Link
          </CardTitle>
          <CardDescription className="text-xs">Generate a shareable link for this document</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Input
              placeholder="Click generate to create a share link"
              value={shareLink}
              readOnly
              className="text-xs font-mono"
            />
            <Button size="sm" variant="outline" onClick={handleGenerateShareLink}>
              <Share2 className="h-3 w-3" />
            </Button>
            <Button size="sm" onClick={handleCopyLink} disabled={!shareLink}>
              {linkCopied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            </Button>
          </div>

          {/* Share Settings */}
          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center justify-between">
              <Label htmlFor="public" className="text-xs">
                Public access
              </Label>
              <Switch
                id="public"
                checked={shareSettings.isPublic}
                onCheckedChange={(checked) => onUpdateShareSettings({ ...shareSettings, isPublic: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="comments" className="text-xs">
                Allow comments
              </Label>
              <Switch
                id="comments"
                checked={shareSettings.allowComments}
                onCheckedChange={(checked) => onUpdateShareSettings({ ...shareSettings, allowComments: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="download" className="text-xs">
                Allow download
              </Label>
              <Switch
                id="download"
                checked={shareSettings.allowDownload}
                onCheckedChange={(checked) => onUpdateShareSettings({ ...shareSettings, allowDownload: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="auth" className="text-xs">
                Require sign-in
              </Label>
              <Switch
                id="auth"
                checked={shareSettings.requireAuth}
                onCheckedChange={(checked) => onUpdateShareSettings({ ...shareSettings, requireAuth: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Collaborators */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Collaborators ({collaborators.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-48">
            <div className="space-y-3">
              {collaborators.map((collaborator) => (
                <div key={collaborator.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={collaborator.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {collaborator.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium truncate">{collaborator.name}</p>
                        <div
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getRoleColor(collaborator.role)}`}
                        >
                          {getRoleIcon(collaborator.role)}
                          {collaborator.role}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{collaborator.email}</span>
                        <span>•</span>
                        <span>{formatLastActive(collaborator.lastActive)}</span>
                        {collaborator.isOnline && (
                          <>
                            <span>•</span>
                            <Badge variant="default" className="text-xs px-1 py-0">
                              Online
                            </Badge>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {collaborator.role !== "owner" && (
                      <>
                        <Select
                          value={collaborator.role}
                          onValueChange={(role) => onUpdateUserRole(collaborator.id, role)}
                        >
                          <SelectTrigger className="w-20 h-6 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="editor">Editor</SelectItem>
                            <SelectItem value="viewer">Viewer</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-6 w-6 p-0"
                          onClick={() => onRemoveUser(collaborator.id)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

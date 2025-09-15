"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { GitBranch, Eye, RotateCcw, Tag, Compass as Compare, Save, Plus } from "lucide-react"

interface VersionHistory {
  id: string
  content: string
  timestamp: Date
  userId: string
  userName: string
  changes: string
  label?: string
  isAutoSave?: boolean
}

interface VersionControlPanelProps {
  versions: VersionHistory[]
  currentContent: string
  onRestoreVersion: (version: VersionHistory) => void
  onLabelVersion: (versionId: string, label: string) => void
  onCreateVersion: (changes: string) => void
}

export function VersionControlPanel({
  versions,
  currentContent,
  onRestoreVersion,
  onLabelVersion,
  onCreateVersion,
}: VersionControlPanelProps) {
  const [selectedVersion, setSelectedVersion] = useState<VersionHistory | null>(null)
  const [compareVersion, setCompareVersion] = useState<VersionHistory | null>(null)
  const [newVersionChanges, setNewVersionChanges] = useState("")
  const [labelInput, setLabelInput] = useState("")
  const [labelingVersion, setLabelingVersion] = useState<string | null>(null)

  const handleRestoreVersion = (version: VersionHistory) => {
    onRestoreVersion(version)
    setSelectedVersion(null)
  }

  const handleLabelVersion = (versionId: string) => {
    if (labelInput.trim()) {
      onLabelVersion(versionId, labelInput.trim())
      setLabelInput("")
      setLabelingVersion(null)
    }
  }

  const handleCreateVersion = () => {
    if (newVersionChanges.trim()) {
      onCreateVersion(newVersionChanges.trim())
      setNewVersionChanges("")
    }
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

  const renderVersionComparison = () => {
    if (!selectedVersion || !compareVersion) return null

    const selectedLines = selectedVersion.content.split("\n")
    const compareLines = compareVersion.content.split("\n")
    const maxLines = Math.max(selectedLines.length, compareLines.length)

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Version Comparison</h3>
          <Button variant="outline" size="sm" onClick={() => setCompareVersion(null)}>
            Close
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <h4 className="font-medium mb-2 text-green-700">
              {selectedVersion.label || `Version ${selectedVersion.id}`}
            </h4>
            <div className="bg-green-50 border border-green-200 rounded p-2 max-h-64 overflow-auto">
              {selectedLines.map((line, index) => (
                <div key={index} className="font-mono">
                  {line || " "}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2 text-blue-700">{compareVersion.label || `Version ${compareVersion.id}`}</h4>
            <div className="bg-blue-50 border border-blue-200 rounded p-2 max-h-64 overflow-auto">
              {compareLines.map((line, index) => (
                <div key={index} className="font-mono">
                  {line || " "}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <GitBranch className="h-4 w-4" />
          Version History
        </CardTitle>
        <CardDescription className="text-xs">Track changes and restore previous versions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Create New Version */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Input
              placeholder="Describe your changes..."
              value={newVersionChanges}
              onChange={(e) => setNewVersionChanges(e.target.value)}
              className="text-xs"
            />
            <Button size="sm" onClick={handleCreateVersion} disabled={!newVersionChanges.trim()}>
              <Save className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <Separator />

        {/* Version Comparison */}
        {compareVersion && renderVersionComparison()}

        {/* Version List */}
        <ScrollArea className="h-64">
          <div className="space-y-2">
            {versions.map((version, index) => (
              <div
                key={version.id}
                className={`p-3 rounded-lg border transition-colors ${
                  selectedVersion?.id === version.id
                    ? "bg-primary/10 border-primary/20"
                    : "bg-background hover:bg-muted/50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className="text-xs">
                        {version.userName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-medium">{version.userName}</p>
                      <p className="text-xs text-muted-foreground">{formatTimestamp(version.timestamp)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {version.isAutoSave && (
                      <Badge variant="outline" className="text-xs">
                        Auto
                      </Badge>
                    )}
                    {version.label && (
                      <Badge variant="secondary" className="text-xs">
                        {version.label}
                      </Badge>
                    )}
                    {index === 0 && <Badge className="text-xs">Current</Badge>}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mb-2">{version.changes}</p>

                <div className="flex items-center gap-1">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-xs"
                        onClick={() => setSelectedVersion(version)}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh]">
                      <DialogHeader>
                        <DialogTitle>
                          {version.label || `Version ${version.id}`} - {version.userName}
                        </DialogTitle>
                        <DialogDescription>
                          {version.changes} • {version.timestamp.toLocaleString()}
                        </DialogDescription>
                      </DialogHeader>
                      <ScrollArea className="h-96 w-full border rounded p-4">
                        <pre className="text-sm whitespace-pre-wrap font-mono">{version.content}</pre>
                      </ScrollArea>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setCompareVersion(version)}>
                          <Compare className="h-4 w-4 mr-2" />
                          Compare
                        </Button>
                        <Button onClick={() => handleRestoreVersion(version)}>
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Restore This Version
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  {index !== 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={() => handleRestoreVersion(version)}
                    >
                      <RotateCcw className="h-3 w-3 mr-1" />
                      Restore
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs"
                    onClick={() => setLabelingVersion(version.id)}
                  >
                    <Tag className="h-3 w-3 mr-1" />
                    Label
                  </Button>

                  {compareVersion && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={() => setCompareVersion(version)}
                    >
                      <Compare className="h-3 w-3 mr-1" />
                      Compare
                    </Button>
                  )}
                </div>

                {/* Label Input */}
                {labelingVersion === version.id && (
                  <div className="mt-2 flex gap-2">
                    <Input
                      placeholder="Enter label..."
                      value={labelInput}
                      onChange={(e) => setLabelInput(e.target.value)}
                      className="text-xs h-6"
                      onKeyPress={(e) => e.key === "Enter" && handleLabelVersion(version.id)}
                    />
                    <Button size="sm" className="h-6 px-2" onClick={() => handleLabelVersion(version.id)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

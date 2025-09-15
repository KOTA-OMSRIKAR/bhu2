"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, File, Share2, Copy, CheckCircle } from "lucide-react"

interface ExportPanelProps {
  content: string
  title?: string
}

export function ExportPanel({ content, title = "resume" }: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [format, setFormat] = useState("pdf")
  const [filename, setFilename] = useState(title)
  const [exportHistory, setExportHistory] = useState<
    Array<{
      filename: string
      format: string
      timestamp: Date
      size: string
    }>
  >([])
  const [shareableLink, setShareableLink] = useState("")
  const [linkCopied, setLinkCopied] = useState(false)

  const handleExport = async () => {
    if (!content.trim()) return

    setIsExporting(true)
    try {
      const response = await fetch("/api/resumes/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, format, title: filename }),
      })

      const data = await response.json()
      if (data.success) {
        const link = document.createElement("a")
        link.href = data.data.downloadUrl
        link.download = data.data.filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        const newExport = {
          filename: data.data.filename,
          format: data.data.format,
          timestamp: new Date(),
          size: data.data.size,
        }
        setExportHistory((prev) => [newExport, ...prev.slice(0, 4)]) // Keep last 5 exports
      }
    } catch (error) {
      console.error("Export failed:", error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleGenerateShareLink = async () => {
    try {
      const response = await fetch("/api/resumes/share", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, title: filename }),
      })

      const data = await response.json()
      if (data.success) {
        setShareableLink(data.data.shareUrl)
      }
    } catch (error) {
      console.error("Share link generation failed:", error)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableLink)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2000)
    } catch (error) {
      console.error("Failed to copy link:", error)
    }
  }

  const formatIcons = {
    pdf: FileText,
    docx: File,
    txt: FileText,
  }

  const FormatIcon = formatIcons[format as keyof typeof formatIcons] || FileText

  return (
    <div className="space-y-4">
      {/* Export Settings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Download className="h-5 w-5 text-primary" />
            Export Resume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="filename">Filename</Label>
              <Input
                id="filename"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                placeholder="Enter filename"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="format">Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      PDF Document
                    </div>
                  </SelectItem>
                  <SelectItem value="docx">
                    <div className="flex items-center gap-2">
                      <File className="h-4 w-4" />
                      Word Document
                    </div>
                  </SelectItem>
                  <SelectItem value="txt">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Plain Text
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleExport} disabled={isExporting || !content.trim()} className="w-full">
              <FormatIcon className="h-4 w-4 mr-2" />
              {isExporting ? "Exporting..." : `Export as ${format.toUpperCase()}`}
            </Button>

            <div className="text-xs text-muted-foreground space-y-1">
              <p>• PDF: Best for job applications and ATS systems</p>
              <p>• Word: Editable format for further customization</p>
              <p>• Text: Simple format for online applications</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Share2 className="h-5 w-5 text-primary" />
            Share Resume
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {!shareableLink ? (
              <Button onClick={handleGenerateShareLink} variant="outline" className="w-full bg-transparent">
                <Share2 className="h-4 w-4 mr-2" />
                Generate Shareable Link
              </Button>
            ) : (
              <div className="space-y-2">
                <Label>Shareable Link</Label>
                <div className="flex gap-2">
                  <Input value={shareableLink} readOnly className="text-xs" />
                  <Button size="sm" onClick={handleCopyLink} variant="outline">
                    {linkCopied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Anyone with this link can view your resume</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {exportHistory.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Recent Exports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {exportHistory.map((export_, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FormatIcon className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{export_.filename}</p>
                      <p className="text-xs text-muted-foreground">{export_.timestamp.toLocaleString()}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {export_.format.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

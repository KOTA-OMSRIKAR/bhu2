"use client"
import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Eye, Download, Printer, Maximize2, Minimize2, Palette, Type, Layout } from "lucide-react"

interface LivePreviewPanelProps {
  content: string
  isFullscreen?: boolean
  onToggleFullscreen?: () => void
  onExport?: (format: string) => void
}

type PreviewTheme = "professional" | "modern" | "creative" | "minimal"
type PreviewLayout = "single-column" | "two-column" | "compact"

export function LivePreviewPanel({
  content,
  isFullscreen = false,
  onToggleFullscreen,
  onExport,
}: LivePreviewPanelProps) {
  const [theme, setTheme] = useState<PreviewTheme>("professional")
  const [layout, setLayout] = useState<PreviewLayout>("single-column")
  const [fontSize, setFontSize] = useState("medium")
  const [showLineNumbers, setShowLineNumbers] = useState(false)

  const getThemeStyles = (theme: PreviewTheme) => {
    switch (theme) {
      case "professional":
        return {
          background: "bg-white",
          text: "text-gray-900",
          heading: "text-blue-900 font-bold",
          accent: "border-blue-200",
          section: "border-b border-gray-200",
        }
      case "modern":
        return {
          background: "bg-gray-50",
          text: "text-gray-800",
          heading: "text-emerald-700 font-semibold",
          accent: "border-emerald-200",
          section: "border-b border-gray-300",
        }
      case "creative":
        return {
          background: "bg-gradient-to-br from-purple-50 to-pink-50",
          text: "text-gray-900",
          heading: "text-purple-700 font-bold",
          accent: "border-purple-200",
          section: "border-b border-purple-200",
        }
      case "minimal":
        return {
          background: "bg-white",
          text: "text-black",
          heading: "text-black font-medium",
          accent: "border-gray-400",
          section: "border-b border-black",
        }
      default:
        return {
          background: "bg-white",
          text: "text-gray-900",
          heading: "text-blue-900 font-bold",
          accent: "border-blue-200",
          section: "border-b border-gray-200",
        }
    }
  }

  const getFontSizeClass = (size: string) => {
    switch (size) {
      case "small":
        return "text-sm"
      case "large":
        return "text-lg"
      default:
        return "text-base"
    }
  }

  const getLayoutClass = (layout: PreviewLayout) => {
    switch (layout) {
      case "two-column":
        return "grid grid-cols-2 gap-6"
      case "compact":
        return "space-y-2"
      default:
        return "space-y-4"
    }
  }

  const renderPreview = () => {
    if (!content) {
      return (
        <div className="text-center text-muted-foreground py-12">
          <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Your resume preview will appear here...</p>
          <p className="text-sm mt-2">Start typing in the editor to see the live preview.</p>
        </div>
      )
    }

    const styles = getThemeStyles(theme)
    const lines = content.split("\n")
    const sections: { title: string; content: string[] }[] = []
    let currentSection: { title: string; content: string[] } | null = null

    // Parse content into sections
    lines.forEach((line, index) => {
      const trimmedLine = line.trim()

      // Check if line is a section header (all caps or specific patterns)
      if (
        trimmedLine.toUpperCase() === trimmedLine &&
        trimmedLine.length > 0 &&
        !trimmedLine.includes("@") &&
        !trimmedLine.includes("•")
      ) {
        if (currentSection) {
          sections.push(currentSection)
        }
        currentSection = { title: trimmedLine, content: [] }
      } else if (currentSection && trimmedLine) {
        currentSection.content.push(line)
      } else if (!currentSection && trimmedLine) {
        // Content before first section (like name, contact info)
        if (!sections.find((s) => s.title === "HEADER")) {
          sections.unshift({ title: "HEADER", content: [line] })
        } else {
          sections[0].content.push(line)
        }
      }
    })

    if (currentSection) {
      sections.push(currentSection)
    }

    return (
      <div className={`${styles.background} ${styles.text} ${getFontSizeClass(fontSize)} p-8 min-h-full`}>
        <div className={`max-w-4xl mx-auto ${getLayoutClass(layout)}`}>
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="space-y-3">
              {section.title !== "HEADER" ? (
                <h2 className={`${styles.heading} ${styles.section} pb-2 mb-3 text-lg tracking-wide`}>
                  {section.title}
                </h2>
              ) : (
                <div className="text-center mb-6">
                  {section.content.map((line, lineIndex) => {
                    if (lineIndex === 0) {
                      return (
                        <h1 key={lineIndex} className={`${styles.heading} text-3xl mb-2`}>
                          {line}
                        </h1>
                      )
                    }
                    if (line.includes("@") || line.includes("(") || line.includes("|")) {
                      return (
                        <p key={lineIndex} className="text-muted-foreground mb-1">
                          {line}
                        </p>
                      )
                    }
                    return (
                      <p key={lineIndex} className={`${styles.heading} text-xl mb-2`}>
                        {line}
                      </p>
                    )
                  })}
                </div>
              )}

              {section.title !== "HEADER" && (
                <div className="space-y-2">
                  {section.content.map((line, lineIndex) => {
                    const trimmedLine = line.trim()

                    if (!trimmedLine) {
                      return <br key={lineIndex} />
                    }

                    // Job titles or company names (lines with dates or company indicators)
                    if (
                      trimmedLine.includes("(") &&
                      trimmedLine.includes(")") &&
                      (trimmedLine.includes("20") || trimmedLine.includes("Present"))
                    ) {
                      return (
                        <div key={lineIndex} className="flex justify-between items-start mb-2">
                          <h3 className={`${styles.heading} text-lg`}>{trimmedLine.split("(")[0].trim()}</h3>
                          <span className="text-muted-foreground text-sm">{trimmedLine.match(/$$(.*?)$$/)?.[1]}</span>
                        </div>
                      )
                    }

                    // Bullet points
                    if (trimmedLine.startsWith("•") || trimmedLine.startsWith("-")) {
                      return (
                        <div key={lineIndex} className="flex items-start gap-2 ml-4">
                          <span className={`${styles.heading} mt-1`}>•</span>
                          <p className="leading-relaxed">{trimmedLine.substring(1).trim()}</p>
                        </div>
                      )
                    }

                    // Education or other entries
                    if (section.title === "EDUCATION" && !trimmedLine.startsWith("•")) {
                      return (
                        <div key={lineIndex} className="mb-2">
                          <h3 className={`${styles.heading}`}>{trimmedLine}</h3>
                        </div>
                      )
                    }

                    // Skills section - display as tags
                    if (section.title === "SKILLS") {
                      const skills = trimmedLine
                        .split(",")
                        .map((skill) => skill.trim())
                        .filter(Boolean)
                      return (
                        <div key={lineIndex} className="flex flex-wrap gap-2">
                          {skills.map((skill, skillIndex) => (
                            <Badge key={skillIndex} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )
                    }

                    // Regular content
                    return (
                      <p key={lineIndex} className="leading-relaxed">
                        {trimmedLine}
                      </p>
                    )
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <Card className={isFullscreen ? "fixed inset-0 z-50 rounded-none" : ""}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Live Preview
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onToggleFullscreen}>
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </Button>
          </div>
        </div>
        <CardDescription className="text-xs">Real-time preview of your resume</CardDescription>
      </CardHeader>

      {/* Preview Controls */}
      <div className="px-6 pb-3">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Palette className="h-3 w-3" />
            <Select value={theme} onValueChange={(value: PreviewTheme) => setTheme(value)}>
              <SelectTrigger className="w-24 h-6">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="creative">Creative</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Layout className="h-3 w-3" />
            <Select value={layout} onValueChange={(value: PreviewLayout) => setLayout(value)}>
              <SelectTrigger className="w-24 h-6">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="single-column">Single</SelectItem>
                <SelectItem value="two-column">Two Column</SelectItem>
                <SelectItem value="compact">Compact</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Type className="h-3 w-3" />
            <Select value={fontSize} onValueChange={setFontSize}>
              <SelectTrigger className="w-20 h-6">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="small">Small</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="large">Large</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator orientation="vertical" className="h-4" />

          <Button variant="ghost" size="sm" className="h-6 px-2" onClick={() => onExport?.("pdf")}>
            <Download className="h-3 w-3 mr-1" />
            PDF
          </Button>

          <Button variant="ghost" size="sm" className="h-6 px-2" onClick={() => window.print()}>
            <Printer className="h-3 w-3 mr-1" />
            Print
          </Button>
        </div>
      </div>

      <Separator />

      <CardContent className="p-0">
        <ScrollArea className={isFullscreen ? "h-[calc(100vh-120px)]" : "h-96"}>{renderPreview()}</ScrollArea>
      </CardContent>
    </Card>
  )
}

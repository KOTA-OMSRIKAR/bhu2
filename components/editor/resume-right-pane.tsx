"use client"

import React from 'react'
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { 
  Sparkles, 
  AlertCircle, 
  Download, 
  FileText,
  Loader2
} from "lucide-react"
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

interface AISuggestion {
  title: string
  description: string
  suggestion: string
  type: "content" | "formatting" | "structure"
}

interface ResumeRightPaneProps {
  aiSuggestions: AISuggestion[]
  content: string
  onApplySuggestion: (suggestion: string, type: string) => void
  previewRef?: React.RefObject<HTMLDivElement>
}

export function ResumeRightPane({ 
  aiSuggestions, 
  content, 
  onApplySuggestion,
  previewRef 
}: ResumeRightPaneProps) {
  const [isExporting, setIsExporting] = React.useState(false)

  const exportAsPDF = async () => {
    setIsExporting(true)
    try {
      if (previewRef?.current) {
        // Method 1: Export from preview element (if available)
        const canvas = await html2canvas(previewRef.current, {
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        })
        
        const imgData = canvas.toDataURL('image/png')
        const pdf = new jsPDF('p', 'mm', 'a4')
        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = pdf.internal.pageSize.getHeight()
        const imgWidth = canvas.width
        const imgHeight = canvas.height
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
        const imgX = (pdfWidth - imgWidth * ratio) / 2
        const imgY = 30
        
        pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio)
        pdf.save('resume.pdf')
      } else {
        // Method 2: Create PDF from text content
        const pdf = new jsPDF('p', 'mm', 'a4')
        const pageWidth = pdf.internal.pageSize.getWidth()
        const pageHeight = pdf.internal.pageSize.getHeight()
        const margin = 20
        const maxWidth = pageWidth - 2 * margin
        
        pdf.setFont('helvetica', 'normal')
        pdf.setFontSize(12)
        
        // Split content into lines and handle page breaks
        const lines = pdf.splitTextToSize(content || 'No content to export', maxWidth)
        let y = margin + 10
        
        lines.forEach((line: string) => {
          if (y > pageHeight - margin) {
            pdf.addPage()
            y = margin + 10
          }
          pdf.text(line, margin, y)
          y += 7
        })
        
        pdf.save('resume.pdf')
      }
      
      console.log('PDF exported successfully')
    } catch (error) {
      console.error('Error exporting PDF:', error)
      alert('Failed to export PDF. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  const exportAsWord = () => {
    const blob = new Blob([content || 'No content to export'], { 
      type: 'application/msword' 
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'resume.doc'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportAsText = () => {
    const blob = new Blob([content || 'No content to export'], { 
      type: 'text/plain' 
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'resume.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="w-96 bg-white/5 backdrop-blur-sm m-4 rounded-2xl shadow-2xl border border-white/10 overflow-auto">
      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-white/10 to-white/5 rounded-t-2xl">
        <h2 className="text-xl font-bold text-white flex items-center gap-3">
          <div className="p-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          AI Suggestions
        </h2>
        <p className="text-purple-100 text-sm mt-2">Enhance your resume with AI-powered recommendations</p>
      </div>
      
      <div className="p-6 space-y-4">
        {aiSuggestions.map((suggestion, index) => (
          <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-1.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg flex-shrink-0">
                <AlertCircle className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-white text-sm mb-1">{suggestion.title}</h4>
                <p className="text-purple-100 text-xs leading-relaxed">{suggestion.description}</p>
              </div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 mb-3 border border-white/10">
              <p className="text-xs text-white/90 leading-relaxed">{suggestion.suggestion}</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
              onClick={() => onApplySuggestion(suggestion.suggestion, suggestion.type)}
            >
              <Sparkles className="h-3 w-3 mr-2" />
              Apply Suggestion
            </Button>
          </div>
        ))}
        
        <Separator className="bg-white/20 my-6" />
        
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
              <Download className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Export Resume</h3>
              <p className="text-purple-100 text-sm">Download your resume in various formats</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
              onClick={exportAsPDF}
              disabled={isExporting}
            >
              {isExporting ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <FileText className="h-4 w-4 mr-2" />
              )}
              Export as PDF
            </Button>
            
            <Button
              variant="outline"
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
              onClick={exportAsWord}
            >
              <FileText className="h-4 w-4 mr-2" />
              Export as Word
            </Button>
            
            <Button
              variant="outline"
              className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white border-0 shadow-lg transition-all duration-300 transform hover:scale-105"
              onClick={exportAsText}
            >
              <FileText className="h-4 w-4 mr-2" />
              Export as Text
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

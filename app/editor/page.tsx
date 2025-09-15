"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Navigation } from "@/components/layout/navigation"
import { ResumeEditor } from "@/components/editor/resume-editor"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function EditorPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [isDemoMode, setIsDemoMode] = useState(true) // Default to demo mode for better preview experience

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const isDemo = urlParams.get("demo") === "true" || !user
    setIsDemoMode(isDemo)

    // Only redirect if explicitly not in demo mode and no user
    if (!loading && !user && urlParams.get("demo") === "false") {
      router.push("/")
    }
  }, [user, loading, router])

  if (loading && !isDemoMode) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <Navigation />
      <ResumeEditor isDemoMode={isDemoMode} />
    </div>
  )
}

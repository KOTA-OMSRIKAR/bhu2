"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { useAuth } from "@/components/auth/auth-provider"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, FileText } from "lucide-react"
import Link from "next/link"

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login")
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <FileText className="h-5 w-5" />
              </div>
              AI Resume Tailor
            </Link>

            <Button variant="ghost" asChild>
              <Link href="/" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-4 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">{mode === "login" ? "Welcome Back" : "Get Started"}</h1>
            <p className="text-muted-foreground">
              {mode === "login"
                ? "Sign in to your account to continue optimizing your resume"
                : "Create your account to start building better resumes with AI"}
            </p>
          </div>

          <Card className="p-6">
            {mode === "login" ? (
              <LoginForm onToggleMode={() => setMode("register")} />
            ) : (
              <RegisterForm onToggleMode={() => setMode("login")} />
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

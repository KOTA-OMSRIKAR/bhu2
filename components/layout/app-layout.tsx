"use client"
import { useAuth } from "@/components/auth/auth-provider"
import type React from "react"

import { Navigation } from "@/components/layout/navigation"
import { usePathname } from "next/navigation"

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user } = useAuth()
  const pathname = usePathname()

  const publicRoutes = ["/", "/auth", "/demo"]
  const isPublicRoute = publicRoutes.includes(pathname)

  const showNavigation = user && !isPublicRoute

  return (
    <>
      {showNavigation && <Navigation />}
      <main className={showNavigation ? "pt-0" : ""}>{children}</main>
    </>
  )
}

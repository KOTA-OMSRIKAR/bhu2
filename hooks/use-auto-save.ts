"use client"

import { useEffect, useRef, useCallback } from "react"

interface UseAutoSaveOptions {
  delay?: number
  onSave: (content: string) => Promise<void>
  enabled?: boolean
}

export function useAutoSave(content: string, options: UseAutoSaveOptions) {
  const { delay = 30000, onSave, enabled = true } = options
  const timeoutRef = useRef<NodeJS.Timeout>()
  const lastSavedContentRef = useRef(content)
  const isSavingRef = useRef(false)

  const save = useCallback(async () => {
    if (isSavingRef.current || content === lastSavedContentRef.current) {
      return
    }

    isSavingRef.current = true
    try {
      await onSave(content)
      lastSavedContentRef.current = content
    } catch (error) {
      console.error("Auto-save failed:", error)
    } finally {
      isSavingRef.current = false
    }
  }, [content, onSave])

  useEffect(() => {
    if (!enabled || content === lastSavedContentRef.current) {
      return
    }

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set new timeout
    timeoutRef.current = setTimeout(save, delay)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [content, delay, enabled, save])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return {
    save: () => save(),
    isSaving: isSavingRef.current,
    lastSavedContent: lastSavedContentRef.current,
  }
}

import { useState, useCallback } from 'react'

interface N8NWebhookData {
  prompt?: string
  email?: string
  resumeContent?: string
  timestamp?: string
  source?: string
  [key: string]: any
}

interface N8NWebhookResponse {
  success: boolean
  data?: any
  message?: string
}

interface UseN8NWebhookReturn {
  sendToN8N: (data: N8NWebhookData) => Promise<N8NWebhookResponse>
  isLoading: boolean
  error: string | null
  clearError: () => void
}

const N8N_WEBHOOK_URL = "https://y22cs13.app.n8n.cloud/webhook/3668ff9f-5535-4790-af42-6fa99209a8e2"

export function useN8NWebhook(): UseN8NWebhookReturn {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  const sendToN8N = useCallback(async (data: N8NWebhookData): Promise<N8NWebhookResponse> => {
    setIsLoading(true)
    setError(null)

    try {
      // Add default metadata
      const webhookData = {
        ...data,
        timestamp: data.timestamp || new Date().toISOString(),
        source: data.source || "resume-app"
      }

      console.log('[N8N Hook] Sending data to webhook:', webhookData)

      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(webhookData)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`)
      }

      const responseData = await response.json()
      console.log('[N8N Hook] Webhook response:', responseData)

      return {
        success: true,
        data: responseData,
        message: "Data sent successfully to N8N webhook"
      }

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      console.error('[N8N Hook] Webhook error:', err)
      
      setError(errorMessage)
      
      return {
        success: false,
        message: errorMessage
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    sendToN8N,
    isLoading,
    error,
    clearError
  }
}

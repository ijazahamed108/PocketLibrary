'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExclamationTriangleIcon, ClockIcon } from '@heroicons/react/24/outline'

interface SessionTimeoutModalProps {
  onContinue: () => void
  onTimeout: () => void
}

export function SessionTimeoutModal({ onContinue, onTimeout }: SessionTimeoutModalProps) {
  const [countdown, setCountdown] = useState(60) // 60 seconds countdown

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onTimeout()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [onTimeout])

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[60]">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 p-3 bg-yellow-100 rounded-full">
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
          </div>
          <CardTitle className="text-xl font-bold text-gray-900">
            Session Timeout Warning
          </CardTitle>
        </CardHeader>
        
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Your session will expire due to inactivity. You will be automatically logged out in:
          </p>
          
          <div className="flex items-center justify-center space-x-2 text-2xl font-bold text-red-600">
            <ClockIcon className="h-6 w-6" />
            <span>{countdown} seconds</span>
          </div>
          
          <p className="text-sm text-gray-500">
            Click "Continue" to extend your session, or you will be logged out automatically.
          </p>
          
          <div className="flex gap-3 pt-4">
            <Button
              onClick={onTimeout}
              variant="outline"
              className="flex-1"
            >
              Logout Now
            </Button>
            <Button
              onClick={onContinue}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Continue Session
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
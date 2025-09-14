'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { XMarkIcon, ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline'
import { SessionTimeoutModal } from './SessionTimeoutModal'

interface PDFViewerProps {
  pdfUrl: string
  bookTitle: string
  onClose: () => void
}

export function PDFViewer({ pdfUrl, bookTitle, onClose }: PDFViewerProps) {
  const { data: session } = useSession()
  const [showTimeoutModal, setShowTimeoutModal] = useState(false)
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null)
  const [warningTimeoutId, setWarningTimeoutId] = useState<NodeJS.Timeout | null>(null)

  // Session timeout management
  const INACTIVITY_TIME = 15 * 60 * 1000 // 15 minutes
  const WARNING_TIME = 14 * 60 * 1000 // 14 minutes (1 minute warning)

  const resetTimeout = () => {
    if (timeoutId) clearTimeout(timeoutId)
    if (warningTimeoutId) clearTimeout(warningTimeoutId)

    // Set warning timeout (1 minute before session ends)
    const newWarningTimeout = setTimeout(() => {
      setShowTimeoutModal(true)
    }, WARNING_TIME)

    // Set session timeout
    const newTimeout = setTimeout(() => {
      handleSessionTimeout()
    }, INACTIVITY_TIME)

    setWarningTimeoutId(newWarningTimeout)
    setTimeoutId(newTimeout)
  }

  const handleSessionTimeout = () => {
    setShowTimeoutModal(false)
    onClose()
    // Force logout
    window.location.href = '/api/auth/signout'
  }

  const handleContinueSession = () => {
    setShowTimeoutModal(false)
    resetTimeout()
  }

  useEffect(() => {
    if (!session) {
      onClose()
      return
    }

    resetTimeout()

    // Activity listeners
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click']
    
    const resetTimeoutHandler = () => {
      if (!showTimeoutModal) {
        resetTimeout()
      }
    }

    events.forEach(event => {
      document.addEventListener(event, resetTimeoutHandler, true)
    })

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      if (warningTimeoutId) clearTimeout(warningTimeoutId)
      events.forEach(event => {
        document.removeEventListener(event, resetTimeoutHandler, true)
      })
    }
  }, [session, showTimeoutModal])

  if (!session) {
    return null
  }

  return (
    <>
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold truncate">{bookTitle}</h1>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <span>Session: {session.user.name}</span>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 bg-gray-100">
          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
            className="w-full h-full border-none"
            title={bookTitle}
          />
        </div>
      </div>

      {/* Session Timeout Modal */}
      {showTimeoutModal && (
        <SessionTimeoutModal
          onContinue={handleContinueSession}
          onTimeout={handleSessionTimeout}
        />
      )}
    </>
  )
}
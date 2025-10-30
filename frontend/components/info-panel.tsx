"use client"

import { Button } from "@/components/ui/button"
import { Volume2 } from "lucide-react"
import { useState } from "react"

interface InfoPanelProps {
  objectName: string
  objectSummary: string
  onReadAloud: (text: string) => void
}

export default function InfoPanel({ objectName, objectSummary, onReadAloud }: InfoPanelProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)

  const handleReadAloud = () => {
    if (objectSummary) {
      setIsSpeaking(true)
      onReadAloud(`${objectName}. ${objectSummary}`)
      setTimeout(() => setIsSpeaking(false), 3000)
    }
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-md h-full flex flex-col">
      {/* Object Name */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Detected Object</p>
        <h2 className="text-2xl font-bold text-foreground mt-2 text-balance">
          {objectName || "Waiting for detection..."}
        </h2>
      </div>

      {/* Object Summary */}
      <div className="flex-1 mb-6">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Description</p>
        <div className="bg-muted/30 rounded-lg p-4 min-h-24 flex items-center">
          <p className="text-foreground/80 text-sm leading-relaxed">
            {objectSummary || "Point your camera at an object to see its description."}
          </p>
        </div>
      </div>

      {/* Read Aloud Button */}
      <Button onClick={handleReadAloud} disabled={!objectSummary || isSpeaking} className="w-full gap-2" size="lg">
        <Volume2 className="w-4 h-4" />
        {isSpeaking ? "Reading..." : "Read Aloud"}
      </Button>

      {/* Accessibility Note */}
      <p className="text-xs text-muted-foreground mt-4 text-center">Uses Web Speech API for voice guidance</p>
    </div>
  )
}

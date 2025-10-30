"use client"

import { Button } from "@/components/ui/button"
import { Play, Square } from "lucide-react"

interface ControlPanelProps {
  isRunning: boolean
  status: string
  onStart: () => void
  onStop: () => void
}

export default function ControlPanel({ isRunning, status, onStart, onStop }: ControlPanelProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-md">
      {/* Status Message */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</p>
        <p className="text-lg font-medium text-foreground mt-2">{status}</p>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-3 flex-col sm:flex-row">
        <Button onClick={onStart} disabled={isRunning} className="flex-1 gap-2" size="lg">
          <Play className="w-4 h-4" />
          Start Camera
        </Button>
        <Button
          onClick={onStop}
          disabled={!isRunning}
          variant="outline"
          className="flex-1 gap-2 bg-transparent"
          size="lg"
        >
          <Square className="w-4 h-4" />
          Stop
        </Button>
      </div>

      {/* Accessibility Info */}
      <p className="text-xs text-muted-foreground mt-4">
        Press <kbd className="px-2 py-1 bg-muted rounded text-foreground">Space</kbd> to toggle camera
      </p>
    </div>
  )
}

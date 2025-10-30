"use client"

import type { RefObject } from "react"

interface CameraFeedProps {
  videoRef: RefObject<HTMLVideoElement>
  canvasRef: RefObject<HTMLCanvasElement>
}

export default function CameraFeed({ videoRef, canvasRef }: CameraFeedProps) {
  return (
    <div className="relative w-full bg-black rounded-lg overflow-hidden shadow-lg">
      {/* Video Element */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-auto aspect-video object-cover"
        aria-label="Camera feed"
      />

      {/* Detection Overlay Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />

      {/* Placeholder Message */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm pointer-events-none">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
          <p className="text-foreground/60 text-sm">Click "Start Camera" to begin</p>
        </div>
      </div>
    </div>
  )
}

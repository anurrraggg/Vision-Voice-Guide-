"use client"

import { useEffect, useRef, useState } from "react"
import CameraFeed from "@/components/camera-feed"
import ControlPanel from "@/components/control-panel"
import InfoPanel from "@/components/info-panel"

export default function Home() {
  const [isRunning, setIsRunning] = useState(false)
  const [status, setStatus] = useState("Ready to start")
  const [objectName, setObjectName] = useState("")
  const [objectSummary, setObjectSummary] = useState("")
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleStartCamera = async () => {
    try {
      setStatus("Initializing camera...")
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setIsRunning(true)
        setStatus("Point your camera at an object")
      }
    } catch (error) {
      setStatus("Camera access denied")
      console.error("Camera error:", error)
    }
  }

  const handleStopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
      tracks.forEach((track) => track.stop())
      setIsRunning(false)
      setStatus("Camera stopped")
      setObjectName("")
      setObjectSummary("")
    }
  }

  const handleReadAloud = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1
      window.speechSynthesis.speak(utterance)
    }
  }

  // Simulate object detection (placeholder for ML model integration)
  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      // This is where you'd integrate your ML model
      // For now, we'll simulate detection
      const objects = [
        { name: "Coffee Cup", summary: "A ceramic coffee cup with hot beverage inside." },
        { name: "Laptop", summary: "A portable computer device used for work and computing." },
        { name: "Plant", summary: "A green potted plant for indoor decoration." },
      ]

      const randomObject = objects[Math.floor(Math.random() * objects.length)]
      setObjectName(randomObject.name)
      setObjectSummary(randomObject.summary)
      setStatus("Object detected")
    }, 5000)

    return () => clearInterval(interval)
  }, [isRunning])

  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold text-balance">Vision Voice Guide</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time object recognition with voice guidance</p>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
        {/* Camera Section */}
        <div className="flex-1 flex flex-col gap-4">
          <CameraFeed videoRef={videoRef} canvasRef={canvasRef} />
          <ControlPanel isRunning={isRunning} status={status} onStart={handleStartCamera} onStop={handleStopCamera} />
        </div>

        {/* Info Panel */}
        <div className="w-full lg:w-80">
          <InfoPanel objectName={objectName} objectSummary={objectSummary} onReadAloud={handleReadAloud} />
        </div>
      </div>
    </main>
  )
}

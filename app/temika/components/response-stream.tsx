"use client"

import { useEffect, useState, useRef } from "react"
import { Bot } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface ResponseStreamProps {
  steps: string[]
  isComplete: boolean
  className?: string
  onComplete?: () => void
}

export function ResponseStream({ steps, isComplete, className, onComplete }: ResponseStreamProps) {
  const [visibleSteps, setVisibleSteps] = useState<string[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const streamRef = useRef<HTMLDivElement>(null)

  // Typing effect for each step
  useEffect(() => {
    if (currentStep >= steps.length) return

    const step = steps[currentStep]

    if (currentIndex < step.length) {
      const timeout = setTimeout(
        () => {
          setCurrentText(step.substring(0, currentIndex + 1))
          setCurrentIndex(currentIndex + 1)
        },
        20 + Math.random() * 30,
      ) // Random typing speed for more natural effect

      return () => clearTimeout(timeout)
    } else {
      // Move to next step after a pause
      const timeout = setTimeout(() => {
        setVisibleSteps((prev) => [...prev, currentText])
        setCurrentStep(currentStep + 1)
        setCurrentText("")
        setCurrentIndex(0)

        // Scroll to bottom
        if (streamRef.current) {
          streamRef.current.scrollTop = streamRef.current.scrollHeight
        }

        // Call onComplete when all steps are done
        if (currentStep === steps.length - 1 && onComplete) {
          onComplete()
        }
      }, 500)

      return () => clearTimeout(timeout)
    }
  }, [currentStep, currentIndex, steps, currentText, onComplete])

  return (
    <div ref={streamRef} className={cn("p-4 bg-gray-700/50 rounded-lg max-h-[300px] overflow-y-auto", className)}>
      <h3 className="text-sm font-medium text-white mb-2 flex items-center">
        <Bot className="h-4 w-4 mr-2 text-pink-500" />
        AI Reasoning
      </h3>
      <div className="space-y-2">
        {visibleSteps.map((step, index) => (
          <div key={index} className="text-sm text-gray-300">
            {step}
          </div>
        ))}
        {currentText && (
          <div className="text-sm text-gray-300">
            {currentText}
            <span className="animate-pulse">▌</span>
          </div>
        )}
        {!isComplete && (
          <div className="flex items-center gap-2 mt-2">
            <Progress value={Math.min(100, (visibleSteps.length / steps.length) * 100)} className="h-1 flex-1" />
            <span className="text-xs text-gray-400">
              {Math.min(100, Math.round((visibleSteps.length / steps.length) * 100))}%
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

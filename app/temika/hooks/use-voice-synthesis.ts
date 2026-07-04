"use client"

import { useState, useRef, useCallback } from "react"

export function useVoiceSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // In a real implementation, this would call the Eleven Labs API
  const speak = useCallback(
    async (text: string) => {
      if (isSpeaking) {
        stopSpeaking()
      }

      setIsSpeaking(true)

      try {
        // Simulate Eleven Labs API call
        console.log("Sending to Eleven Labs API:", text)

        // For demo purposes, we'll use the browser's built-in speech synthesis
        if ("speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(text)
          utterance.rate = 1.0
          utterance.pitch = 1.0
          utterance.volume = 1.0

          utterance.onend = () => {
            setIsSpeaking(false)
          }

          window.speechSynthesis.speak(utterance)
        } else {
          // Fallback for browsers without speech synthesis
          console.log("Speech synthesis not supported in this browser")
          setTimeout(() => setIsSpeaking(false), 2000)
        }
      } catch (error) {
        console.error("Error with voice synthesis:", error)
        setIsSpeaking(false)
      }
    },
    [isSpeaking],
  )

  const stopSpeaking = useCallback(() => {
    if (isSpeaking) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel()
      }

      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }

      setIsSpeaking(false)
    }
  }, [isSpeaking])

  return {
    speak,
    stopSpeaking,
    isSpeaking,
  }
}

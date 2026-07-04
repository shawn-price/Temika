"use client"

import { useState } from "react"
import { Headphones, Play, Square, Volume2 } from "lucide-react"
import PageLayout from "../components/page-layout"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { useVoiceSynthesis } from "../hooks/use-voice-synthesis"

interface VoicePageProps {
  onClose?: () => void
}

export default function VoicePage({ onClose }: VoicePageProps) {
  const [selectedVoice, setSelectedVoice] = useState("nova")
  const [sampleText, setSampleText] = useState("Hello, I'm Temika, your AI assistant. How can I help you today?")
  const [speed, setSpeed] = useState(1)
  const { speak, stopSpeaking, isSpeaking } = useVoiceSynthesis()

  const handlePlaySample = () => {
    speak(sampleText)
  }

  return (
    <PageLayout title="Voice Synthesis" icon={<Headphones className="h-5 w-5 text-pink-500" />} onClose={onClose}>
      <div className="space-y-6">
        <p className="text-gray-300">
          Configure voice synthesis settings using Eleven Labs integration. Test different voices and adjust speech
          parameters.
        </p>

        <Card className="bg-gray-700 border-gray-600">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Voice</label>
              <Select value={selectedVoice} onValueChange={setSelectedVoice}>
                <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                  <SelectValue placeholder="Select voice" />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600 text-white">
                  <SelectItem value="nova">Nova (Female)</SelectItem>
                  <SelectItem value="echo">Echo (Male)</SelectItem>
                  <SelectItem value="onyx">Onyx (Male)</SelectItem>
                  <SelectItem value="shimmer">Shimmer (Female)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-white">Speech Rate: {speed.toFixed(1)}x</label>
              </div>
              <Slider
                min={0.5}
                max={2}
                step={0.1}
                value={[speed]}
                onValueChange={(value) => setSpeed(value[0])}
                className="bg-gray-800"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Sample Text</label>
              <textarea
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-md p-2 text-white min-h-[100px]"
              />
            </div>

            <div className="flex items-center gap-4">
              <Button
                onClick={handlePlaySample}
                disabled={isSpeaking}
                className="bg-pink-600 hover:bg-pink-700 rounded-full"
              >
                <Play className="h-4 w-4 mr-2" />
                Play Sample
              </Button>

              <Button onClick={stopSpeaking} disabled={!isSpeaking} variant="outline" className="rounded-full">
                <Square className="h-4 w-4 mr-2" />
                Stop
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <Card className="bg-gray-700 border-gray-600">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Volume2 className="h-5 w-5 text-pink-500" />
                <div>
                  <h3 className="text-white font-medium">Voice Cloning</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Create custom voices by uploading audio samples for voice cloning.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-700 border-gray-600">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Headphones className="h-5 w-5 text-pink-500" />
                <div>
                  <h3 className="text-white font-medium">Voice Settings</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    Advanced settings for voice stability, clarity, and emotion.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  )
}

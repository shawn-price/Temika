"use client"

import { useState } from "react"
import { Bot, Zap, Cpu } from "lucide-react"
import PageLayout from "../components/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LLMPageProps {
  onClose?: () => void
}

export function LLMPage({ onClose }: LLMPageProps) {
  const [selectedModel, setSelectedModel] = useState("gpt-4o")
  const [temperature, setTemperature] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(2048)
  const [streamingEnabled, setStreamingEnabled] = useState(true)

  return (
    <PageLayout title="LLM Configuration" icon={<Bot className="h-5 w-5 text-pink-500" />} onClose={onClose}>
      <div className="space-y-6">
        <p className="text-gray-300">
          Configure language model settings, including model selection, parameters, and API connections.
        </p>

        <Tabs defaultValue="models">
          <TabsList className="bg-gray-700">
            <TabsTrigger value="models">Models</TabsTrigger>
            <TabsTrigger value="parameters">Parameters</TabsTrigger>
            <TabsTrigger value="api">API Keys</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          <TabsContent value="models" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Model Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="model">Language Model</Label>
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger id="model" className="bg-gray-800 border-gray-600 text-white">
                        <SelectValue placeholder="Select model" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600 text-white">
                        <SelectItem value="gpt-4o">GPT-4o</SelectItem>
                        <SelectItem value="gpt-4">GPT-4</SelectItem>
                        <SelectItem value="claude-3-opus">Claude 3 Opus</SelectItem>
                        <SelectItem value="claude-3-sonnet">Claude 3 Sonnet</SelectItem>
                        <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                        <SelectItem value="llama-3">Llama 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid gap-4 grid-cols-1 md:grid-cols-2 mt-4">
                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Bot className="h-5 w-5 text-pink-500" />
                          <div>
                            <h3 className="text-white font-medium">GPT-4o</h3>
                            <p className="text-xs text-gray-400 mt-1">OpenAI's most advanced multimodal model</p>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-400">Context</p>
                            <p className="text-white">128K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Input</p>
                            <p className="text-white">$0.01 / 1K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Output</p>
                            <p className="text-white">$0.03 / 1K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Updated</p>
                            <p className="text-white">April 2023</p>
                          </div>
                        </div>
                        <Button className="w-full mt-3 rounded-full bg-pink-600 hover:bg-pink-700">Select</Button>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <Bot className="h-5 w-5 text-blue-500" />
                          <div>
                            <h3 className="text-white font-medium">Claude 3 Opus</h3>
                            <p className="text-xs text-gray-400 mt-1">Anthropic's most capable model</p>
                          </div>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <p className="text-gray-400">Context</p>
                            <p className="text-white">200K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Input</p>
                            <p className="text-white">$0.015 / 1K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Output</p>
                            <p className="text-white">$0.075 / 1K tokens</p>
                          </div>
                          <div>
                            <p className="text-gray-400">Updated</p>
                            <p className="text-white">March 2023</p>
                          </div>
                        </div>
                        <Button className="w-full mt-3 rounded-full" variant="outline">
                          Select
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="parameters" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Model Parameters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="temperature">Temperature: {temperature.toFixed(1)}</Label>
                    </div>
                    <Slider
                      id="temperature"
                      min={0}
                      max={1}
                      step={0.1}
                      value={[temperature]}
                      onValueChange={(value) => setTemperature(value[0])}
                      className="bg-gray-800"
                    />
                    <p className="text-xs text-gray-400">
                      Lower values produce more deterministic outputs, higher values produce more creative outputs.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="max-tokens">Max Tokens: {maxTokens}</Label>
                    </div>
                    <Slider
                      id="max-tokens"
                      min={256}
                      max={4096}
                      step={256}
                      value={[maxTokens]}
                      onValueChange={(value) => setMaxTokens(value[0])}
                      className="bg-gray-800"
                    />
                    <p className="text-xs text-gray-400">Maximum number of tokens to generate in the completion.</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="streaming" className="text-white">
                        Response Streaming
                      </Label>
                      <p className="text-xs text-gray-400">Stream tokens as they're generated</p>
                    </div>
                    <Switch id="streaming" checked={streamingEnabled} onCheckedChange={setStreamingEnabled} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="system-prompt" className="text-white">
                        System Prompt
                      </Label>
                      <p className="text-xs text-gray-400">Instructions for the AI assistant</p>
                    </div>
                  </div>
                  <textarea
                    id="system-prompt"
                    className="w-full bg-gray-800 border border-gray-600 rounded-md p-2 text-white min-h-[100px]"
                    defaultValue="You are Temika, a helpful AI assistant. You are knowledgeable, friendly, and always provide accurate information. If you don't know something, you'll admit it rather than making up an answer."
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">API Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="openai-key">OpenAI API Key</Label>
                    <Input
                      id="openai-key"
                      type="password"
                      placeholder="Enter API key"
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="anthropic-key">Anthropic API Key</Label>
                    <Input
                      id="anthropic-key"
                      type="password"
                      placeholder="Enter API key"
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="google-key">Google AI API Key</Label>
                    <Input
                      id="google-key"
                      type="password"
                      placeholder="Enter API key"
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>

                  <Button className="rounded-full bg-pink-600 hover:bg-pink-700">Save API Keys</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-pink-500" />
                        <h3 className="text-white font-medium">Response Time</h3>
                      </div>
                      <p className="text-2xl font-bold text-white mt-2">1.2s</p>
                      <p className="text-xs text-green-400">↓ 15% from last week</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Cpu className="h-4 w-4 text-pink-500" />
                        <h3 className="text-white font-medium">Token Usage</h3>
                      </div>
                      <p className="text-2xl font-bold text-white mt-2">24.5K</p>
                      <p className="text-xs text-gray-400">Last 7 days</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-gray-800 border-gray-700">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2">
                        <Bot className="h-4 w-4 text-pink-500" />
                        <h3 className="text-white font-medium">Requests</h3>
                      </div>
                      <p className="text-2xl font-bold text-white mt-2">342</p>
                      <p className="text-xs text-green-400">↑ 8% from last week</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-4 h-64 bg-gray-800 rounded-md flex items-center justify-center">
                  <p className="text-gray-400">Usage metrics visualization</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  )
}

export default LLMPage

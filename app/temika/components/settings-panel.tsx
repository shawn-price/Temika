"use client"

import { useState } from "react"
import { X, Bot, Database, Headphones, Layers, Users, Zap } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"

interface SettingsPanelProps {
  onClose: () => void
}

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [selectedModel, setSelectedModel] = useState("gpt-4o")
  const [temperature, setTemperature] = useState(0.7)
  const [ragEnabled, setRagEnabled] = useState(true)
  const [agentsEnabled, setAgentsEnabled] = useState(true)

  return (
    <Card className="w-full h-full bg-gray-800/95 border-none rounded-none overflow-auto">
      <CardHeader className="flex flex-row items-center justify-between sticky top-0 bg-gray-800 z-10">
        <CardTitle className="text-white">Settings</CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5 text-gray-400" />
        </Button>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="llm">
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="llm" className="data-[state=active]:bg-gray-700">
              <Bot className="h-4 w-4 mr-2" />
              LLM
            </TabsTrigger>
            <TabsTrigger value="voice" className="data-[state=active]:bg-gray-700">
              <Headphones className="h-4 w-4 mr-2" />
              Voice
            </TabsTrigger>
            <TabsTrigger value="rag" className="data-[state=active]:bg-gray-700">
              <Database className="h-4 w-4 mr-2" />
              RAG
            </TabsTrigger>
            <TabsTrigger value="agents" className="data-[state=active]:bg-gray-700">
              <Users className="h-4 w-4 mr-2" />
              Agents
            </TabsTrigger>
            <TabsTrigger value="tools" className="data-[state=active]:bg-gray-700">
              <Layers className="h-4 w-4 mr-2" />
              Tools
            </TabsTrigger>
          </TabsList>

          <TabsContent value="llm" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">Language Model Configuration</h3>

              <div className="space-y-2">
                <Label htmlFor="model">Language Model</Label>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger id="model" className="bg-gray-700 border-gray-600 text-white">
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
                  className="bg-gray-700"
                />
                <p className="text-xs text-gray-400">
                  Lower values produce more deterministic outputs, higher values produce more creative outputs.
                </p>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="streaming">Response Streaming</Label>
                <Switch id="streaming" defaultChecked />
              </div>

              <div className="space-y-2">
                <Label htmlFor="api-key">API Key</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter API key"
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="voice" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">Voice Synthesis Settings</h3>

              <div className="flex items-center justify-between">
                <Label htmlFor="voice-enabled">Enable Voice Output</Label>
                <Switch id="voice-enabled" checked={voiceEnabled} onCheckedChange={setVoiceEnabled} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="voice-model">Voice Model</Label>
                <Select disabled={!voiceEnabled} defaultValue="eleven-labs-nova">
                  <SelectTrigger id="voice-model" className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select voice model" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600 text-white">
                    <SelectItem value="eleven-labs-nova">Eleven Labs - Nova</SelectItem>
                    <SelectItem value="eleven-labs-echo">Eleven Labs - Echo</SelectItem>
                    <SelectItem value="eleven-labs-onyx">Eleven Labs - Onyx</SelectItem>
                    <SelectItem value="eleven-labs-shimmer">Eleven Labs - Shimmer</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="voice-speed">Speech Rate</Label>
                </div>
                <Slider
                  id="voice-speed"
                  min={0.5}
                  max={2}
                  step={0.1}
                  defaultValue={[1]}
                  disabled={!voiceEnabled}
                  className="bg-gray-700"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="eleven-labs-key">Eleven Labs API Key</Label>
                <Input
                  id="eleven-labs-key"
                  type="password"
                  placeholder="Enter Eleven Labs API key"
                  disabled={!voiceEnabled}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="rag" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">RAG Configuration</h3>

              <div className="flex items-center justify-between">
                <Label htmlFor="rag-enabled">Enable RAG</Label>
                <Switch id="rag-enabled" checked={ragEnabled} onCheckedChange={setRagEnabled} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="vector-db">Vector Database</Label>
                <Select defaultValue="weaviate">
                  <SelectTrigger id="vector-db" className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select vector database" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600 text-white">
                    <SelectItem value="weaviate">Weaviate</SelectItem>
                    <SelectItem value="pinecone">Pinecone</SelectItem>
                    <SelectItem value="qdrant">Qdrant</SelectItem>
                    <SelectItem value="milvus">Milvus</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="embedding-model">Embedding Model</Label>
                <Select defaultValue="openai-text-embedding-3-small">
                  <SelectTrigger id="embedding-model" className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select embedding model" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600 text-white">
                    <SelectItem value="openai-text-embedding-3-small">OpenAI Text Embedding 3 Small</SelectItem>
                    <SelectItem value="openai-text-embedding-3-large">OpenAI Text Embedding 3 Large</SelectItem>
                    <SelectItem value="cohere-embed-english">Cohere Embed English</SelectItem>
                    <SelectItem value="jina-embeddings">Jina Embeddings</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="api-key">Weaviate API Key</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter API key"
                  disabled={!ragEnabled}
                  className="bg-gray-700 border-gray-600 text-white"
                />
              </div>

              <Button variant="secondary" size="sm" disabled={!ragEnabled}>
                Test Connection
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="agents" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">Agent Frameworks</h3>

              <div className="flex items-center justify-between">
                <Label htmlFor="agents-enabled">Enable Agents</Label>
                <Switch id="agents-enabled" checked={agentsEnabled} onCheckedChange={setAgentsEnabled} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="agent-framework">Agent Framework</Label>
                <Select defaultValue="crewai" disabled={!agentsEnabled}>
                  <SelectTrigger id="agent-framework" className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue placeholder="Select agent framework" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600 text-white">
                    <SelectItem value="crewai">CrewAI</SelectItem>
                    <SelectItem value="autogen">AutoGen</SelectItem>
                    <SelectItem value="langchain">LangChain</SelectItem>
                    <SelectItem value="livekit">LiveKit</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Available Agents</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="researcher" disabled={!agentsEnabled} />
                    <Label htmlFor="researcher" className="text-gray-300">
                      Researcher
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="writer" disabled={!agentsEnabled} />
                    <Label htmlFor="writer" className="text-gray-300">
                      Writer
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="critic" disabled={!agentsEnabled} />
                    <Label htmlFor="critic" className="text-gray-300">
                      Critic
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="planner" disabled={!agentsEnabled} />
                    <Label htmlFor="planner" className="text-gray-300">
                      Planner
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="tools" className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-white">Tools & Integrations</h3>

              <div className="space-y-2">
                <Label>Enabled Tools</Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="web-search" defaultChecked />
                    <Label htmlFor="web-search" className="text-gray-300">
                      Web Search
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="web-scraper" defaultChecked />
                    <Label htmlFor="web-scraper" className="text-gray-300">
                      Web Scraper
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="image-gen" defaultChecked />
                    <Label htmlFor="image-gen" className="text-gray-300">
                      Image Generation
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="code-interpreter" defaultChecked />
                    <Label htmlFor="code-interpreter" className="text-gray-300">
                      Code Interpreter
                    </Label>
                  </div>
                </div>
              </div>

              <Separator className="bg-gray-700" />

              <div className="space-y-2">
                <Label>External Integrations</Label>
                <div className="grid gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                  >
                    <Zap className="mr-2 h-4 w-4 text-pink-400" />
                    Connect SearchGPT
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                  >
                    <Database className="mr-2 h-4 w-4 text-pink-400" />
                    Connect Database
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="justify-start bg-gray-700 border-gray-600 text-white hover:bg-gray-600"
                  >
                    <Bot className="mr-2 h-4 w-4 text-pink-400" />
                    Connect External AI Service
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

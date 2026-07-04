"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { User, Bot, Search, Mic, Volume2, VolumeX, Menu, ChevronRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
// Import the alternative grid background
import GridBackgroundAlternative from "./components/grid-background-alternative"
import SearchPanel from "./components/search-panel"
import SideNav from "./components/side-nav"
import { useVoiceSynthesis } from "./hooks/use-voice-synthesis"
import { cn } from "@/lib/utils"

// Import page components
import DocumentsPage from "./pages/documents-page"
import VoicePage from "./pages/voice-page"
import RAGPage from "./pages/rag-page"
import LLMPage from "./pages/llm-page"
import AgentsPage from "./pages/agents-page"

interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function TemikaPage() {
  const [message, setMessage] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState("chat")
  const [activePage, setActivePage] = useState<string | null>(null)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I'm Temika, your AI assistant. How can I help you today?",
      timestamp: new Date(),
    },
  ])
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { speak, isSpeaking, stopSpeaking } = useVoiceSynthesis()

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [chatMessages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      // Add user message
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        role: "user",
        content: message,
        timestamp: new Date(),
      }

      setChatMessages((prev) => [...prev, userMessage])
      setMessage("")
      setIsTyping(true)

      // Simulate AI response
      setTimeout(() => {
        const response = `I've processed your request about "${message}". Here's what I found...`
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
        }

        setChatMessages((prev) => [...prev, assistantMessage])
        setIsTyping(false)

        // Speak the response if audio is enabled
        if (audioEnabled) {
          speak(response)
        }
      }, 2000)
    }
  }

  const toggleAudio = () => {
    if (isSpeaking) {
      stopSpeaking()
    }
    setAudioEnabled(!audioEnabled)
  }

  // Handle navigation from sidebar
  const handleNavigation = (page: string) => {
    setActivePage(page)
    setActiveTab("page")
  }

  return (
    <div className="flex h-screen bg-gray-900 overflow-hidden">
      {/* Left Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-20 w-64 bg-gray-800 border-r border-gray-700 transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SideNav onNavigate={handleNavigation} />
      </div>

      {/* Toggle sidebar button */}
      <button
        className="fixed top-4 left-4 z-30 p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Main Content */}
      <div
        className={cn(
          "flex flex-col flex-1 transition-all duration-300 ease-in-out",
          sidebarOpen ? "ml-64" : "ml-0",
          rightSidebarOpen ? "mr-64" : "mr-0",
        )}
      >
        {/* Top search bar */}
        <div className="bg-gray-800 border-b border-gray-700 p-3 flex items-center">
          <div className="flex-1 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                type="search"
                placeholder="Search with SearchGPT..."
                className="w-full bg-gray-700 border-gray-600 text-white pl-10"
                onFocus={() => setShowSearch(true)}
              />
            </div>
          </div>
        </div>

        {/* Tabs for different sections */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="bg-gray-800 border-b border-gray-700 p-1 justify-start">
            <TabsTrigger value="chat" className="data-[state=active]:bg-gray-700">
              Chat
            </TabsTrigger>
            <TabsTrigger value="search" className="data-[state=active]:bg-gray-700">
              Search
            </TabsTrigger>
            <TabsTrigger value="page" className="data-[state=active]:bg-gray-700">
              {activePage || "Features"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 flex flex-col p-0 m-0">
            {/* Main content area */}
            <div className="flex-1 relative">
              {/* Grid background */}
              <GridBackgroundAlternative />

              {/* Search panel overlay */}
              {showSearch && (
                <div className="absolute inset-0 z-10">
                  <SearchPanel onClose={() => setShowSearch(false)} />
                </div>
              )}

              {/* Chat messages overlay */}
              <div className="absolute inset-0 z-0 flex flex-col justify-end p-6 overflow-hidden">
                <ScrollArea className="pr-4 pb-4">
                  <div className="space-y-4">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={cn(
                          "flex items-start gap-3 max-w-3xl transition-all duration-300",
                          msg.role === "user" ? "ml-auto" : "",
                        )}
                      >
                        <div
                          className={cn(
                            "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                            msg.role === "user" ? "bg-pink-600 order-2" : "bg-gray-700",
                          )}
                        >
                          {msg.role === "user" ? (
                            <User className="h-4 w-4 text-white" />
                          ) : (
                            <Bot className="h-4 w-4 text-gray-300" />
                          )}
                        </div>
                        <div
                          className={cn(
                            "rounded-lg p-3",
                            msg.role === "user" ? "bg-pink-600 text-white order-1" : "bg-gray-800 text-gray-100",
                          )}
                        >
                          <p>{msg.content}</p>
                          <div className="text-xs opacity-70 mt-1">{msg.timestamp.toLocaleTimeString()}</div>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex items-start gap-3 max-w-3xl">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-gray-300" />
                        </div>
                        <div className="bg-gray-800 text-gray-100 rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce"></div>
                            <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce delay-150"></div>
                            <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce delay-300"></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </div>
            </div>

            {/* Bottom chat interface */}
            <div className="h-[20vh] bg-gray-800 p-6 flex flex-col border-t border-gray-700">
              {/* Audio controls */}
              <div className="flex justify-end mb-4">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-gray-400 hover:text-white rounded-full"
                    onClick={toggleAudio}
                  >
                    {audioEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                    <span className="ml-2">{audioEnabled ? "Voice On" : "Voice Off"}</span>
                  </Button>
                </div>
              </div>

              {/* Chat input area */}
              <form onSubmit={handleSubmit} className="flex items-center gap-4 mt-auto">
                <Button type="button" size="icon" variant="outline" className="rounded-full h-10 w-10">
                  <User className="h-5 w-5 text-gray-300" />
                </Button>

                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Chat with Temika..."
                  className="flex-1 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
                />

                <Button type="button" size="icon" variant="outline" className="rounded-full h-10 w-10">
                  <Mic className="h-5 w-5 text-gray-300" />
                </Button>

                <Button
                  type="submit"
                  size="icon"
                  variant="outline"
                  className="rounded-full h-10 w-10 bg-pink-600 hover:bg-pink-700"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 text-white"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </Button>
              </form>
            </div>
          </TabsContent>

          <TabsContent value="search" className="flex-1 p-0 m-0">
            <SearchPanel onClose={() => setActiveTab("chat")} />
          </TabsContent>

          <TabsContent value="page" className="flex-1 p-0 m-0">
            {activePage === "documents" && <DocumentsPage onClose={() => setActiveTab("chat")} />}
            {activePage === "voice" && <VoicePage onClose={() => setActiveTab("chat")} />}
            {activePage === "rag" && <RAGPage onClose={() => setActiveTab("chat")} />}
            {activePage === "llm" && <LLMPage onClose={() => setActiveTab("chat")} />}
            {activePage === "agents" && <AgentsPage onClose={() => setActiveTab("chat")} />}
            {!activePage && (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400">Select a feature from the sidebar to view its page</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Right Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-20 w-64 bg-gray-800 border-l border-gray-700 transition-transform duration-300 ease-in-out",
          rightSidebarOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="p-4">
          <h2 className="text-lg font-semibold text-white mb-4">On This Page</h2>
          <nav className="space-y-2">
            <a href="#features" className="block text-gray-400 hover:text-white">
              Features
            </a>
            <a href="#voice-synthesis" className="block text-gray-400 hover:text-white">
              Voice Synthesis
            </a>
            <a href="#rag" className="block text-gray-400 hover:text-white">
              RAG Integration
            </a>
            <a href="#search" className="block text-gray-400 hover:text-white">
              SearchGPT
            </a>
            <a href="#settings" className="block text-gray-400 hover:text-white">
              Settings
            </a>
          </nav>

          <h2 className="text-lg font-semibold text-white mt-6 mb-4">Recent Chats</h2>
          <div className="space-y-3">
            <div className="bg-gray-700 rounded p-2 text-sm text-gray-300">
              <p className="font-medium text-white">AI Capabilities</p>
              <p className="truncate text-xs mt-1">Discussion about RAG and LLM integration...</p>
            </div>
            <div className="bg-gray-700 rounded p-2 text-sm text-gray-300">
              <p className="font-medium text-white">Voice Settings</p>
              <p className="truncate text-xs mt-1">Configuration of Eleven Labs voice synthesis...</p>
            </div>
            <div className="bg-gray-700 rounded p-2 text-sm text-gray-300">
              <p className="font-medium text-white">Document Analysis</p>
              <p className="truncate text-xs mt-1">Uploaded PDF processing and analysis...</p>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle right sidebar button */}
      <button
        className="fixed top-4 right-4 z-30 p-2 rounded-full bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
        onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
      >
        <ChevronRight className={cn("h-5 w-5 transition-transform", rightSidebarOpen ? "rotate-180" : "")} />
      </button>
    </div>
  )
}

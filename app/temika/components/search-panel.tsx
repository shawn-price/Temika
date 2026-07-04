"use client"

import type React from "react"

import { useState } from "react"
import { X, Search, FileText, ExternalLink, Zap } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ResponseStream } from "./response-stream"

interface SearchPanelProps {
  onClose: () => void
}

interface SearchResult {
  id: number
  title: string
  snippet: string
  url: string
  source: string
  relevance: number
}

export default function SearchPanel({ onClose }: SearchPanelProps) {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [reasoningSteps, setReasoningSteps] = useState<string[]>([])
  const [reasoningComplete, setReasoningComplete] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    setIsSearching(true)
    setResults([])
    setReasoningComplete(false)

    // Simulate SearchGPT reasoning process
    const steps = [
      "Searching for information about '" + query + "'...",
      "Analyzing web results and knowledge base...",
      "Retrieving relevant documents from vector database...",
      "Synthesizing information from multiple sources...",
      "Generating comprehensive response based on retrieved context...",
    ]

    setReasoningSteps(steps)
  }

  const handleReasoningComplete = () => {
    setReasoningComplete(true)

    // Simulate search results after reasoning is complete
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: 1,
          title: `Understanding ${query}`,
          snippet: `Comprehensive guide to ${query} with examples and best practices...`,
          url: "#",
          source: "Knowledge Base",
          relevance: 0.92,
        },
        {
          id: 2,
          title: `${query} Implementation Guide`,
          snippet: `Step-by-step tutorial for implementing ${query} in your projects...`,
          url: "#",
          source: "Documentation",
          relevance: 0.87,
        },
        {
          id: 3,
          title: `Advanced ${query} Techniques`,
          snippet: `Explore advanced techniques and strategies for optimizing ${query}...`,
          url: "#",
          source: "Web Search",
          relevance: 0.78,
        },
      ]

      setResults(mockResults)
      setIsSearching(false)
    }, 1000)
  }

  return (
    <Card className="w-full h-full bg-gray-800/95 border-none rounded-none overflow-auto">
      <CardHeader className="flex flex-row items-center justify-between sticky top-0 bg-gray-800 z-10">
        <CardTitle className="text-white flex items-center">
          <Zap className="h-5 w-5 text-pink-500 mr-2" />
          SearchGPT
        </CardTitle>
        <Button variant="outline" size="icon" onClick={onClose} className="rounded-full h-8 w-8">
          <X className="h-4 w-4 text-gray-400" />
        </Button>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSearch} className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for information..."
              className="pl-10 bg-gray-700 border-gray-600 text-white"
            />
            <Button
              type="submit"
              className="absolute right-1 top-1 bg-pink-600 hover:bg-pink-700 rounded-full px-4"
              disabled={isSearching}
            >
              {isSearching ? "Searching..." : "Search"}
            </Button>
          </div>
        </form>

        {/* AI Reasoning Stream */}
        {reasoningSteps.length > 0 && isSearching && (
          <ResponseStream
            steps={reasoningSteps}
            isComplete={reasoningComplete}
            className="mb-6"
            onComplete={handleReasoningComplete}
          />
        )}

        {results.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-white">Results</h3>

            {results.map((result) => (
              <Card key={result.id} className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="text-white font-medium">{result.title}</h4>
                      <p className="text-gray-300 text-sm mt-1">{result.snippet}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">{result.source}</span>
                          <span className="text-xs text-pink-400">{(result.relevance * 100).toFixed(0)}% relevant</span>
                        </div>
                        <Button variant="link" className="p-0 h-auto text-pink-400 flex items-center gap-1">
                          <span>Read more</span>
                          <ExternalLink className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {query && !isSearching && results.length === 0 && !reasoningSteps.length && (
          <div className="text-center py-8">
            <p className="text-gray-400">No results found for "{query}"</p>
          </div>
        )}

        {!query && !results.length && !reasoningSteps.length && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">Search for information</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              Use SearchGPT to find information from the web, documents, and more. Results can be read aloud using
              Eleven Labs voice synthesis.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

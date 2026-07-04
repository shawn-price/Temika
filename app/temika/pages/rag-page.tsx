"use client"

import { Database, Server, FileText, Layers } from "lucide-react"
import PageLayout from "../components/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"

interface RAGPageProps {
  onClose?: () => void
}

export function RAGPage({ onClose }: RAGPageProps) {
  return (
    <PageLayout title="RAG System" icon={<Database className="h-5 w-5 text-pink-500" />} onClose={onClose}>
      <div className="space-y-6">
        <p className="text-gray-300">
          Configure and monitor the Retrieval Augmented Generation (RAG) system. Connect to vector databases and manage
          document indexing.
        </p>

        <Tabs defaultValue="overview">
          <TabsList className="bg-gray-700">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="databases">Vector Databases</TabsTrigger>
            <TabsTrigger value="indexes">Indexes</TabsTrigger>
            <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="pt-4">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">System Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="text-white">Operational</span>
                  </div>
                  <p className="text-sm text-gray-300 mt-2">RAG system is running and connected to vector database.</p>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-sm text-gray-400">Documents</p>
                      <p className="text-xl font-semibold text-white">128</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Vectors</p>
                      <p className="text-xl font-semibold text-white">5,842</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Avg. Latency</p>
                      <p className="text-xl font-semibold text-white">124ms</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Queries</p>
                      <p className="text-xl font-semibold text-white">342</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-700 border-gray-600 mt-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <FileText className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Document indexed: project-documentation.pdf</p>
                      <p className="text-xs text-gray-400">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Database className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Vector database connection established</p>
                      <p className="text-xs text-gray-400">3 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Layers className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Embedding model updated to text-embedding-3-small</p>
                      <p className="text-xs text-gray-400">1 day ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="databases" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Connected Databases</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                    <div className="flex items-center gap-3">
                      <Server className="h-5 w-5 text-pink-500" />
                      <div>
                        <p className="text-white font-medium">Weaviate</p>
                        <p className="text-xs text-gray-400">weaviate-cluster-1.example.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span className="text-xs text-gray-300">Connected</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                    <div className="flex items-center gap-3">
                      <Server className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-white font-medium">Pinecone</p>
                        <p className="text-xs text-gray-400">Not configured</p>
                      </div>
                    </div>
                    <Button size="sm" className="rounded-full bg-pink-600 hover:bg-pink-700">
                      Connect
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-800 rounded-md">
                    <div className="flex items-center gap-3">
                      <Server className="h-5 w-5 text-gray-500" />
                      <div>
                        <p className="text-white font-medium">Qdrant</p>
                        <p className="text-xs text-gray-400">Not configured</p>
                      </div>
                    </div>
                    <Button size="sm" className="rounded-full bg-pink-600 hover:bg-pink-700">
                      Connect
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="indexes" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Document Indexes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-gray-800 rounded-md">
                    <div className="flex items-center justify-between">
                      <p className="text-white font-medium">Knowledge Base</p>
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">Primary knowledge base for general queries</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>42 documents</span>
                      <span>2,156 vectors</span>
                      <span>Updated 2 hours ago</span>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-800 rounded-md">
                    <div className="flex items-center justify-between">
                      <p className="text-white font-medium">Technical Documentation</p>
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                    </div>
                    <p className="text-sm text-gray-300 mt-1">Technical guides and API documentation</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span>86 documents</span>
                      <span>3,686 vectors</span>
                      <span>Updated 1 day ago</span>
                    </div>
                  </div>
                </div>

                <Button className="mt-4 rounded-full bg-pink-600 hover:bg-pink-700">Create New Index</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Performance Monitoring</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gray-800 rounded-md flex items-center justify-center">
                  <p className="text-gray-400">Performance metrics visualization</p>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-gray-800 p-3 rounded-md">
                    <p className="text-xs text-gray-400">Query Latency</p>
                    <p className="text-xl font-semibold text-white">124ms</p>
                    <p className="text-xs text-green-400">↓ 12% from last week</p>
                  </div>

                  <div className="bg-gray-800 p-3 rounded-md">
                    <p className="text-xs text-gray-400">Relevance Score</p>
                    <p className="text-xl font-semibold text-white">0.87</p>
                    <p className="text-xs text-green-400">↑ 5% from last week</p>
                  </div>

                  <div className="bg-gray-800 p-3 rounded-md">
                    <p className="text-xs text-gray-400">Cache Hit Rate</p>
                    <p className="text-xl font-semibold text-white">68%</p>
                    <p className="text-xs text-green-400">↑ 8% from last week</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  )
}

export default RAGPage

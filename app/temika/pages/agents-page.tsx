"use client"

import { Users, User, Zap, MessageSquare, FileText } from "lucide-react"
import PageLayout from "../components/page-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

interface AgentsPageProps {
  onClose?: () => void
}

function AgentsPage({ onClose }: AgentsPageProps) {
  return (
    <PageLayout title="Agent Frameworks" icon={<Users className="h-5 w-5 text-pink-500" />} onClose={onClose}>
      <div className="space-y-6">
        <p className="text-gray-300">
          Configure and manage AI agents using frameworks like CrewAI, LiveKit, and others. Create specialized agents
          for different tasks.
        </p>

        <Tabs defaultValue="overview">
          <TabsList className="bg-gray-700">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="agents">Agents</TabsTrigger>
            <TabsTrigger value="frameworks">Frameworks</TabsTrigger>
            <TabsTrigger value="workflows">Workflows</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="pt-4">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">Active Agents</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-pink-500" />
                        <span className="text-white">Researcher</span>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-pink-500" />
                        <span className="text-white">Writer</span>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-pink-500" />
                        <span className="text-white">Critic</span>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-pink-500" />
                        <span className="text-white">Planner</span>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">Framework Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-pink-500" />
                        <span className="text-white">CrewAI</span>
                      </div>
                      <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">Active</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-gray-500" />
                        <span className="text-white">LiveKit</span>
                      </div>
                      <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-0.5 rounded">Inactive</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-gray-500" />
                        <span className="text-white">AutoGen</span>
                      </div>
                      <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-0.5 rounded">Inactive</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-gray-500" />
                        <span className="text-white">LangChain</span>
                      </div>
                      <span className="text-xs bg-gray-500/20 text-gray-400 px-2 py-0.5 rounded">Inactive</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-700 border-gray-600 mt-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Recent Agent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Researcher agent completed web search</p>
                      <p className="text-xs text-gray-400">10 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Writer agent generated content summary</p>
                      <p className="text-xs text-gray-400">15 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-4 w-4 text-gray-400 mt-1" />
                    <div>
                      <p className="text-sm text-white">Planner agent created task sequence</p>
                      <p className="text-xs text-gray-400">30 minutes ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="agents" className="pt-4">
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-pink-500" />
                    <div>
                      <h3 className="text-white font-medium">Researcher</h3>
                      <p className="text-sm text-gray-300 mt-1">
                        Searches the web and knowledge base for relevant information
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label className="text-xs text-gray-400">Status</Label>
                    <div className="flex items-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm text-white">Active</span>
                    </div>
                  </div>
                  <Button className="w-full mt-3 rounded-full">Configure</Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-pink-500" />
                    <div>
                      <h3 className="text-white font-medium">Writer</h3>
                      <p className="text-sm text-gray-300 mt-1">Generates content based on research and instructions</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label className="text-xs text-gray-400">Status</Label>
                    <div className="flex items-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm text-white">Active</span>
                    </div>
                  </div>
                  <Button className="w-full mt-3 rounded-full">Configure</Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-pink-500" />
                    <div>
                      <h3 className="text-white font-medium">Critic</h3>
                      <p className="text-sm text-gray-300 mt-1">
                        Reviews and improves content for accuracy and quality
                      </p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label className="text-xs text-gray-400">Status</Label>
                    <div className="flex items-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-gray-500 mr-2"></div>
                      <span className="text-sm text-white">Inactive</span>
                    </div>
                  </div>
                  <Button className="w-full mt-3 rounded-full">Configure</Button>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-pink-500" />
                    <div>
                      <h3 className="text-white font-medium">Planner</h3>
                      <p className="text-sm text-gray-300 mt-1">Creates task sequences and coordinates other agents</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label className="text-xs text-gray-400">Status</Label>
                    <div className="flex items-center mt-1">
                      <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
                      <span className="text-sm text-white">Active</span>
                    </div>
                  </div>
                  <Button className="w-full mt-3 rounded-full">Configure</Button>
                </CardContent>
              </Card>
            </div>

            <Button className="mt-4 rounded-full bg-pink-600 hover:bg-pink-700">Create New Agent</Button>
          </TabsContent>

          <TabsContent value="frameworks" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Agent Frameworks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-800 rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="h-5 w-5 text-pink-500" />
                        <div>
                          <h3 className="text-white font-medium">CrewAI</h3>
                          <p className="text-sm text-gray-300 mt-1">
                            Framework for orchestrating role-playing autonomous AI agents
                          </p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-400">Version</p>
                        <p className="text-white">1.0.42</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Status</p>
                        <p className="text-green-400">Connected</p>
                      </div>
                    </div>
                    <Button className="mt-3 rounded-full">Configure</Button>
                  </div>

                  <div className="p-4 bg-gray-800 rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="h-5 w-5 text-gray-500" />
                        <div>
                          <h3 className="text-white font-medium">LiveKit</h3>
                          <p className="text-sm text-gray-300 mt-1">
                            Framework for real-time communication between agents
                          </p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-400">Version</p>
                        <p className="text-white">0.8.3</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Status</p>
                        <p className="text-gray-400">Disconnected</p>
                      </div>
                    </div>
                    <Button className="mt-3 rounded-full">Configure</Button>
                  </div>

                  <div className="p-4 bg-gray-800 rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Zap className="h-5 w-5 text-gray-500" />
                        <div>
                          <h3 className="text-white font-medium">AutoGen</h3>
                          <p className="text-sm text-gray-300 mt-1">Framework for building conversational agents</p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-gray-400">Version</p>
                        <p className="text-white">0.2.0</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Status</p>
                        <p className="text-gray-400">Disconnected</p>
                      </div>
                    </div>
                    <Button className="mt-3 rounded-full">Configure</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workflows" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">Agent Workflows</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-800 rounded-md">
                    <h3 className="text-white font-medium">Research Workflow</h3>
                    <p className="text-sm text-gray-300 mt-1">
                      Coordinated workflow for researching topics and generating reports
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-gray-400">Researcher</span>
                      </div>
                      <span className="text-xs text-gray-400">→</span>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-gray-400">Writer</span>
                      </div>
                      <span className="text-xs text-gray-400">→</span>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-gray-400">Critic</span>
                      </div>
                    </div>
                    <Button className="mt-3 rounded-full">Edit Workflow</Button>
                  </div>

                  <div className="p-4 bg-gray-800 rounded-md">
                    <h3 className="text-white font-medium">Document Analysis</h3>
                    <p className="text-sm text-gray-300 mt-1">
                      Workflow for analyzing and summarizing uploaded documents
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-gray-400">Researcher</span>
                      </div>
                      <span className="text-xs text-gray-400">→</span>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3 text-pink-500" />
                        <span className="text-xs text-gray-400">Writer</span>
                      </div>
                    </div>
                    <Button className="mt-3 rounded-full">Edit Workflow</Button>
                  </div>
                </div>

                <Button className="mt-4 rounded-full bg-pink-600 hover:bg-pink-700">Create New Workflow</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  )
}

export default AgentsPage

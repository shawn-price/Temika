"use client"

import { Upload } from "lucide-react"
import PageLayout from "../components/page-layout"
import { DocumentUpload } from "../components/document-upload"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface DocumentsPageProps {
  onClose?: () => void
}

export function DocumentsPage({ onClose }: DocumentsPageProps) {
  return (
    <PageLayout title="Document Upload" icon={<Upload className="h-5 w-5 text-pink-500" />} onClose={onClose}>
      <div className="space-y-6">
        <p className="text-gray-300">
          Upload documents to enhance your AI assistant's knowledge. Supported formats include PDF, DOCX, TXT, and
          Markdown.
        </p>

        <Tabs defaultValue="upload">
          <TabsList className="bg-gray-700">
            <TabsTrigger value="upload">Upload</TabsTrigger>
            <TabsTrigger value="library">Document Library</TabsTrigger>
            <TabsTrigger value="settings">Upload Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="pt-4">
            <DocumentUpload />
          </TabsContent>

          <TabsContent value="library" className="pt-4">
            <div className="grid gap-4">
              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">project-documentation.pdf</CardTitle>
                  <CardDescription>Uploaded on April 24, 2023</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-300">
                    Project documentation with technical specifications and requirements.
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">PDF</span>
                    <span className="text-xs text-gray-400">2.4 MB</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-700 border-gray-600">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-base">research-paper.docx</CardTitle>
                  <CardDescription>Uploaded on April 22, 2023</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-300">Research paper on AI and machine learning applications.</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs bg-gray-600 px-2 py-0.5 rounded">DOCX</span>
                    <span className="text-xs text-gray-400">1.8 MB</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="pt-4">
            <Card className="bg-gray-700 border-gray-600">
              <CardHeader>
                <CardTitle className="text-white text-base">Document Processing Settings</CardTitle>
                <CardDescription>Configure how documents are processed and indexed</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <label className="text-sm font-medium text-white">Chunk Size</label>
                  <select className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white">
                    <option value="small">Small (256 tokens)</option>
                    <option value="medium" selected>
                      Medium (512 tokens)
                    </option>
                    <option value="large">Large (1024 tokens)</option>
                  </select>
                  <p className="text-xs text-gray-400">Determines how documents are split for processing</p>
                </div>

                <div className="grid gap-2">
                  <label className="text-sm font-medium text-white">Chunk Overlap</label>
                  <select className="bg-gray-800 border border-gray-600 rounded-md p-2 text-white">
                    <option value="none">None (0%)</option>
                    <option value="small">Small (10%)</option>
                    <option value="medium" selected>
                      Medium (20%)
                    </option>
                    <option value="large">Large (30%)</option>
                  </select>
                  <p className="text-xs text-gray-400">Overlap between consecutive chunks</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  )
}

export default DocumentsPage

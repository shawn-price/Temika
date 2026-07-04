"use client"

import type { ReactNode } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface PageLayoutProps {
  title: string
  icon: ReactNode
  onClose?: () => void
  children: ReactNode
}

export default function PageLayout({ title, icon, onClose, children }: PageLayoutProps) {
  return (
    <Card className="w-full h-full bg-gray-800/95 border-none rounded-none overflow-auto">
      <CardHeader className="flex flex-row items-center justify-between sticky top-0 bg-gray-800 z-10">
        <CardTitle className="text-white flex items-center">
          <span className="mr-2">{icon}</span>
          {title}
        </CardTitle>
        {onClose && (
          <Button variant="outline" size="icon" onClick={onClose} className="rounded-full h-8 w-8">
            <X className="h-4 w-4 text-gray-400" />
          </Button>
        )}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

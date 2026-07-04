"use client"

import type React from "react"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Bot,
  Cpu,
  Database,
  FileText,
  Headphones,
  Home,
  ImageIcon,
  Layers,
  MessageSquare,
  Settings,
  Sparkles,
  Upload,
  Users,
  Zap,
  ChevronDown,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { User } from "lucide-react"

interface NavItem {
  title: string
  href?: string
  icon?: React.ElementType
  items?: NavItem[]
  id?: string
}

const navItems: NavItem[] = [
  {
    title: "Home",
    href: "/temika",
    icon: Home,
    id: "home",
  },
  {
    title: "Features",
    icon: Sparkles,
    items: [
      {
        title: "Chat Interface",
        href: "#",
        icon: MessageSquare,
        id: "chat",
      },
      {
        title: "Voice Synthesis",
        href: "#",
        icon: Headphones,
        id: "voice",
      },
      {
        title: "SearchGPT",
        href: "#",
        icon: Zap,
        id: "search",
      },
      {
        title: "RAG System",
        href: "#",
        icon: Database,
        id: "rag",
      },
      {
        title: "Document Upload",
        href: "#",
        icon: Upload,
        id: "documents",
      },
      {
        title: "Image Generation",
        href: "#",
        icon: ImageIcon,
        id: "images",
      },
    ],
  },
  {
    title: "AI Models",
    icon: Bot,
    items: [
      {
        title: "LLM Configuration",
        href: "#",
        icon: Bot,
        id: "llm",
      },
      {
        title: "Agent Frameworks",
        href: "#",
        icon: Users,
        id: "agents",
      },
    ],
  },
  {
    title: "Tools",
    icon: Layers,
    items: [
      {
        title: "Web Scraping",
        href: "#",
        icon: FileText,
        id: "scraping",
      },
      {
        title: "Integrations",
        href: "#",
        icon: Layers,
        id: "integrations",
      },
    ],
  },
  {
    title: "Settings",
    href: "#",
    icon: Settings,
    id: "settings",
  },
  {
    title: "API Reference",
    href: "#",
    icon: Cpu,
    id: "api",
  },
]

interface SideNavProps {
  onNavigate?: (pageId: string) => void
}

export default function SideNav({ onNavigate }: SideNavProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    Features: true,
  })

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  const handleNavClick = (item: NavItem) => {
    if (item.id && onNavigate) {
      onNavigate(item.id)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white">Temika</h1>
        <p className="text-sm text-gray-400">AI Assistant</p>
      </div>

      <ScrollArea className="flex-1 py-2">
        <div className="space-y-1 px-3">
          {navItems.map((item, i) => {
            if (item.items) {
              const isExpanded = expandedSections[item.title]

              return (
                <div key={i} className="mb-2">
                  <button
                    onClick={() => toggleSection(item.title)}
                    className="flex items-center justify-between w-full rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
                  >
                    <div className="flex items-center">
                      {item.icon && <item.icon className="h-4 w-4 mr-2" />}
                      <span>{item.title}</span>
                    </div>
                    <ChevronDown className={cn("h-4 w-4 transition-transform", isExpanded ? "rotate-180" : "")} />
                  </button>

                  {isExpanded && item.items && (
                    <div className="mt-1 ml-4 space-y-1">
                      {item.items.map((subItem, j) => (
                        <button
                          key={j}
                          onClick={() => handleNavClick(subItem)}
                          className="flex items-center w-full rounded-md px-3 py-2 text-sm font-medium text-gray-400 hover:bg-gray-700 hover:text-white transition-colors text-left"
                        >
                          {subItem.icon && <subItem.icon className="h-4 w-4 mr-2" />}
                          <span>{subItem.title}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <button
                key={i}
                onClick={() => handleNavClick(item)}
                className="flex items-center w-full rounded-md px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700 hover:text-white transition-colors text-left"
              >
                {item.icon && <item.icon className="h-4 w-4 mr-2" />}
                <span>{item.title}</span>
              </button>
            )
          })}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-gray-700">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">User</p>
            <p className="text-xs text-gray-400">user@example.com</p>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
// Fix anime.js import
import * as animeJs from "animejs"

// Get the actual function from the import
const anime = (animeJs as any).default || animeJs

export default function GridBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [squares, setSquares] = useState<{ id: number; x: number; y: number }[]>([])

  // Calculate grid dimensions based on container size
  useEffect(() => {
    if (!containerRef.current) return

    const updateDimensions = () => {
      if (!containerRef.current) return

      const { width, height } = containerRef.current.getBoundingClientRect()
      setDimensions({ width, height })

      // Calculate number of squares based on dimensions
      const squareSize = 40 // Size of each square + gap
      const cols = Math.floor(width / squareSize)
      const rows = Math.floor(height / squareSize)

      // Generate grid of squares
      const newSquares = []
      let id = 0

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          newSquares.push({ id: id++, x, y })
        }
      }

      setSquares(newSquares)
    }

    updateDimensions()
    window.addEventListener("resize", updateDimensions)

    return () => {
      window.removeEventListener("resize", updateDimensions)
    }
  }, [])

  // Handle mouse movement animation
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || typeof anime !== "function") {
      console.error("anime is not properly loaded:", anime)
      return
    }

    const { left, top } = containerRef.current.getBoundingClientRect()
    const mouseX = e.clientX - left
    const mouseY = e.clientY - top

    // Animate squares based on distance from mouse
    anime({
      targets: ".grid-square",
      backgroundColor: (el: HTMLElement) => {
        const rect = el.getBoundingClientRect()
        const x = rect.left + rect.width / 2 - left
        const y = rect.top + rect.height / 2 - top

        // Calculate distance from mouse
        const distance = Math.sqrt(Math.pow(x - mouseX, 2) + Math.pow(y - mouseY, 2))
        const maxDistance = Math.sqrt(Math.pow(dimensions.width, 2) + Math.pow(dimensions.height, 2))
        const normalizedDistance = distance / maxDistance

        // Only animate squares within a certain radius
        if (distance < 200) {
          return "rgb(236, 72, 153)" // Pink color
        }
        return "rgb(55, 65, 81)" // Default gray
      },
      scale: (el: HTMLElement) => {
        const rect = el.getBoundingClientRect()
        const x = rect.left + rect.width / 2 - left
        const y = rect.top + rect.height / 2 - top

        const distance = Math.sqrt(Math.pow(x - mouseX, 2) + Math.pow(y - mouseY, 2))

        // Scale based on distance
        if (distance < 200) {
          return 1.1
        }
        return 1
      },
      duration: 800,
      delay: (el: HTMLElement, i: number) => {
        const rect = el.getBoundingClientRect()
        const x = rect.left + rect.width / 2 - left
        const y = rect.top + rect.height / 2 - top

        const distance = Math.sqrt(Math.pow(x - mouseX, 2) + Math.pow(y - mouseY, 2))

        // Delay based on distance for wave effect
        return distance * 0.5
      },
      easing: "easeOutQuad",
    })
  }

  return (
    <div ref={containerRef} className="w-full h-full bg-gray-900 overflow-hidden" onMouseMove={handleMouseMove}>
      <div className="relative w-full h-full">
        {squares.map((square) => (
          <div
            key={square.id}
            className="grid-square absolute bg-gray-700 rounded transition-colors"
            style={{
              width: "30px",
              height: "30px",
              left: `${square.x * 40}px`,
              top: `${square.y * 40}px`,
              transform: "scale(1)",
              transformOrigin: "center",
            }}
          />
        ))}
      </div>
    </div>
  )
}

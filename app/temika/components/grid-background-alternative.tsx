"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

export default function GridBackgroundAlternative() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const [squares, setSquares] = useState<{ id: number; x: number; y: number }[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const animationFrameRef = useRef<number | null>(null)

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
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Handle mouse movement with requestAnimationFrame for better performance
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return

    // Cancel any existing animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }

    // Schedule the update on the next animation frame
    animationFrameRef.current = requestAnimationFrame(() => {
      const { left, top } = containerRef.current!.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - left,
        y: e.clientY - top,
      })
      setIsHovering(true)
    })
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
  }

  // Calculate distance from mouse position to square
  const getDistance = (squareX: number, squareY: number) => {
    const squareCenterX = squareX * 40 + 15 // 15 is half of square width
    const squareCenterY = squareY * 40 + 15 // 15 is half of square height

    return Math.sqrt(Math.pow(squareCenterX - mousePosition.x, 2) + Math.pow(squareCenterY - mousePosition.y, 2))
  }

  // Get square style based on distance from mouse
  const getSquareStyle = (x: number, y: number) => {
    const baseStyle = {
      width: "30px",
      height: "30px",
      left: `${x * 40}px`,
      top: `${y * 40}px`,
      backgroundColor: "rgb(55, 65, 81)", // Default gray
      transform: "scale(1)",
      transformOrigin: "center",
      transition: "background-color 0.5s ease, transform 0.5s ease",
    }

    if (!isHovering) {
      return baseStyle
    }

    const distance = getDistance(x, y)
    const maxDistance = 200

    if (distance < maxDistance) {
      // Calculate intensity based on distance (closer = more intense)
      const intensity = 1 - distance / maxDistance
      const scale = 1 + 0.1 * intensity

      // Calculate delay based on distance for wave effect
      const delay = distance * 2

      return {
        ...baseStyle,
        backgroundColor: distance < 100 ? "rgb(236, 72, 153)" : "rgb(55, 65, 81)", // Pink if close
        transform: `scale(${scale})`,
        transition: `background-color 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }
    }

    return baseStyle
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-gray-900 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-full h-full">
        {squares.map((square) => (
          <div key={square.id} className="absolute rounded" style={getSquareStyle(square.x, square.y)} />
        ))}
      </div>
    </div>
  )
}

/**
 * Triangle Navigator - Interactive triangle-based navigation component
 * 
 * @author supacoda (https://www.supacoda.de)
 * @license MIT
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react'
import './TriangleNavigator.css'

export interface TriangleSection {
  id: string
  label: string
  image?: string
  angle: number
  onSelect?: () => void
}

export interface TriangleNavigatorConfig {
  // Triangle Geometry
  triangleCenter?: { x: number; y: number }
  desktopDistanceFromCenter?: number
  mobileDistanceFromCenter?: number
  
  // Text Box Dimensions
  boxWidth?: number
  boxHeight?: number
  linkFontSize?: number
  
  // Background Image Positioning
  defaultImageY?: number
  imageYOffset?: number
  defaultImageHeight?: number
  imageHeight?: number
  
  // Visual Feedback Animation
  feedbackScaleFactor?: number
  feedbackDuration?: number
  feedbackScaleUpSpeed?: number
  feedbackScaleDownSpeed?: number
  feedbackEasingUp?: string
  feedbackEasingDown?: string
  
  // Pulse Effect Animation
  pulseEnabled?: boolean
  pulseDuration?: number
  pulseMaxScale?: number
  pulseOpacityStart?: number
  pulseTriangleCount?: number
  
  // Mobile Interaction
  mobileBreakpoint?: number
  swipeThreshold?: number
  rotationSpeed?: number
}

export interface TriangleNavigatorProps {
  sections: TriangleSection[]
  config?: TriangleNavigatorConfig
  onSectionChange?: (section: TriangleSection) => void
  className?: string
  mobileInstruction?: string
  defaultSection?: string
}

const defaultConfig: Required<TriangleNavigatorConfig> = {
  triangleCenter: { x: 250, y: 200 },
  desktopDistanceFromCenter: 200,
  mobileDistanceFromCenter: 200,
  boxWidth: 200,
  boxHeight: 18,
  linkFontSize: 1.25,
  defaultImageY: 30,
  imageYOffset: 0,
  defaultImageHeight: 280,
  imageHeight: 500,
  feedbackScaleFactor: 1.2,
  feedbackDuration: 400,
  feedbackScaleUpSpeed: 0.4,
  feedbackScaleDownSpeed: 0.2,
  feedbackEasingUp: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  feedbackEasingDown: 'ease-out',
  pulseEnabled: true,
  pulseDuration: 1000,
  pulseMaxScale: 1.8,
  pulseOpacityStart: 0.3,
  pulseTriangleCount: 2,
  mobileBreakpoint: 768,
  swipeThreshold: 50,
  rotationSpeed: 0.3
}

export const TriangleNavigator: React.FC<TriangleNavigatorProps> = ({
  sections,
  config = {},
  onSectionChange,
  className = '',
  mobileInstruction = 'Swipe left or right to select',
  defaultSection
}) => {
  const cfg = { ...defaultConfig, ...config }
  
  const [currentImage, setCurrentImage] = useState(sections[0]?.image || '')
  const [activeSection, setActiveSection] = useState(defaultSection || sections[0]?.id || '')
  const [triangleRotation, setTriangleRotation] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [isSelectionActive, setIsSelectionActive] = useState(false)
  const [isPulseActive, setIsPulseActive] = useState(false)

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= cfg.mobileBreakpoint)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [cfg.mobileBreakpoint])

  // Calculate positions
  const distanceFromCenter = isMobile ? cfg.mobileDistanceFromCenter : cfg.desktopDistanceFromCenter
  
  const topBoxCenter = { 
    x: cfg.triangleCenter.x, 
    y: cfg.triangleCenter.y - distanceFromCenter 
  }
  const rightBoxCenter = { 
    x: cfg.triangleCenter.x + (distanceFromCenter * Math.cos(Math.PI / 6)), 
    y: cfg.triangleCenter.y + (distanceFromCenter * Math.sin(Math.PI / 6)) 
  }
  const leftBoxCenter = { 
    x: cfg.triangleCenter.x - (distanceFromCenter * Math.cos(Math.PI / 6)), 
    y: cfg.triangleCenter.y + (distanceFromCenter * Math.sin(Math.PI / 6)) 
  }

  const positions = [topBoxCenter, rightBoxCenter, leftBoxCenter]

  // Get current section based on rotation
  const getCurrentSection = (rotation: number) => {
    const normalizedRotation = ((rotation % 360) + 360) % 360
    const sectionIndex = Math.floor(normalizedRotation / 120)
    return sections[sectionIndex] || sections[0]
  }

  // Handle section selection
  const handleSectionHover = (section: TriangleSection) => {
    if (!isMobile) {
      if (section.id !== activeSection) {
        triggerSelectionFeedback()
      }
      setActiveSection(section.id)
      if (section.image) {
        setCurrentImage(section.image)
      }
      onSectionChange?.(section)
    }
  }

  // Visual feedback for selection
  const triggerSelectionFeedback = () => {
    setIsSelectionActive(true)
    setTimeout(() => setIsSelectionActive(false), cfg.feedbackDuration)
    
    if (cfg.pulseEnabled && !isMobile) {
      setIsPulseActive(true)
      setTimeout(() => setIsPulseActive(false), cfg.pulseDuration)
    }
  }

  // Handle section navigation
  const handleSectionClick = (section: TriangleSection) => {
    if (isMobile) {
      triggerSelectionFeedback()
    }
    
    setActiveSection(section.id)
    onSectionChange?.(section)
    section.onSelect?.()
  }

  // Handle triangle click
  const handleTriangleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const currentActiveSection = sections.find(s => s.id === activeSection)
    if (currentActiveSection) {
      handleSectionClick(currentActiveSection)
    }
  }

  // Touch handling for mobile rotation
  const [touchStartX, setTouchStartX] = useState(0)
  
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isMobile) {
      setTouchStartX(e.touches[0].clientX)
    }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isMobile) return
    
    const touchEndX = e.changedTouches[0].clientX
    const deltaX = touchEndX - touchStartX
    
    if (Math.abs(deltaX) > cfg.swipeThreshold) {
      triggerSelectionFeedback()
      const rotationChange = deltaX > 0 ? 120 : -120
      const newRotation = triangleRotation + rotationChange
      setTriangleRotation(newRotation)
      
      const currentSection = getCurrentSection(newRotation)
      setActiveSection(currentSection.id)
      if (currentSection.image) {
        setCurrentImage(currentSection.image)
      }
      onSectionChange?.(currentSection)
    }
  }

  return (
    <div 
      className={`triangle-navigator ${className}`}
      style={{'--link-font-size': `${cfg.linkFontSize}rem`} as React.CSSProperties}
    >
      {/* Mobile swipe instruction */}
      {isMobile && mobileInstruction && (
        <div className="mobile-instruction">
          {mobileInstruction}
        </div>
      )}
      
      <svg 
        className="triangle" 
        viewBox="0 -50 500 600"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background image clipped to triangle */}
        <defs>
          <clipPath id="triangleClip">
            <polygon points="250,26.8 400,286.6 100,286.6" />
          </clipPath>
        </defs>
        
        {/* Triangle elements that scale */}
        <g 
          style={{ 
            transform: isMobile ? `rotate(${triangleRotation}deg) scale(${isSelectionActive ? cfg.feedbackScaleFactor : 1})` : `scale(${isSelectionActive ? cfg.feedbackScaleFactor : 1})`,
            transition: isMobile ? `transform ${cfg.rotationSpeed}s ease-out` : isSelectionActive ? `transform ${cfg.feedbackScaleUpSpeed}s ${cfg.feedbackEasingUp}` : `transform ${cfg.feedbackScaleDownSpeed}s ${cfg.feedbackEasingDown}`,
            transformOrigin: '250px 200px'
          }}
        >
          {/* Background image */}
          {currentImage && (
            <image 
              href={currentImage}
              x="80" 
              y={cfg.defaultImageY} 
              width="340" 
              height={cfg.defaultImageHeight}
              clipPath="url(#triangleClip)"
              preserveAspectRatio="xMidYMid slice"
              style={{ cursor: 'pointer' }}
              transform="none"
              onClick={handleTriangleClick}
            />
          )}
          
          {/* Triangle outline */}
          <polygon 
            points="250,26.8 400,286.6 100,286.6" 
            fill={currentImage ? "none" : "rgba(200, 200, 200, 0.3)"} 
            stroke="black" 
            strokeWidth="2"
            style={{ cursor: 'pointer' }}
            onClick={handleTriangleClick}
          />
        </g>
        
        {/* Pulse triangles */}
        {isPulseActive && Array.from({ length: cfg.pulseTriangleCount }, (_, i) => (
          <polygon
            key={`pulse-${i}`}
            points="250,26.8 400,286.6 100,286.6"
            fill="none"
            stroke="black"
            strokeWidth="1"
            style={{
              transform: isMobile ? `rotate(${triangleRotation}deg)` : 'none',
              transformOrigin: '250px 200px',
              opacity: 0,
              animation: `pulseExpand ${cfg.pulseDuration}ms ease-out forwards`,
              animationDelay: `${i * 100}ms`,
              '--pulse-start-scale': 1 + (i * 0.1),
              '--pulse-end-scale': cfg.pulseMaxScale + (i * 0.2),
              '--pulse-start-opacity': cfg.pulseOpacityStart * (1 - i * 0.3)
            } as React.CSSProperties}
          />
        ))}
        
        {/* Text and interactive elements */}
        <g 
          style={{ 
            transform: isMobile ? `rotate(${triangleRotation}deg)` : 'none',
            transition: isMobile ? `transform ${cfg.rotationSpeed}s ease-out` : 'none',
            transformOrigin: '250px 200px'
          }}
        >
          {sections.slice(0, 3).map((section, index) => {
            const position = positions[index]
            const rotation = index === 0 ? 0 : index === 1 ? -60 : 60
            const mobileRotation = index === 0 ? 0 : index === 1 ? 120 : -120
            
            return (
              <g key={section.id}>
                {/* Hoverable area */}
                <rect 
                  x={position.x - cfg.boxWidth/2} 
                  y={position.y - cfg.boxHeight/2} 
                  width={cfg.boxWidth} 
                  height={cfg.boxHeight} 
                  fill={activeSection === section.id ? 'black' : 'transparent'}
                  transform={`rotate(${isMobile ? mobileRotation : rotation} ${position.x} ${position.y})`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => handleSectionHover(section)}
                  onClick={() => handleSectionClick(section)}
                />
                {/* Text */}
                <text 
                  x={position.x} 
                  y={position.y} 
                  textAnchor="middle" 
                  dominantBaseline="central"
                  className={`corner-text ${activeSection === section.id ? 'active-inverted' : ''}`}
                  transform={`rotate(${isMobile ? mobileRotation : rotation} ${position.x} ${position.y})`}
                  style={{ pointerEvents: 'none' }}
                >
                  {section.label}
                </text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export default TriangleNavigator
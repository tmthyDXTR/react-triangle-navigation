import React from 'react'
import { TriangleNavigator, TriangleSection } from './TriangleNavigator'

// Example usage of Triangle Navigator
export function ExampleApp() {
  const sections: TriangleSection[] = [
    {
      id: 'home',
      label: 'HOME',
      image: '/images/home-background.jpg',
      angle: 0,
      onSelect: () => {
        console.log('Home section selected')
        // Add your navigation logic here
      }
    },
    {
      id: 'about',
      label: 'ABOUT',
      image: '/images/about-background.jpg',
      angle: 120,
      onSelect: () => {
        console.log('About section selected')
        // Add your navigation logic here
      }
    },
    {
      id: 'contact',
      label: 'CONTACT',
      image: '/images/contact-background.jpg',
      angle: 240,
      onSelect: () => {
        console.log('Contact section selected')
        // Add your navigation logic here
      }
    }
  ]

  const handleSectionChange = (section: TriangleSection) => {
    console.log('Active section changed to:', section.id)
  }

  return (
    <div style={{ 
      height: '100vh', 
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f5f5f5'
    }}>
      {/* Header */}
      <header style={{
        padding: '1rem',
        backgroundColor: 'white',
        borderBottom: '1px solid #e0e0e0',
        textAlign: 'center'
      }}>
        <h1>Triangle Navigator Example</h1>
      </header>

      {/* Triangle Navigator */}
      <main style={{ flex: 1 }}>
        <TriangleNavigator
          sections={sections}
          onSectionChange={handleSectionChange}
          mobileInstruction="Swipe left or right to navigate"
          className="example-triangle"
          config={{
            // Customize the triangle behavior
            feedbackScaleFactor: 1.1,
            pulseEnabled: true,
            swipeThreshold: 60
          }}
        />
      </main>
    </div>
  )
}

export default ExampleApp
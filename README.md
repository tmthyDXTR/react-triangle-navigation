# Triangle Navigator

A reusable React component for creating interactive triangle-based navigation interfaces.

## Features

- **Mathematical Precision**: Equilateral triangle with exact positioning
- **Mobile-First**: Touch-optimized with swipe navigation
- **Visual Feedback**: Scaling animations and pulse effects
- **Image Support**: Background images clipped to triangle shape
- **Configurable**: Extensive customization options
- **TypeScript**: Full type safety and IntelliSense support

## Installation

Copy the `triangle-navigator` folder to your project and import:

```tsx
import { TriangleNavigator } from './path/to/triangle-navigator'
```

## Basic Usage

```tsx
import React from 'react'
import { TriangleNavigator, TriangleSection } from './triangle-navigator'

const sections: TriangleSection[] = [
  {
    id: 'home',
    label: 'HOME',
    image: '/images/home-bg.jpg',
    angle: 0,
    onSelect: () => console.log('Home selected')
  },
  {
    id: 'about',
    label: 'ABOUT',
    image: '/images/about-bg.jpg',
    angle: 120,
    onSelect: () => console.log('About selected')
  },
  {
    id: 'contact',
    label: 'CONTACT',
    image: '/images/contact-bg.jpg',
    angle: 240,
    onSelect: () => console.log('Contact selected')
  }
]

function App() {
  return (
    <div style={{ height: '100vh' }}>
      <TriangleNavigator
        sections={sections}
        onSectionChange={(section) => console.log('Section changed:', section)}
        mobileInstruction="Swipe left or right to navigate"
      />
    </div>
  )
}
```

## Advanced Configuration

```tsx
import { TriangleNavigatorConfig } from './triangle-navigator'

const customConfig: TriangleNavigatorConfig = {
  // Triangle geometry
  triangleCenter: { x: 250, y: 200 },
  desktopDistanceFromCenter: 180,
  mobileDistanceFromCenter: 160,
  
  // Visual feedback
  feedbackScaleFactor: 1.3,
  feedbackDuration: 500,
  pulseEnabled: true,
  
  // Mobile interaction
  swipeThreshold: 40,
  rotationSpeed: 0.5
}

<TriangleNavigator
  sections={sections}
  config={customConfig}
  className="my-triangle"
  defaultSection="home"
/>
```

## Props

### TriangleNavigatorProps

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sections` | `TriangleSection[]` | **Required** | Array of navigation sections |
| `config` | `TriangleNavigatorConfig` | `{}` | Configuration options |
| `onSectionChange` | `(section: TriangleSection) => void` | `undefined` | Callback when section changes |
| `className` | `string` | `''` | Additional CSS classes |
| `mobileInstruction` | `string` | `'Swipe left or right to select'` | Mobile instruction text |
| `defaultSection` | `string` | First section ID | Initially active section |

### TriangleSection

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | `string` | Yes | Unique identifier |
| `label` | `string` | Yes | Display text |
| `image` | `string` | No | Background image URL |
| `angle` | `number` | Yes | Position angle (0, 120, 240) |
| `onSelect` | `() => void` | No | Selection callback |

### TriangleNavigatorConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `triangleCenter` | `{x: number, y: number}` | `{x: 250, y: 200}` | SVG center coordinates |
| `desktopDistanceFromCenter` | `number` | `200` | Desktop text distance |
| `mobileDistanceFromCenter` | `number` | `200` | Mobile text distance |
| `boxWidth` | `number` | `200` | Text box width |
| `boxHeight` | `number` | `18` | Text box height |
| `linkFontSize` | `number` | `1.25` | Font size (rem) |
| `feedbackScaleFactor` | `number` | `1.2` | Scale on selection |
| `feedbackDuration` | `number` | `400` | Animation duration (ms) |
| `pulseEnabled` | `boolean` | `true` | Enable pulse effect |
| `mobileBreakpoint` | `number` | `768` | Mobile breakpoint (px) |
| `swipeThreshold` | `number` | `50` | Swipe threshold (px) |
| `rotationSpeed` | `number` | `0.3` | Rotation speed (s) |

## Features

### Desktop Experience
- **Hover Effects**: Visual feedback on section hover
- **Smooth Scaling**: Triangle scales on interaction
- **Pulse Animation**: Expanding rings on selection
- **Image Transitions**: Smooth background changes

### Mobile Experience
- **Touch Optimization**: Swipe left/right to navigate
- **Rotation Animation**: Triangle rotates to show sections
- **Visual Feedback**: Scaling and pulse effects on interaction
- **Instruction Text**: Helpful swipe guidance

### Customization
- **Mathematical Precision**: Exact positioning using trigonometry
- **Configurable Geometry**: Adjust all dimensions and positions
- **Animation Control**: Customize timing and easing
- **Styling Options**: CSS variables and classes for theming

## Browser Support

- Modern browsers (ES2017+)
- Mobile Safari
- Chrome/Edge/Firefox
- Touch devices

## License

MIT - Feel free to use in your projects!

## Author

Created by [supacoda](https://www.supacoda.de) - Professional web development and UX design.

## Contributing

This component was extracted from a real-world application and refined for general use. Contributions and improvements are welcome!
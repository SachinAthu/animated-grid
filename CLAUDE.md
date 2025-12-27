# Animated Grid Gallery - Codebase Documentation

## Project Overview

An interactive animated grid gallery showcasing 3D perspective effects that respond to mouse movement. Built with React 19, TypeScript, and Tailwind CSS, this project demonstrates performance-optimized animations using requestAnimationFrame and CSS transforms.

## File Structure

```
animated-grid/
├── index.html                          # Main HTML entry point
├── package.json                        # Project dependencies and scripts
├── package-lock.json                   # Dependency lock file
├── tsconfig.json                       # TypeScript configuration
├── tsconfig.node.json                  # TypeScript config for Node/build tools
├── vite.config.ts                      # Vite build configuration
├── .gitignore                          # Git ignore rules
├── public/
│   └── vite.svg                        # Vite logo asset
├── instructions/
│   └── prompts.md                      # Project instructions/prompts
└── src/
    ├── main.tsx                        # React app entry point
    ├── App.tsx                         # Root router component
    ├── index.css                       # Global styles (Tailwind imports)
    ├── components/
    │   ├── AnimatedGrid.tsx            # Main grid component
    │   └── GridCell.tsx                # Individual cell component
    ├── hooks/
    │   ├── useGridAnimation.ts         # Animation logic hook
    │   └── useMousePosition.ts         # Mouse tracking hook
    ├── pages/
    │   ├── HomePage.tsx                # Gallery/demo selection page
    │   └── PerspectiveTiltGrid.tsx     # 3D perspective grid demo page
    ├── types/
    │   └── grid.types.ts               # TypeScript type definitions
    └── utils/
        ├── constants.ts                # Responsive config constants
        └── gridCalculations.ts         # Math and grid computation utilities
```

---

## Pages

### HomePage (`/`)

**Location:** `src/pages/HomePage.tsx`

Landing page and gallery selector for different animated grid variations.

**Features:**

- Displays "Animated Grid Gallery" title
- Lists available grid animations with descriptions
- Currently showcases one variation: "Perspective Tilt Grid"
- Clickable cards that navigate to demo pages
- Responsive layout with Tailwind CSS
- Placeholder comments for future grid variations (Wave Grid, etc.)

**UI Elements:**

- Header with title and subtitle
- Grid of variation cards with hover effects
- Each card includes: title, description, and "View Demo" button
- Clean white cards with shadow effects and hover transitions

---

### PerspectiveTiltGrid (`/perspective-tilt`)

**Location:** `src/pages/PerspectiveTiltGrid.tsx`

Interactive 3D perspective grid demo page with mouse tracking, tilt, scale and distortion effects.

**Features:**

- Full-screen AnimatedGrid component as background (z-index 0)
- Overlay UI with back button and title (z-index 10)
- Instructions explaining mouse interaction effects
- Back button to return to HomePage
- Fixed positioning to cover entire viewport

**Layout:**

- Grid background is non-interactive (pointer-events-none)
- Back button is interactive (pointer-events-auto)
- Semi-transparent white background on overlay elements

---

## Components

### AnimatedGrid

**Location:** `src/components/AnimatedGrid.tsx`

Main grid container and orchestrator for the animated grid system.

**Responsibilities:**

- Renders full-screen CSS Grid layout
- Manages grid cell generation based on viewport dimensions
- Handles responsive configuration based on screen size
- Coordinates animations via hooks and utilities
- Debounced window resize handling (250ms)

**Responsive Configuration:**

- Mobile (< 768px): 60px cells, fewer cells for performance
- Tablet (< 1024px): 70px cells, medium coverage
- Desktop (≥ 1024px): 60px cells, maximum coverage

**State Management:**

- `containerRef`: Reference to grid container
- `cellRefs`: Array of references to individual cells
- `gridData`: Calculated dimensions and cell positions
- `config`: Current responsive configuration
- `mousePosition`: Tracked via useMousePosition hook

**Grid Calculation:**

- Columns: `Math.floor((viewportWidth + gap) / (cellSize + gap))`
- Rows: `Math.ceil((viewportHeight + gap) / (cellSize + gap)) + 1`
- Each cell center position is calculated for distance-based animations

---

### GridCell

**Location:** `src/components/GridCell.tsx`

Individual grid cell component optimized for performance.

**Features:**

- Renders a single responsive square cell
- Memoized with `React.memo()` to prevent unnecessary re-renders
- Forwards ref for direct DOM manipulation by parent
- Applies CSS transforms via inline styles

**Styling:**

- Configurable size (60-70px based on breakpoint)
- Color: Dark gray (#2d3748)
- Border radius: 2px
- Transform origin: center center
- CSS transitions: 150ms ease-out for transforms and opacity
- GPU acceleration via `backfaceVisibility: hidden`

**Props:**

- `cellData`: Cell metadata (id, row, column, center position)
- `config`: Grid configuration object

**Performance Optimizations:**

- Memoization prevents re-renders
- Direct DOM manipulation via refs
- CSS transitions instead of JavaScript animations
- Minimal state management

---

## Hooks

### useMousePosition

**Location:** `src/hooks/useMousePosition.ts`

Tracks mouse cursor position efficiently using requestAnimationFrame.

**Returns:** `{x: number, y: number}` - Current mouse coordinates

**Implementation:**

- Initial position: `{x: -10000, y: -10000}` (off-screen to avoid initial animation)
- Throttled updates using RAF (requestAnimationFrame)
- Passive event listeners for better scroll performance
- Cleans up event listeners and pending RAF on unmount

**Performance:**

- RAF throttling ensures max one update per frame (~60fps)
- Passive listeners reduce jank during scrolling

---

### useGridAnimation

**Location:** `src/hooks/useGridAnimation.ts`

Applies animations to grid cells based on mouse position.

**Responsibilities:**

- Continuously updates cell transforms based on cursor distance
- Uses requestAnimationFrame for smooth 60fps animations
- Applies scale, rotation, and opacity transforms

**Animation Behavior:**

- Calculates distance from cursor to each cell center
- Calls `calculateTransform()` utility for each cell
- Applies transforms directly to DOM: `scale(${s}) rotateX(${rx}deg) rotateY(${ry}deg)`
- Only updates when mouse position changes
- Cancels previous animation frames to prevent queue buildup

**Transforms Applied:**

- **Scale:** Cells grow larger when cursor is near
- **RotateX/RotateY:** 3D perspective tilt effect toward cursor
- **Opacity:** Cells fade when far from cursor

**Dependencies:**

- `cellRefs`: Array of DOM element references
- `mousePosition`: Current cursor location from useMousePosition
- `cells`: Array of cell data with center positions
- `config`: Grid configuration with animation parameters

---

## Types

**Location:** `src/types/grid.types.ts`

Comprehensive TypeScript type definitions:

```typescript
MousePosition // { x: number, y: number }
CellPosition // { x: number, y: number } - cell center coordinates
CellData // Cell metadata: id, row, column, center position
GridConfig // Configuration: cellSize, gap, colors, animation parameters
TransformResult // Animation values: scale, opacity, rotateX, rotateY
GridDimensions // Grid structure: rows, columns, cells array
```

---

## Utilities

### gridCalculations.ts

**Location:** `src/utils/gridCalculations.ts`

Mathematical calculations and grid utilities.

**Functions:**

#### calculateDistance(cursor, cellCenter)

- Euclidean distance formula: `sqrt((dx)² + (dy)²)`
- Determines influence radius for animations

#### calculateTransform(distance, cursor, cellCenter, config)

- Calculates animation transforms for a cell
- **Influence:** Linear falloff from 1 (at cursor) to 0 (beyond maxInfluenceRadius)
- **Easing:** Exponential easing with power 1.5 for dramatic near-cursor effects
- **Scale:** `1 + influence * (maxScale - 1)`
- **Opacity:** `minOpacity + influence * (1 - minOpacity)`
- **Rotation:** Normalized direction vector from cell to cursor, multiplied by angle
- Returns: `TransformResult` object with scale, opacity, rotateX, rotateY

#### calculateGridDimensions(viewportWidth, viewportHeight, config)

- Calculates number of cells that fit in viewport
- Generates `CellData` array with calculated center positions
- Used on mount and resize to regenerate grid

#### debounce<T>(func, wait)

- Generic debounce utility for performance
- Used for window resize event handling (250ms)

---

### constants.ts

**Location:** `src/utils/constants.ts`

Responsive configuration presets.

**Export:** `GRID_CONFIG` - Dynamically selected based on `window.innerWidth`

**Responsive Breakpoints:**

- **Mobile** (< 768px): 40px cells, smaller influence radius
- **Tablet** (< 1024px): 50px cells, medium influence
- **Desktop** (≥ 1024px): 60px cells, maximum effect radius

---

## Root Files

### App.tsx

**Location:** `src/App.tsx`

Main application router using React Router v7.

**Routes:**

- `/` → HomePage
- `/perspective-tilt` → PerspectiveTiltGrid

---

### main.tsx

**Location:** `src/main.tsx`

React application entry point.

**Features:**

- Renders React app into `#root` element
- Wraps app in `StrictMode` for development warnings
- Imports global styles from index.css

---

### index.html

**Location:** `index.html`

HTML document root for single-page application.

**Features:**

- Container div with id `#root`
- Module script loading `src/main.tsx`
- UTF-8 charset and viewport meta tags

---

### index.css

**Location:** `src/index.css`

Global styles and Tailwind CSS integration.

**Contents:**

- `@import "tailwindcss"` directive
- Full viewport coverage for html, body, #root (100% width/height, overflow hidden)
- System font stack for cross-platform typography
- Smooth font rendering settings

---

## Build Configuration

### vite.config.ts

- Vite 7.3.0 as build tool and dev server
- React plugin for JSX/TSX support
- Tailwind CSS vite plugin for styling

### tsconfig.json

- Target: ES2020
- Module: ESNext
- Strict TypeScript mode enabled
- JSX: react-jsx
- No unused variables/parameters allowed
- Bundler module resolution

---

## Key Dependencies

### Production

- `react@19.2.3` - UI framework
- `react-dom@19.2.3` - React DOM rendering
- `react-router-dom@7.11.0` - Client-side routing
- `gsap@3.14.2` - Animation library (installed but not currently used)
- `@tailwindcss/vite@4.1.18` - Tailwind CSS integration

### Development

- `typescript@5.9.3` - Type checking
- `vite@7.3.0` - Build tool and dev server
- `@vitejs/plugin-react@5.1.2` - React integration
- `tailwindcss@4.1.18` - CSS utility framework
- `postcss@8.5.6` - CSS processing
- `autoprefixer@10.4.23` - CSS vendor prefixes

---

## Architecture

### Design Pattern

- **Modular Component Architecture:** Reusable, composable React components
- **Custom Hooks:** Encapsulated logic for animations and mouse tracking
- **Utility Functions:** Separated mathematical calculations from components
- **Type Safety:** Full TypeScript coverage with comprehensive type definitions

### Data Flow

1. Mouse movement detected by `useMousePosition` hook
2. Grid component passes mouse position to `useGridAnimation` hook
3. Animation hook calculates transforms for each cell using `gridCalculations` utilities
4. Transforms applied directly to DOM elements via ref manipulation
5. CSS transitions provide smooth visual feedback

### Performance Optimizations

- RequestAnimationFrame throttling for mouse tracking and animations
- Memoized GridCell components with `React.memo()`
- Direct DOM manipulation via refs (avoiding React re-renders)
- CSS transitions instead of JavaScript animations
- Debounced resize events (250ms)
- Responsive configuration reduces cell count on mobile devices
- GPU acceleration via CSS transforms
- Passive event listeners for better scroll performance

### Extensibility

- HomePage designed to accommodate multiple grid variations
- Placeholder comments for planned future animations (Wave Grid, etc.)
- Constants file for easy configuration adjustments
- Responsive breakpoints easily customizable
- Modular hook and utility structure for new animation types

---

## Technology Stack

- **Frontend:** React 19 with TypeScript
- **Styling:** Tailwind CSS v4 with PostCSS
- **Routing:** React Router v7
- **Build Tool:** Vite 7
- **Animation:** CSS transforms, RAF throttling, custom hooks
- **Type Safety:** TypeScript 5.9 with strict mode

---

## Development Commands

```bash
npm install        # Install dependencies
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

---

## Project Purpose

This is a performance-optimized animation showcase project demonstrating interactive 3D grid effects. The architecture is designed to be extensible, allowing for easy addition of new grid animation variations while maintaining high performance through optimized rendering and animation techniques.

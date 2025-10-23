# Ad Wizard Pro - Design Guidelines

## Visual Design System

### Color System (Semantic Tokens)

**Backgrounds & Surfaces:**
- Page Background: #FFFFFF
- Surface (Cards/Panels): #F8FAFC
- Border Default: #E6EEF8
- Border Focused: #CBD5E1

**Text:**
- Primary: #0B1F2F
- Secondary: #516B82

**Brand & Interactive:**
- Primary: #0B4F9B (Default), #083E7A (Hover), #062E5C (Active)
- Secondary: #0B7285 (Default), #095B68 (Hover)
- Success: #10B981
- Error: #EF4444
- Disabled: #CBD5E1
- Focus Ring: 2px solid primary at 40% opacity

**Accessibility:**
- Primary vs white contrast: 4.8:1 (AA compliant for 14px+)

### Typography Scale (Inter Font Family)

- **Display:** 40px / 48px line-height / 700 weight
- **H1:** 28px / 36px / 700
- **H2:** 18px / 26px / 600
- **H3:** 16px / 22px / 600
- **Body Large:** 15px / 22px / 400
- **Body Regular:** 14px / 20px / 400
- **Caption:** 12px / 16px / 400, letter-spacing 0.2px

### Component Specifications

**Buttons:**
- Height: 44px
- Padding: 0 16px
- Border Radius: 8px
- Min-width: 88px
- Primary: Primary background with white text
- Secondary: Transparent with primary border
- Hover: scale(1.03) with 200ms cubic-bezier(0.4,0,0.2,1)

**Input Fields:**
- Height: 40px
- Padding: 8px 12px
- Border Radius: 8px
- Border: 1px solid border token
- Focus State: 2px primary ring

**Cards:**
- Border Radius: 12px
- Padding: 16px
- Background: Surface token
- Shadow: 0 4px 10px rgba(11,79,155,0.06)

**Avatars:**
- Sizes: 40px / 32px circular
- Active State: 2px border

### Layout System

**Grid Structure:**
- CSS Grid with 12 columns for content
- Main canvas view: 3-column responsive grid
  - Left rail: 280px
  - Center canvas: Flexible
  - Right panel: 320px

**Responsive Breakpoints:**
- Desktop (≥1200px): 3-column layout
- Tablet (768-1199px): 2-column with collapsible rail
- Mobile (<768px): Single column with collapsible toolbars

**Spacing Scale:** 4, 8, 12, 16, 24, 32, 40, 64px

### Interaction & Motion

**Transitions:**
- Standard: 200ms with cubic-bezier(0.4,0,0.2,1)
- Crossfades: 300ms opacity transition

**Interactive States:**
- Hover: scale(1.03) on cards and buttons
- Drag-and-drop: translateY(-8px) with 16px shadow
- Loading: Skeleton screens for panels, spinners for jobs, progress bars for exports

## Application Structure

### Key Screens & Layouts

**Landing Page:**
- Hero: 1200px max-width container
- Left column: 420px uploader section
- Right column: ~640px live mockup canvas
- CSS gradient overlay: linear-gradient(180deg, rgba(0,0,0,0.0) 0%, rgba(0,0,0,0.25) 100%)
- Hero headline: Inter Bold 28px / 36px
- Subheadline: Inter Medium 18px / 26px
- CTAs: Primary "Upload" and Secondary "Explore Templates" (44px height, 8px radius)

**Dashboard:**
- Left sidebar navigation
- Main grid: Recent projects
- Quick-create CTA
- Usage metrics card

**Ad Creator Canvas:**
- Top bar: Project title, save, export buttons
- Left rail: Uploader, recent uploads, assets (vertical)
- Center: Large canvas with rulers, zoom controls top-right
- Right panel: Stacked sections
  - Suggestions (carousel of models/poses/scenes)
  - Customization (text, colors, layout presets)
  - Licensing (selected assets with badges)
- Bottom: Job status bar and version history

**Asset Library:**
- Search bar at top
- Filter chips row (license type, orientation)
- Grid results: 3-up tablet / 5-up desktop
- Each card: Thumbnail, license type badge, add button

**Admin Review:**
- Table layout with flagged composites
- Columns: Thumbnail, reason, user/project link
- Actions: Approve, re-run, request human fix

### Component Hierarchy

```
App
└── NavBar
└── Router
    └── WorkspacePage
        ├── SidebarNav
        ├── MainContent
        │   ├── ProjectHeader
        │   ├── CanvasArea
        │   │   ├── CanvasViewport
        │   │   └── LayerControls
        │   └── RightPanel
        │       ├── SuggestionsPanel
        │       └── CustomizePanel
        └── Footer
```

## Images & Visual Assets

**Hero Section:**
- Large hero image showcasing product mockup examples
- Split layout with image on right side (~640px width)
- Image should demonstrate the platform's output quality

**Dashboard:**
- Project thumbnails in grid
- Preview images for recent work

**Canvas Area:**
- Real-time composite previews
- Asset thumbnails in left rail
- Model/pose/scene suggestion thumbnails in right panel

**Asset Library:**
- High-quality asset preview images in grid
- Thumbnail images for search results

All images should be optimized, use appropriate formats (WebP with fallbacks), and implement lazy loading for performance.
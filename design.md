# Panther AI - Design System

## Design Philosophy

### Visual Language
- **Modern Minimalism**: Clean, uncluttered interface with purposeful white space
- **Professional Elegance**: Sophisticated color palette that conveys trust and innovation
- **Tech-Forward Aesthetic**: Cutting-edge visual elements that reflect AI capabilities
- **User-Centric Design**: Intuitive navigation with clear visual hierarchy

### Color Palette
- **Primary**: Deep Slate Blue (#1e293b) - Professional, trustworthy base
- **Secondary**: Cool Teal (#0891b2) - Modern accent for interactive elements
- **Accent**: Electric Cyan (#06b6d4) - Highlights and active states
- **Neutral**: Light Gray (#f8fafc) - Background and subtle elements
- **Text**: Charcoal (#374151) - High contrast readability
- **Success**: Emerald (#10b981) - Completion states
- **Warning**: Amber (#f59e0b) - Alerts and notifications

### Typography
- **Display Font**: "Inter" - Clean, modern sans-serif for headings
- **Body Font**: "Inter" - Consistent typography throughout
- **Code Font**: "JetBrains Mono" - For API keys and technical elements
- **Font Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## Visual Effects & Styling

### Used Libraries
- **Anime.js**: Smooth micro-interactions and state transitions
- **Splitting.js**: Text animation effects for headings
- **ECharts.js**: Data visualization for generation statistics
- **Pixi.js**: Particle effects and visual enhancements
- **p5.js**: Dynamic background elements
- **Typed.js**: Typewriter effects for hero text
- **Splide**: Image carousel for generated results

### Animation Strategy
- **Subtle Entrance**: Elements fade in with slight upward motion (16px)
- **Hover States**: 3D tilt effects on cards, glow on buttons
- **Loading States**: Smooth progress indicators with particle effects
- **Transitions**: 200-300ms easing for all state changes
- **Micro-interactions**: Button press feedback, form validation animations

### Header Effect
- **Gradient Background**: Animated aurora-style gradient flow
- **Particle System**: Subtle floating particles using p5.js
- **Depth Layers**: Parallax scrolling effect for visual depth
- **Dynamic Lighting**: Subtle light rays that follow cursor movement

### Component Styling
- **Cards**: Glassmorphism effect with subtle blur and border
- **Buttons**: Gradient backgrounds with hover glow effects
- **Forms**: Floating labels with focus animations
- **Images**: Ken Burns effect on hover with overlay information
- **Navigation**: Smooth underline animations for active states

### Layout Principles
- **Grid System**: 12-column responsive grid with consistent gutters
- **Spacing**: 8px base unit system for consistent rhythm
- **Breakpoints**: Mobile-first responsive design
- **Content Hierarchy**: Clear visual weight distribution
- **White Space**: Generous padding for breathing room

### Interactive Elements
- **Generation Button**: Pulsing animation when processing
- **Progress Bars**: Smooth fill animations with particle trails
- **Image Grid**: Masonry layout with staggered loading animations
- **Modal Dialogs**: Backdrop blur with scale-in animation
- **Tooltips**: Subtle fade-in with directional arrows

### Background Treatment
- **Consistent Base**: Solid slate blue background throughout
- **Decorative Elements**: Subtle geometric patterns in corners
- **Section Differentiation**: Slight tonal variations rather than color changes
- **Visual Interest**: Animated gradient overlays on scroll

### Mobile Considerations
- **Touch Targets**: Minimum 44px for all interactive elements
- **Gesture Support**: Swipe navigation for image galleries
- **Responsive Typography**: Fluid scaling based on viewport
- **Performance**: Optimized animations for mobile devices
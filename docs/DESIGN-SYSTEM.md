# DSR — BEYOND THE ORDINARY

## DESIGN SYSTEM

Version: 1.0
Status: Initial Design Foundation

---

# 1. PURPOSE

The DSR Design System establishes consistent visual,
interactive, responsive, and accessibility standards
across the entire portfolio.

All reusable frontend components should follow this
design system.

The system will evolve through prototyping, testing,
and continuous refinement.

---

# 2. COLOR TOKENS

## Background Colors

background-primary: #050509
background-secondary: #101729
background-elevated: #151522
background-surface: #0D0D16

## Accent Colors

accent-primary: #7955FF
accent-secondary: #40DFFF
accent-hover: #947AFF
accent-soft: #A895FF

## Text Colors

text-primary: #E8ECF5
text-secondary: #9CA3B5
text-muted: #737D92
text-inverse: #050509

## Border Colors

border-default: #262638
border-subtle: #1C1C2A
border-interactive: #7955FF

## Semantic Colors

success: #34D399
warning: #FBBF24
error: #F87171
information: #60A5FA

Semantic colors must communicate meaning and must
not be used purely for decoration.

Text and background combinations must be tested
for appropriate contrast before approval.

---

# 3. GRADIENT SYSTEM

## Primary Atmospheric Gradient

Obsidian black to midnight blue.

## Signature Accent Gradient

Electric violet to digital cyan.

## Ambient Lighting Gradient

Transparent radial gradients using controlled
violet and cyan illumination.

## Surface Gradient

Subtle transitions between dark surface colors.

Gradients must enhance visual depth without
reducing content readability.

---

# 4. TYPOGRAPHY SYSTEM

## Display Font

Space Grotesk

Usage:

- Hero headlines
- Major section headings
- Brand statements
- Project titles

## Interface Font

Inter

Usage:

- Paragraphs
- Navigation
- Buttons
- Forms
- Descriptions
- Professional information

## Technical Font

JetBrains Mono

Usage:

- Code fragments
- Terminal
- Technical labels
- System information

## Font Fallbacks

Display:
Space Grotesk, Arial, sans-serif

Interface:
Inter, Arial, sans-serif

Technical:
JetBrains Mono, Consolas, monospace

Final font files and loading strategies must be
optimized and licensing requirements verified.

---

# 5. TYPOGRAPHY SCALE

Initial desktop typography tokens:

display-xl: 112px
display-lg: 88px
display-md: 64px
heading-xl: 48px
heading-lg: 36px
heading-md: 28px
heading-sm: 22px
body-lg: 18px
body-md: 16px
body-sm: 14px
caption: 12px

## Font Weights

regular: 400
medium: 500
semibold: 600
bold: 700

## Line Heights

display: 1.05
heading: 1.2
body: 1.6
technical: 1.5

Typography must use responsive sizing where
appropriate.

Large display typography must not overflow
smaller screens.

---

# 6. SPACING SYSTEM

The spacing system uses a 4px base unit.

space-0: 0px
space-1: 4px
space-2: 8px
space-3: 12px
space-4: 16px
space-5: 20px
space-6: 24px
space-8: 32px
space-10: 40px
space-12: 48px
space-16: 64px
space-20: 80px
space-24: 96px
space-32: 128px
space-40: 160px

Spacing should create visual rhythm and clear
relationships between interface elements.

---

# 7. LAYOUT SYSTEM

## Desktop

- 12-column layout grid
- Maximum content width: 1440px
- Standard content width: 1280px
- Initial horizontal padding: 64px

## Tablet

- 8-column layout grid
- Initial horizontal padding: 32px

## Mobile

- 4-column layout grid
- Initial horizontal padding: 20px

## Section Spacing

Desktop: 120px to 160px
Tablet: 80px to 120px
Mobile: 64px to 96px

Full-screen cinematic sections may use custom
layouts when appropriate.

Essential content must remain within readable
and accessible boundaries.

---

# 8. RESPONSIVE BREAKPOINTS

mobile-small: 320px
mobile: 480px
tablet: 768px
laptop: 1024px
desktop: 1280px
desktop-large: 1536px
ultrawide: 1920px

Breakpoints are initial reference points.

Layouts should respond to available content space
rather than relying exclusively on device categories.

Horizontal overflow must be prevented.

---

# 9. BORDER RADIUS SYSTEM

radius-none: 0px
radius-xs: 4px
radius-sm: 8px
radius-md: 12px
radius-lg: 16px
radius-xl: 24px
radius-2xl: 32px
radius-full: 9999px

Rounded corners should be used intentionally.

Not every component requires rounded corners.

---

# 10. SHADOW AND GLOW SYSTEM

## Surface Shadow

0 8px 24px rgba(0, 0, 0, 0.20)

## Elevated Shadow

0 16px 48px rgba(0, 0, 0, 0.35)

## Deep Cinematic Shadow

0 24px 80px rgba(0, 0, 0, 0.50)

## Violet Glow

0 0 24px rgba(121, 85, 255, 0.25)

## Cyan Glow

0 0 24px rgba(64, 223, 255, 0.20)

## Interactive Glow

0 0 32px rgba(121, 85, 255, 0.40)

Glows should be selective and controlled.

Avoid excessive neon effects and unnecessary
visual noise.

---

# 11. BUTTON SYSTEM

## Primary Button

Purpose:

- Main calls to action
- Important navigation
- Primary form actions

Characteristics:

- Strong visual hierarchy
- Accent background
- Accessible text contrast
- Subtle hover animation
- Clear focus indicator

## Secondary Button

Characteristics:

- Transparent or subtle background
- Visible border
- Controlled hover illumination
- Clear typography

## Ghost Button

Characteristics:

- Minimal visual appearance
- Suitable for secondary interactions
- Clear hover and focus feedback

## Icon Button

Characteristics:

- Recognizable icon
- Accessible label
- Visible interaction feedback
- Appropriate touch target

## Button States

- Default
- Hover
- Active
- Focus-visible
- Disabled
- Loading

Interactive targets should preferably be at least
44px by 44px.

---

# 12. COMPONENT SYSTEM

Planned reusable components:

- Button
- IconButton
- SectionHeading
- Container
- Navigation
- MobileMenu
- ModeSwitcher
- ProjectCard
- ProjectShowcase
- TechnologyBadge
- TimelineItem
- Modal
- Tooltip
- Input
- Textarea
- Select
- FormMessage
- LoadingIndicator
- Skeleton
- ErrorState
- EmptyState
- Terminal
- Footer

Components should be reusable, accessible,
maintainable, and consistently styled.

---

# 13. GLASS SURFACE SYSTEM

Glass surfaces may use:

- Translucent dark backgrounds
- Subtle borders
- Controlled backdrop blur
- Soft shadows
- Minimal reflections

Initial blur values:

blur-sm: 8px
blur-md: 16px
blur-lg: 24px

Glass effects must not compromise readability
or significantly reduce rendering performance.

Provide solid background alternatives where needed.

---

# 14. MOTION TOKENS

duration-instant: 0ms
duration-fast: 120ms
duration-normal: 200ms
duration-medium: 350ms
duration-slow: 600ms
duration-cinematic: 1000ms
duration-reveal: 1200ms

## Easing Functions

ease-standard:
cubic-bezier(0.4, 0, 0.2, 1)

ease-enter:
cubic-bezier(0, 0, 0.2, 1)

ease-exit:
cubic-bezier(0.4, 0, 1, 1)

ease-cinematic:
cubic-bezier(0.22, 1, 0.36, 1)

ease-smooth:
cubic-bezier(0.65, 0, 0.35, 1)

Animation values may be refined after visual testing.

---

# 15. ANIMATION PRINCIPLES

- Prefer transform and opacity animations.
- Avoid unnecessary layout recalculation.
- Maintain consistent motion language.
- Keep interaction feedback responsive.
- Avoid excessive simultaneous animations.
- Pause expensive offscreen animations.
- Respect reduced-motion preferences.
- Never hide essential content behind animations.
- Provide controls for persistent decorative motion.

Animations must improve the overall experience.

---

# 16. LAYERING SYSTEM

z-background: 0
z-decoration: 10
z-content: 20
z-navigation: 100
z-dropdown: 200
z-overlay: 300
z-modal: 400
z-tooltip: 500
z-intro: 600

Layering must be controlled through predictable
stacking contexts.

Avoid arbitrary large z-index values.

---

# 17. ICONOGRAPHY

Initial interface icon library:

Lucide

Icon sizes:

icon-xs: 12px
icon-sm: 16px
icon-md: 20px
icon-lg: 24px
icon-xl: 32px
icon-2xl: 48px

Icons should maintain consistent visual weight.

Technology logos may use approved brand assets.

Decorative icons should be hidden from assistive
technology where appropriate.

Meaningful icon-only controls require accessible names.

---

# 18. BACKGROUND COMPONENTS

Planned reusable background systems:

- AmbientBackground
- StarField
- ParticleField
- GradientAtmosphere
- CodeFragments
- GridEnvironment
- InteractiveLighting
- NoiseTexture
- WebGLScene

Background components must support:

- Responsive behavior
- Adaptive rendering quality
- Reduced-motion settings
- Non-WebGL fallback
- Performance optimization

Background graphics must not obstruct interaction
with foreground content.

---

# 19. 3D QUALITY LEVELS

## High Quality

- Advanced shaders
- Higher particle density
- Rich lighting
- Full supported visual effects

## Balanced Quality

- Optimized shaders
- Moderate particle density
- Reduced expensive effects

## Low Quality

- Lightweight geometry
- Minimal particle density
- Simplified lighting

## Static Mode

- Static visual compositions
- CSS-based alternatives
- No continuous 3D animation

Quality selection should consider device capabilities,
visitor preferences, and measured performance.

---

# 20. FORM DESIGN

All forms must provide:

- Visible labels
- Clear input boundaries
- Appropriate input types
- Accessible focus states
- Validation feedback
- Error descriptions
- Loading feedback
- Success confirmation
- Keyboard accessibility

Placeholder text must not replace form labels.

Validation messages must not rely on color alone.

---

# 21. ACCESSIBILITY STANDARDS

Target: WCAG 2.2 AA.

Requirements:

- Minimum 4.5:1 contrast for normal text.
- Minimum 3:1 contrast for qualifying large text.
- Appropriate non-text contrast.
- Visible keyboard focus.
- Semantic HTML.
- Accessible interactive controls.
- Reduced-motion alternatives.
- Screen reader compatibility.
- Accessible forms.
- Touch-friendly controls.
- No unexpected audio.
- No harmful flashing effects.

All design tokens and components must be tested
in their actual usage contexts.

---

# 22. DESIGN TOKEN IMPLEMENTATION

The design system will be implemented using:

- CSS custom properties
- Global styles
- Tailwind CSS theme integration
- Reusable React components
- Shared motion configurations
- Responsive typography
- Shared graphics configurations

Avoid repeatedly hardcoding colors, spacing,
animation durations, and other shared values.

Maintain a consistent source of truth for
design-related configuration.

---

# 23. EXPERIENCE SETTINGS

Planned visitor preferences:

- Experience Mode
- Recruiter Mode
- Reduced Motion
- Graphics Quality
- Optional Sound

Preferences may be stored locally where appropriate.

The website must respect system accessibility
preferences.

Essential content must remain available regardless
of selected experience settings.

---

# 24. PERFORMANCE RULES

- Avoid unnecessary rendering.
- Optimize visual assets.
- Lazy-load expensive components.
- Use efficient animation techniques.
- Minimize unnecessary dependencies.
- Optimize font loading.
- Limit expensive blur and shadow effects.
- Adapt graphics quality.
- Test on representative mobile devices.

Visual quality and performance must be treated
as complementary engineering requirements.

---

# 25. COMPONENT APPROVAL CHECKLIST

Before approving a reusable component:

- Visual consistency
- Responsive behavior
- Keyboard accessibility
- Screen reader compatibility
- Appropriate contrast
- Hover and focus states
- Error and loading states where applicable
- Reduced-motion compatibility
- Performance
- Maintainability

Components must not be considered complete
solely because they look visually attractive.

---

# 26. DESIGN SYSTEM PRINCIPLE

Consistency creates identity.

Precision creates quality.

Purpose creates meaningful experiences.

Every component must contribute to the same
coherent DSR digital universe.

---

DSR — BEYOND THE ORDINARY

END OF DESIGN SYSTEM

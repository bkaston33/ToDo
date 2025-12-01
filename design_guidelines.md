# Task Management Dashboard Design Guidelines

## Design Approach

**Selected Approach:** Design System + Reference-Based Hybrid
- Primary inspiration: Linear's clean typography and spatial efficiency, Notion's card-based organization, Todoist's progress visualization
- Rationale: Utility-focused productivity tool requiring clear information hierarchy, efficient task scanning, and motivating progress displays
- Key principle: Information density balanced with visual clarity - users should quickly scan tasks while seeing meaningful progress

## Typography System

**Font Families:**
- Primary: Inter or 'system-ui' for UI elements, task text
- Accent: Manrope or Satoshi for statistics, large numbers in progress displays

**Type Scale:**
- Dashboard header/stats: text-3xl to text-4xl (bold)
- Task titles: text-base to text-lg (medium weight)
- Task descriptions: text-sm (regular weight)
- Category badges: text-xs to text-sm (medium, uppercase tracking-wide)
- Metadata (dates, priority): text-xs to text-sm (regular)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Component padding: p-4 to p-6
- Card spacing: gap-4 between task cards
- Section margins: mb-8 to mb-12 between major sections
- Form inputs: px-4 py-3

**Grid Structure:**
- Desktop: Two-column layout - main task area (2/3 width) + sidebar with stats/filters (1/3 width)
- Tablet: Single column with stats panel above task list
- Mobile: Full-width stacked layout

**Container:**
- Max width: max-w-7xl
- Horizontal padding: px-4 md:px-6 lg:px-8

## Component Library

### Dashboard Header
- Sticky top navigation with app title and quick-add task button
- Height: h-16, slight elevation/border separation
- Right-aligned action buttons

### Statistics Panel (Sidebar or Top)
- Grid of stat cards: 2x2 on desktop, stacked on mobile
- Each card: rounded-lg, p-6, min-h-32
- Large number display (text-3xl bold) with label beneath (text-sm)
- Circular progress ring for overall completion (120x120px)
- Category breakdown with horizontal progress bars (h-2, rounded-full)

### Task Creation Form
- Floating card or inline expandable section
- Input fields with clear labels above
- Dropdown for category (with colored dot indicators)
- Radio buttons or pills for priority selection
- Form spacing: space-y-4
- Submit button: full-width on mobile, auto on desktop

### Task Card/List Item
- Border-left accent (w-1) in category color
- Padding: p-4 to p-5
- Layout: checkbox (left) → content (flex-grow) → actions (right)
- Title on top row, metadata below (flex items with gap-3)
- Description: truncate with "show more" if long
- Hover state: subtle elevation change
- Spacing between cards: space-y-3

### Category Filter Bar
- Horizontal scroll on mobile, wrapped flex on desktop
- Pill buttons with category count badges
- Gap between pills: gap-2
- Active state: filled background, inactive: bordered outline

### Progress Visualization
- Overall progress: Large circular chart or horizontal bar at top
- Per-category: Stacked horizontal bars with percentage labels
- Use smooth transitions for progress updates
- Height for bars: h-3 to h-4

### Modals
- Delete confirmation: Centered modal, max-w-md
- Edit task: Similar to creation form, centered or slide-in panel
- Backdrop: Semi-transparent overlay
- Modal padding: p-6 to p-8

## Interaction Patterns

**Task Management:**
- Checkbox click: Immediate visual feedback with strikethrough animation
- Edit: Inline editing or modal based on complexity
- Delete: Icon button → confirmation modal with "Cancel" and "Delete" actions

**Filtering:**
- Instant filter application on category selection
- Clear visual indication of active filters
- "Clear all" option when filters applied

**Form Validation:**
- Inline error messages below inputs
- Required field indicators
- Disabled submit until valid

## Responsive Behavior

**Breakpoints:**
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (hybrid layout)
- Desktop: > 1024px (full two-column layout)

**Mobile Optimizations:**
- Bottom sheet for task creation
- Swipe gestures for task actions (edit/delete)
- Larger touch targets (min h-12 for buttons)
- Simplified stats view (key metrics only)

## Accessibility

- Semantic HTML: proper heading hierarchy (h1 for dashboard title, h2 for sections)
- ARIA labels for icon-only buttons
- Keyboard navigation: Tab order follows visual flow
- Focus indicators: 2px ring on all interactive elements
- Screen reader announcements for progress updates and task completions
- Sufficient contrast ratios for text and interactive elements

## Images

**Hero/Header Image:** No large hero image required for this application dashboard

**Icon Usage:**
- Use Heroicons (outline style) via CDN for all interface icons
- Icon sizes: w-5 h-5 for standard buttons, w-6 h-6 for primary actions
- Category icons: Optional 16x16 icons next to category names

**Visual Elements:**
- Empty state illustrations when no tasks exist (simple, friendly graphics)
- Celebratory icon/graphic when 100% completion achieved
- Use SVG for progress circles and charts

## Animation Guidelines

**Minimal, Purposeful Animations:**
- Task completion: Subtle fade + strikethrough (200ms)
- Card hover: Transform scale (1.01) and shadow (150ms)
- Progress bar fills: Smooth transition (300ms ease-out)
- Modal entry/exit: Fade + scale (200ms)
- No scrolling animations or parallax effects
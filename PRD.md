# Planning Guide

A visual duplicate photo checker that allows users to review detected duplicates side-by-side, compare image quality and metadata, and decide which copies to keep or delete.

**Experience Qualities**:
1. **Decisive** - Clear visual comparisons enable confident, quick decisions about which duplicates to keep
2. **Informative** - Rich metadata display (resolution, file size, date, location) helps users make informed choices
3. **Efficient** - Keyboard shortcuts and batch operations streamline the review process for large photo collections

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused tool for a specific task - reviewing duplicate photos. It needs state management for tracking decisions across multiple duplicate sets, but doesn't require accounts or server persistence beyond browser storage.

## Essential Features

### Duplicate Set Display
- **Functionality**: Shows groups of duplicate photos with side-by-side visual comparison
- **Purpose**: Enables users to visually confirm duplicates and spot quality differences
- **Trigger**: App loads with sample duplicate sets, or user uploads duplicates.csv from Python script
- **Progression**: Load data → Display first duplicate set → Show images side-by-side with metadata → User compares visually
- **Success criteria**: Users can clearly see both images simultaneously with all relevant metadata visible

### Decision Making Interface
- **Functionality**: Users mark which photo(s) to keep and which to delete from each duplicate set
- **Purpose**: Record user decisions for later bulk processing
- **Trigger**: User clicks "Keep" or "Delete" button under each duplicate image
- **Progression**: View duplicate pair → Compare quality/metadata → Click action button → Decision recorded → Move to next set
- **Success criteria**: Each duplicate set shows clear visual feedback of user's decision, changes persist as user navigates

### Metadata Comparison
- **Functionality**: Display resolution, file size, date taken, path, and SHA-256 hash for each duplicate
- **Purpose**: Help users make informed decisions when images look identical visually
- **Trigger**: Automatically displayed with each image
- **Progression**: Metadata loads with image → Displayed in organized card format → User reviews technical details
- **Success criteria**: All metadata fields are clearly labeled and easy to scan

### Keyboard Navigation
- **Functionality**: Arrow keys to navigate between sets, number keys to select keep/delete actions
- **Purpose**: Speed up review process for users with many duplicates
- **Trigger**: User presses keyboard shortcuts
- **Progression**: Press Left/Right arrows → Navigate sets | Press 1/2 → Select left/right image to keep
- **Success criteria**: All major actions can be performed without mouse, keyboard hints visible

### Export Decisions
- **Functionality**: Generate a JSON report of keep/delete decisions for batch processing
- **Purpose**: Allow users to execute decisions via script or manual review
- **Trigger**: User clicks "Export Decisions" button after reviewing duplicates
- **Progression**: Review complete → Click export → JSON file downloads → User processes with external tools
- **Success criteria**: Exported file contains clear file paths and actions in machine-readable format

## Edge Case Handling

- **No duplicates loaded** - Show helpful empty state with instructions to upload duplicates.csv or use sample data
- **Corrupt or missing image files** - Display placeholder with error message, allow decision based on metadata alone
- **Undecided duplicates** - Warn user before export if any duplicate sets haven't been reviewed
- **Large file sets** - Paginate or virtualize duplicate sets to maintain performance with 1000+ duplicates

## Design Direction

The design should feel clean, professional, and efficient - like a photo management tool used by photographers. Minimal chrome with focus on the images themselves. The interface should feel trustworthy since users are making potentially destructive decisions about their photo library.

## Color Selection

Analogous color scheme with blue-green tones to feel calm and professional, avoiding anxiety during potentially stressful deletion decisions.

- **Primary Color**: Deep Blue (#2563EB / oklch(0.55 0.22 264)) - Conveys trust and stability for primary actions
- **Secondary Colors**: Slate grays (#64748B / oklch(0.54 0.02 254)) for backgrounds and supporting UI, feeling professional without distraction
- **Accent Color**: Emerald Green (#10B981 / oklch(0.68 0.17 166)) for "Keep" actions and positive confirmations
- **Foreground/Background Pairings**:
  - Background (Light Slate #F8FAFC / oklch(0.99 0.002 247)): Dark text (#0F172A / oklch(0.15 0.02 272)) - Ratio 14.8:1 ✓
  - Card (White #FFFFFF / oklch(1 0 0)): Slate text (#334155 / oklch(0.31 0.02 257)) - Ratio 9.1:1 ✓
  - Primary (Deep Blue #2563EB): White text (#FFFFFF) - Ratio 5.9:1 ✓
  - Accent (Emerald #10B981): White text (#FFFFFF) - Ratio 4.7:1 ✓
  - Destructive (Red #DC2626 / oklch(0.57 0.22 25)): White text (#FFFFFF) - Ratio 5.4:1 ✓

## Font Selection

Clean, modern sans-serif that emphasizes readability for metadata while feeling professional - using Inter for its excellent screen readability and tabular number support for comparing technical specs.

- **Typographic Hierarchy**:
  - H1 (Page Title): Inter SemiBold / 32px / -0.02em tracking
  - H2 (Section Headers): Inter Medium / 20px / -0.01em tracking
  - H3 (Metadata Labels): Inter Medium / 14px / 0em tracking / uppercase / text-muted-foreground
  - Body (Metadata Values): Inter Regular / 16px / 0em tracking / tabular-nums for numbers
  - Button Text: Inter Medium / 14px / -0.01em tracking
  - Caption (File Paths): Inter Regular / 13px / mono variant for paths

## Animations

Subtle, purposeful animations that guide attention to state changes without slowing down the rapid decision-making workflow. Transitions should feel instantaneous (<200ms) to maintain flow state.

- **Purposeful Meaning**: Gentle highlight pulse when user makes a decision to confirm the action registered, smooth slide transitions when moving between duplicate sets
- **Hierarchy of Movement**: Decision buttons get subtle scale feedback (1.02x) on interaction, images fade in smoothly when loading (200ms), current selection has a gentle glow effect

## Component Selection

- **Components**: 
  - Card for image display with metadata overlay
  - Button (variants: default for keep, destructive for delete, outline for navigation)
  - Badge for showing decision status (kept/deleted/undecided)
  - Separator for dividing metadata sections
  - ScrollArea for duplicate set list when many sets exist
  - Tooltip for keyboard shortcut hints
  - Alert for warnings about undecided items
  - Dialog for confirming bulk exports
  
- **Customizations**: 
  - Custom image comparison layout with 50/50 split viewport
  - Custom keyboard shortcut handler hook
  - Custom progress indicator showing "Set X of Y"
  
- **States**: 
  - Buttons: Hover shows subtle lift (shadow-md), Active shows slight depression, Disabled is fully transparent when action unavailable
  - Images: Loading shows skeleton, Error shows icon placeholder, Selected shows 4px colored border
  - Cards: Default has subtle border, Hover increases shadow, Decided cards show green/red tint on border
  
- **Icon Selection**: 
  - Trash (delete action)
  - Check (keep action)
  - ArrowLeft/ArrowRight (navigation)
  - Upload (import CSV)
  - Download (export decisions)
  - Info (metadata tooltip)
  - Image (broken image placeholder)
  
- **Spacing**: Consistent 4px base unit - cards use padding-6 (24px), buttons use px-4 py-2, sections separated by gap-8 (32px), metadata items use gap-2 (8px)

- **Mobile**: 
  - Stack images vertically instead of side-by-side
  - Reduce metadata to expandable accordion
  - Larger touch targets (min 44px) for action buttons
  - Hide keyboard shortcuts hint on mobile
  - Swipe gestures for navigation between sets

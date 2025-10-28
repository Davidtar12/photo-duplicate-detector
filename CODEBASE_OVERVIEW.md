# Photo Duplicate Checker - Codebase Overview

## Project Summary

A React/TypeScript web application for visually reviewing photo duplicates detected by a Python script. Users can compare duplicate images side-by-side, view metadata (resolution, file size, date, location, SHA-256), and decide which photos to keep or delete. Decisions are exported as JSON for batch processing.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **State Management**: React hooks + KV persistence API
- **Icons**: Phosphor Icons
- **Notifications**: Sonner (toast notifications)

## Project Structure

```
/workspaces/spark-template/
├── index.html                      # Main HTML entry point
├── PRD.md                          # Product Requirements Document
├── package.json                    # Dependencies and scripts
├── tailwind.config.js              # Tailwind configuration
├── vite.config.ts                  # Vite bundler config
├── tsconfig.json                   # TypeScript configuration
└── src/
    ├── App.tsx                     # Main application component
    ├── main.tsx                    # React entry point (DO NOT EDIT)
    ├── main.css                    # Structural CSS (DO NOT EDIT)
    ├── index.css                   # Custom theme styles
    ├── components/
    │   ├── Header.tsx              # Top navigation with progress & controls
    │   ├── DuplicateComparison.tsx # Side-by-side duplicate display
    │   ├── ImageCard.tsx           # Individual image display with metadata
    │   ├── EmptyState.tsx          # Initial state when no data loaded
    │   └── ui/                     # shadcn components (40+ pre-installed)
    ├── hooks/
    │   ├── use-keyboard.ts         # Keyboard shortcut handler
    │   └── use-mobile.ts           # Mobile breakpoint detection
    ├── lib/
    │   ├── types.ts                # TypeScript type definitions
    │   ├── helpers.ts              # CSV parsing, sample data, formatters
    │   └── utils.ts                # Utility functions (cn helper)
    └── styles/
        └── theme.css               # Additional theme definitions
```

## Key Files Explained

### `src/App.tsx`
Main application component containing:
- State management for duplicate sets and current index
- CSV file upload handler
- Navigation controls (previous/next)
- Decision update logic (keep/delete)
- Export functionality (JSON download)
- Keyboard shortcut integration

### `src/components/Header.tsx`
Top navigation bar featuring:
- Progress indicator (set X of Y)
- Reviewed/remaining counts
- CSV upload button
- Export decisions button
- Previous/next navigation
- Keyboard shortcuts legend

### `src/components/ImageCard.tsx`
Individual image display card with:
- Image preview with loading/error states
- Decision badges (keep/delete/undecided)
- Metadata display (path, resolution, file size, date, location, SHA-256)
- Keep/Delete action buttons
- Colored border based on decision state

### `src/lib/types.ts`
TypeScript definitions:
- `DuplicateDecision`: 'keep' | 'delete' | 'undecided'
- `DuplicateImage`: path, metadata, decision
- `DuplicateSet`: original + duplicate pair
- `ExportData`: JSON export structure

### `src/lib/helpers.ts`
Helper functions:
- `parseDuplicatesCSV()`: Parse CSV into DuplicateSet[]
- `generateSampleData()`: Create demo data
- `formatFileSize()`: MB formatting
- `formatResolution()`: Megapixel formatting

### `src/hooks/use-keyboard.ts`
Custom hook for keyboard shortcuts:
- Arrow Left/Right: Navigate between sets
- Key 1: Keep original
- Key 2: Keep duplicate

## State Management

The app uses `useKV` from `@github/spark/hooks` for persistent state:

```typescript
const [duplicateSets, setDuplicateSets] = useKV<DuplicateSet[]>('duplicate-sets', [])
```

This persists data between browser sessions. Always use functional updates:

```typescript
setDuplicateSets((currentSets) => {
  // Work with currentSets to avoid stale closure issues
  return newSets
})
```

## CSV Format

Expected CSV structure:
```csv
original,duplicate
/path/to/original/IMG_1234.jpg,/path/to/duplicate/IMG_1234_copy.jpg
/path/to/original/DSC_5678.jpg,/path/to/duplicate/DSC_5678.jpg
```

## Export Format

JSON export structure:
```json
{
  "timestamp": "2024-01-15T10:30:00.000Z",
  "totalSets": 50,
  "reviewed": 45,
  "decisions": [
    {
      "original": "/photos/IMG_1234.jpg",
      "duplicate": "/photos/IMG_1234_copy.jpg",
      "keepOriginal": true,
      "keepDuplicate": false
    }
  ]
}
```

## Design System

### Colors (oklch)
- **Primary**: Blue `oklch(0.55 0.22 264)` - trust, stability
- **Accent**: Emerald `oklch(0.68 0.17 166)` - keep actions
- **Destructive**: Red `oklch(0.57 0.22 25)` - delete actions
- **Background**: Light slate `oklch(0.99 0.002 247)`

### Typography
- **Font**: Inter (imported via Google Fonts in index.html)
- **Hierarchy**: 
  - H1: 32px SemiBold
  - Body: 16px Regular
  - Captions: 13px Regular
  - Tabular numbers for metadata

### Components Used
- Card, Button, Badge, Separator, Alert from shadcn/ui
- Phosphor icons for actions
- Toast notifications via sonner

## User Flow

1. **Load Data**: Upload CSV or use sample data
2. **Review Duplicates**: View side-by-side comparison
3. **Make Decisions**: Click keep/delete or use keyboard shortcuts
4. **Navigate**: Arrow keys or buttons to move between sets
5. **Export**: Download JSON with decisions for batch processing

## Known Limitations

- Images use `file://` protocol (requires local file access)
- No server-side storage (browser-only persistence)
- CSV parsing expects exact "original,duplicate" header format
- Large image sets (1000+) may impact performance

## Development Notes

### Running the App
```bash
npm install
npm run dev
```

### Key Dependencies
- React 19.0.0
- TypeScript 5.7.3
- Tailwind CSS 4.1.11
- Vite 6.3.5
- shadcn/ui components v4
- Phosphor Icons 2.1.7
- Sonner 2.0.1

### File Paths
All file paths must be absolute and prefixed with `/workspaces/spark-template/`

### Best Practices
- Use shadcn components over HTML elements
- Follow existing code patterns and conventions
- Use TypeScript strictly (no `any` types)
- Leverage Tailwind utilities for styling
- Test keyboard shortcuts for accessibility
- Ensure responsive design (mobile/desktop)

## Integration with Python Script

This web app is designed to work with a Python photo organizer script that:
1. Scans directories for duplicate photos
2. Generates a CSV file with duplicate pairs
3. User reviews duplicates in this web interface
4. User exports decisions as JSON
5. Python script processes JSON to delete/keep files

The web app handles only the visual review step - actual file operations should be performed by the Python script based on the exported JSON decisions.

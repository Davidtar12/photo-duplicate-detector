# photo-duplicate-detector

Photo duplicate detection and cleanup utility using perceptual hashing — finds visually similar photos even with different file sizes or minor edits.

## Usage

Open `index.html` in a browser — the app runs entirely client-side.

1. Drag and drop a folder of photos
2. The app scans for duplicates using perceptual hashing
3. Review matches side-by-side
4. Select which copies to delete

## Notes

- Runs entirely in the browser — no photos are uploaded anywhere.
- Uses perceptual hashing (pHash) to catch near-duplicates (resized, slightly edited, re-saved).
- See `PRD.md` for product requirements and `CODEBASE_OVERVIEW.md` for technical architecture.

## Built with

JavaScript · HTML · CSS  
AI-assisted development (Claude, GitHub Copilot) — architecture, requirements, QA validation and debugging by me.

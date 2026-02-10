# Design Specifications: Local-First Notes & Sheets (Updated)

## 1. Core Philosophy
- **Local-First & Frameworkless**: Pure Browser Technology. No heavy frameworks (React/Vue).
- **Privacy & Ownership**: Data lives in local files.
- **Aesthetic**: High-impact "Wow" factor using pure CSS and themes (Space, Puppies, Cats).

## 2. Architecture

### Frontend (The App)
- **Core**: Vanilla JavaScript (ES Modules).
- **Components**: Native Web Components (`HTMLElement`).
- **Styling**: Vanilla CSS with comprehensive CSS Variables for theming.
  - *Theme Engine*: Hot-swappable CSS files or variable sets (Space Dark Mode, Cozy Cat Mode).
- **Storage Layer**:
  - **File System Access API**: Direct read/write to local folders.
  - **Data Format**: Standard `.md` and `.json`/`.csv` files.
  - **State**: Lightweight custom Store (Pub/Sub pattern).

### "Local Sidecar" (Desktop Only)
- A small Node.js script.
- **Role**:
  - Executes CLI commands for AI.
  - (Optionally) Acts as a local Wi-Fi server for Mobile viewing.

## 3. The "Mobile Lite" Strategy
*Challenge: Mobile browsers allow file editing but heavily restrict folder access compared to Desktop.*

**Proposed Options:**
1.  **Wi-Fi Companion Mode**: The Desktop Sidecar serves the app on your local network/Tailscale.
    - *Pros*: Instant access to live Desktop files. No sync conflicts.
    - *Cons*: Desktop must be on.
2.  **Cloud-Native Mode (Google Drive)**: The app integrates the Google Drive API.
    - *Pros*: True offline/cloud sync. Desktop can use File System (fast), Mobile uses API (universally compatible).
    - *Cons*: Requires setting up a Google Cloud Project & Auth.

## 4. Feature Breakdown

### A. Sheets & Grids
- **Implementation**: Custom Grid (Virtual DOM or Canvas).
- **Features**:
  - Freeform placement or structured tables.
  - **Formulas**: A simple recursive descent parser for basic math (`=SUM(A1:B2)`, `=A1*5`).
  - No complex Excel legacy baggage.

### B. Theming System
- Themes define:
  - Colors (Background, Text, Accents)
  - Layout Spacing
  - Background Images/Animations (Starfields, Floating Cats)
- **User Control**: A simple "Theme Picker" dropdown.

## 5. Directory Structure
```text
~/MyNotes/
├── 2024/                 # Time-based
│   └── 05/21/daily.md
├── Sheets/               # Structured Data
│   └── Budget.sheet.json
├── Ideas/                # Topics
└── Assets/               # Shared Media
```

## 6. Open Questions
1.  **Mobile Sync**: Which approach do you prefer?
    - *Option A*: **Wi-Fi Companion** (Easiest to build, creates a "local cloud").
    - *Option B*: **Google Drive API** (More robust for "on the go" but higher setup complexity).
2.  **Formula Scope**: Are simple math (`+ - * /`) and basic aggregations (`SUM`, `AVG`) sufficient?

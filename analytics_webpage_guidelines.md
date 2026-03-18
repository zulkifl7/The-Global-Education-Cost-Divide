# Analytics Research Website (Single Page) Design Guidelines

## 🎯 Overview
Design a **modern, minimal, single-page analytics website** (NOT a dashboard) that presents research findings through structured sections and rich data visualizations.

The page should feel like a **premium data report / interactive research article**, not an admin dashboard.

---

## 🧩 Tech Requirements
- React + TypeScript
- Tailwind CSS
- shadcn/ui structure
- Chart library: Chart.js / Recharts
- Optional: Plotly for advanced visualizations
- Icons: lucide-react (VERY minimal usage)

---

## 🎨 Design Direction

### Core Style
- Minimal, editorial-style layout
- Strong typography hierarchy
- Spacious sections (like a landing page)
- Focus on storytelling with data
- Clean and distraction-free

### Visual Feel
- Similar to:
  - Data storytelling websites
  - Research reports
  - Apple / Stripe-style sections

---

## 🌌 Background & Atmosphere

- Use **subtle animated or patterned backgrounds** (like data particles or grid dots)
- Very low opacity
- Add blur overlays to keep focus on content
- Section-based background variations:
  - Hero: darker gradient or accent color
  - Content: clean white / light gray

---

## 🎨 Color System

### Base Colors
- Light background: #F8FAFC
- Dark text: #0F172A
- Primary: #1E3A8A
- Secondary: #3B82F6
- Accent: #F59E0B
- Success: #10B981

### Chart Colors (IMPORTANT)
Charts must be the **most colorful elements**:
- Blue: #3B82F6
- Emerald: #10B981
- Amber: #F59E0B
- Red: #EF4444
- Purple: #8B5CF6

---

## 📐 Page Structure (SECTION-BASED)

### 1. Hero Section
- Full-width section
- Strong headline (large typography)
- Subheading (1–2 lines)
- Tag/label (e.g., “Data Intelligence Report”)
- Subtle animated background
- Center aligned

---

### 2. Executive Summary
- Centered narrow content
- Clean paragraph text
- Strong section heading
- No cards, just clean typography

---

### 3. Baseline Comparison Section
- Large chart focus
- Wrapped inside a **minimal card**
- Title + small description
- Chart should dominate visually

Card Style:
- White background
- Rounded-2xl
- Soft shadow
- Thin border

---

### 4. Comparison Sections (Grouped Charts)
- Grid layout (2 columns on desktop)
- Each comparison inside a card
- Top border accent color per card

Example:
- Malaysia vs UK
- Malaysia vs Canada
- Malaysia vs Australia

---

### 5. Highlight Section (Living Costs)
- Slight background variation (light gray or soft section block)
- Large stacked chart
- Feels like a featured insight section

---

### 6. Insight Visualization Section
- Advanced chart (scatter / matrix / plot)
- Large container
- Clean surrounding space
- Supporting text above

---

### 7. Conclusion Section
- Full-width gradient background
- High contrast text (white on dark)
- Big summary statement
- Highlight stats (pill cards or badges)

---

### 8. Footer
- Minimal
- Dark background
- Small text

---

## 🧱 Component Structure

Create reusable components:
- SectionWrapper
- ChartCard
- HighlightCard
- StatBadge
- HeaderSection

Follow:
- /components/ui

---

## ✨ UI Details

### Spacing
- Large vertical spacing between sections (py-16 / py-24)
- Consistent max-width (max-w-6xl / max-w-7xl)

### Cards
- rounded-2xl
- soft shadow (shadow-lg or subtle custom)
- light border

### Typography
- Headings: bold / extra-bold
- Subtext: muted gray
- Clean readable fonts (Inter)

---

## 📊 Chart Design Rules

- Charts are the **primary focus elements**
- Use color ONLY inside charts (UI remains minimal)
- Include:
  - Titles
  - Tooltips
  - Labels
- Avoid clutter
- Maintain strong contrast

---

## 📱 Responsiveness

- Mobile:
  - All sections stacked
  - Charts full-width
- Tablet:
  - 2-column grids
- Desktop:
  - Spacious layouts

---

## ⚠️ Important Rules

- This is NOT a dashboard
- Avoid sidebars, widgets, or admin UI patterns
- Avoid too many icons
- Avoid heavy UI elements
- Keep focus on storytelling + data

---

## 🧠 Design Feel Summary

The final design should feel like:
- A **premium research report website**
- A **data storytelling experience**
- Clean, modern, and highly professional

NOT like:
- Admin dashboard
- SaaS control panel

---

## 📌 Implementation Notes

- Convert each section into a React component
- Use Tailwind utility classes for layout
- Integrate charts as reusable components
- Keep animations subtle (fade, slight motion)

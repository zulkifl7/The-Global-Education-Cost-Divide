# Research Article Page Design & Implementation Guidelines

## 1. Objective
This document defines how to convert the research report into a **long-form blog/article page** and integrate it with your **existing charts page**.

Goal:
- Charts page = **data preview + insights**
- Article page = **full research report with references**
- Seamless navigation between both

---

## 2. User Flow Architecture

### Entry Flow
1. User lands on **Charts Page**
2. Scrolls through visual insights
3. Reaches bottom section:
   - CTA: **"Read Full Article"**
4. Click → Redirect to `/research/economic-arbitrage`

### Article Page Flow
1. Hero (Title + Summary)
2. Key Insights Snapshot
3. Full Article Sections
4. Data Tables & Comparisons
5. Cost Modeling Section
6. Conclusion (Synthesis)
7. References (Works Cited)

---

## 3. Charts Page Integration (IMPORTANT)

### Bottom CTA Section (Add This)

```html
<section class="read-full-article">
  <div class="container">
    <h2>Want the Full Research Analysis?</h2>
    <p>
      Explore the complete breakdown of tuition costs, living expenses,
      and global education arbitrage strategies across Malaysia, UK,
      Canada, and Australia.
    </p>

    <a href="/research/economic-arbitrage" class="btn-primary">
      Read Full Article
    </a>
  </div>
</section>
```

### UX Notes
- Add subtle divider before this section
- Use gradient background (light academic tone)
- Button should feel like **premium content unlock**

---

## 4. Article Page Structure (MANDATORY LAYOUT)

### 4.1 Hero Section

**Purpose:** Establish authority + context

**Components:**
- Title (H1)
- Subtitle (short summary)
- Meta info (year, scope, countries)

```html
<section class="article-hero">
  <h1>
    Economic Arbitrage in Global Higher Education
  </h1>
  <p class="subtitle">
    A Comparative Analysis of Malaysia, the United Kingdom,
    Canada, and Australia (2025–2026)
  </p>
</section>
```

---

### 4.2 Executive Summary (VERY IMPORTANT)

**Design:** Highlight box

- 4–6 bullet insights
- Keep scannable

Example:
- Malaysia is 3x–10x cheaper than Western countries
- Branch campuses enable "prestige arbitrage"
- Living costs are 4x lower

---

### 4.3 Section Structure Template

Use this for ALL sections:

```html
<section class="article-section">
  <h2>Section Title</h2>

  <p>Intro paragraph...</p>

  <h3>Subsection</h3>
  <p>Content...</p>

  <!-- Optional Table -->
  <div class="table-wrapper">
    <table>
      <thead>...</thead>
      <tbody>...</tbody>
    </table>
  </div>
</section>
```

---

## 5. Content Section Mapping (FROM YOUR RESEARCH)

### Section 1
**Introduction**
- Global shift in student mobility
- Rising Western costs
- Malaysia as strategic alternative

---

### Section 2
**Malaysia Education Economy**
- 3-tier system:
  - Public
  - Private
  - Foreign Branch Campuses

Use **card layout** for tiers.

---

### Section 3
**Administrative Costs (Malaysia)**

- Convert table into clean UI table
- Highlight “low barrier advantage”

---

### Section 4–6 (CORE CONTENT)

Each country comparison should follow SAME structure:

#### Malaysia vs UK
#### Malaysia vs Canada
#### Malaysia vs Australia

Each includes:
1. Lowest Budget Tier
2. Average Tier
3. Elite Tier

💡 Design Tip:
- Use **tabs or collapsible sections** for tiers
- OR stacked sections with consistent styling

---

### 5.1 Tables Design Rules

- Sticky header
- Alternating row colors
- Highlight Malaysia column

---

### Section 7
**Cost of Living Comparison**

- Convert into:
  - Table
  - AND bar chart (optional)

---

### Section 8
**Total Investment Model**

Make this visual:

- Formula block
- Example calculations
- Comparison cards per country

---

### Section 9
**Qualitative Factors**

Use icon cards:
- Work Rights
- Twinning Programs
- Currency Advantage

---

### Section 10
**Final Synthesis**

- Strong conclusion
- Reinforce Malaysia advantage

---

## 6. References Section (CRITICAL)

### Format

```html
<section class="references">
  <h2>References</h2>

  <ol>
    <li>
      Tuition Fees for Studying in Malaysia 2025
      <a href="#" target="_blank">View Source</a>
    </li>
  </ol>
</section>
```

### Rules
- Use numbered references (as in your report)
- Keep original citation order
- Open links in new tab

---

## 7. UI/UX Design Guidelines

### Typography
- H1: Large, academic
- H2: Section headers
- Body: Highly readable

### Spacing
- Large vertical spacing between sections
- Max width: 800–1000px

### Colors
- White background
- Subtle gray sections
- Accent color for highlights

---

## 8. Performance & Readability

- Lazy load charts
- Collapse long sections (optional)
- Add table scroll on mobile

---

## 9. SEO Optimization

### Must include:
- Meta title
- Meta description
- Structured headings (H1–H3)
- Keywords:
  - study abroad cost comparison
  - Malaysia vs UK education cost
  - cheapest countries to study

---

## 10. Optional Enhancements

- Sticky table of contents (left sidebar)
- "Back to charts" button
- Section progress indicator

---

## 11. Final Deliverable Structure

```
/pages
  /charts.html
  /research/economic-arbitrage.html

/components
  article-section
  comparison-table
  reference-list
```

---

## 12. Summary

You are building a **two-layer experience**:

1. Charts Page → Hook user with insights
2. Article Page → Deliver full research depth

The key success factor:
👉 Clean structure + strong readability + clear navigation

---

If you want next step, I can:
- Turn this into **full HTML + Tailwind code**
- Or build **React components for the entire article page**
- Or design a **premium blog UI (like Medium / Notion style)**


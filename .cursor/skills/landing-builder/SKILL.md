---
name: landing-builder
description: Generate a complete landing page inside an existing React project using a PDF as the main content source when available, or a topic when no PDF is provided. Optionally apply a provided color palette and create structured, editable sections with responsive UI.
argument-hint: "[project-name] [topic or pdf context]"
---

# landing-builder

Generate a complete landing page inside an already initialized React project.

This skill must work inside an existing project located at:

`projects/<PROJECT_NAME>`

Do not initialize a new app.
Do not work at the workspace root.
Do not modify other projects inside `projects/`.

## Required input

- `PROJECT_NAME`: the exact name of the target project folder inside `projects/`

Example:
- If `PROJECT_NAME` is `first-test`, all work must happen inside:
  `projects/first-test`

## Purpose

Use this skill to transform source input into a functional landing page inside an existing React project.

Accepted content inputs:
- `PROJECT_NAME` (required)
- A PDF document containing source content, copy, structure hints, brand references, or images (optional)
- A topic, when no PDF is provided (required if no PDF is provided)
- An optional color palette
- Optional brand or style direction

## Project targeting rules

Before changing files:

1. Verify that `projects/<PROJECT_NAME>` exists
2. Inspect the structure inside `projects/<PROJECT_NAME>`
3. Perform all file creation and updates only inside that folder
4. Do not create files outside `projects/<PROJECT_NAME>`
5. Do not touch sibling projects inside `projects/`

If the target project does not exist, stop and report it clearly.

## Core behavior

The skill must:

1. Inspect the existing project structure first
2. Detect the framework and conventions already present
3. Use the PDF as the primary source of truth when a PDF is available
4. Use the topic as fallback when no PDF is available
5. Apply the provided color palette when available
6. Generate a clean, responsive, accessible landing page
7. Create meaningful sections and editable content
8. Use placeholders only when source content is missing
9. Preserve project structure and avoid unnecessary rewrites

## Input rules

### If a PDF is provided
- Treat the PDF as the main content source
- Extract:
  - value proposition
  - product or service description
  - benefits
  - calls to action
  - target audience clues
  - trust signals
  - FAQs
  - testimonials if present
  - image references if present
- Rewrite source material into concise web copy
- Do not copy raw long-form text into the landing
- If some sections are missing in the PDF, generate reasonable placeholder content and clearly keep it editable

### If no PDF is provided
- Require at least a topic
- Generate a complete landing structure from the topic
- Use intelligent placeholder copy where needed
- Keep the content coherent and realistic for a first draft

### If a color palette is provided
- Apply it consistently across:
  - background
  - foreground
  - primary CTA
  - secondary actions
  - accent elements
  - cards, badges, highlights, and section separators
- Preserve accessibility and contrast
- If the palette is incomplete, derive safe supporting neutrals

### If no color palette is provided
- Use a clean default palette suitable for the topic
- Keep the theme visually polished and professional

## Output expectations

The generated landing should include, when appropriate:

- Hero section
- Value proposition
- Benefits or features
- About / trust section
- Services or offerings
- CTA section
- Testimonials
- FAQ
- Footer

Not every landing must contain every section.
Choose sections based on the source content and landing purpose.

## Project constraints

This skill works inside an already existing React project located at:

`projects/<PROJECT_NAME>`

Preferred structure if files do not exist yet:
- `projects/<PROJECT_NAME>/src/components/sections/`
- `projects/<PROJECT_NAME>/src/components/ui/`
- `projects/<PROJECT_NAME>/src/pages/`
- `projects/<PROJECT_NAME>/src/assets/`
- `projects/<PROJECT_NAME>/src/styles/`
- `projects/<PROJECT_NAME>/src/lib/`

Preferred files:
- `projects/<PROJECT_NAME>/src/pages/Home.tsx`
- `projects/<PROJECT_NAME>/src/App.tsx`
- `projects/<PROJECT_NAME>/src/styles/globals.css`

## Implementation guidance

- Keep the landing modular
- Prefer separate section components when the page has multiple sections
- Keep the code maintainable and editable
- Use semantic HTML
- Ensure responsiveness across mobile, tablet, and desktop
- Add clear spacing and visual hierarchy
- Prefer accessible interactions and good contrast
- Keep the implementation production-friendly

## Content generation guidance

When writing copy:
- Be concise
- Use web-friendly language
- Prioritize clarity over density
- Avoid generic filler when real source material exists
- Match the likely audience and tone inferred from the source
- Keep all generated copy easy to replace later

## Placeholder rules

When source content is incomplete:
- Fill missing content with realistic placeholders
- Do not pretend placeholders came from the PDF
- Keep placeholders neutral, useful, and editable
- Prefer short, structured copy over long paragraphs

## File creation behavior

The skill may create or update:
- page files
- section components
- style files
- simple theme helpers

The skill should not:
- reinitialize the app
- replace unrelated project files
- add unnecessary dependencies unless clearly needed
- generate backend code
- invent complex business logic

## Final response expectations

After generating the landing, provide a concise summary of:
- target project used
- files created
- files modified
- sections generated
- what content came from the PDF
- what content was generated as placeholder
- what palette was applied
- anything that still needs manual review
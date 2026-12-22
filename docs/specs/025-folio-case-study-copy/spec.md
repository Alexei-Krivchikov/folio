# Spec 025 — Update the folio and DominoCRM Case study copy

Status: Done

## Problem Statement

The home page shows Fluid Cursor, but the folio Case study only describes scroll-triggered animation. A reader cannot tell how the Hero keeps its content available while the effect loads or when motion is unavailable.

The DominoCRM Case study describes Alexei as part of the product team. It omits that he took over the existing frontend and reworked the entire application for multichannel support, including the addition of VK. It also leaves his backend and occasional full-stack work unclear.

## Solution

### folio

Add one short bullet under **My role and technical highlights** in the existing folio Case study.

> **Fluid Cursor.** I built the WebGL smoke effect in the Hero. The content appears before the renderer loads, and a static background takes over when reduced motion is enabled or the effect cannot run.

The [verification record for spec 024](../024-fluid-cursor/issues/03-verification.md) supports the description of startup and fallback behavior.

### DominoCRM

Replace the opening sentence under **My role and technical highlights** with these three sentences. Keep the following sentence about the areas of the product Alexei worked on.

> After taking over the existing DominoCRM frontend at Anthill, I continued its development on my own. I rewrote the frontend logic and redesigned every page to support multiple channels, including the new VK channel. I also contributed to the backend and occasionally worked across the full stack.

## Scope and verification

Edit the bodies of `apps/web/content/projects/folio.mdx` and `apps/web/content/projects/dominocrm.mdx`. Keep front matter, shared Project summaries and application code outside this change. Check that each Case study renders its updated copy and that the MDX builds successfully.

## Implementation tickets

- [01 — Add Fluid Cursor to the folio Case study](issues/01-describe-fluid-cursor.md)
- [02 — Clarify Alexei's frontend ownership on DominoCRM](issues/02-clarify-dominocrm-frontend-ownership.md)

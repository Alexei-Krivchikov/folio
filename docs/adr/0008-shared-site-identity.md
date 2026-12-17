# ADR 0008 — Shared site identity and metadata

Date: 2026-12-12
Status: Accepted

## Context

Site identity and metadata were duplicated across routes, and the manifest description had become outdated.

## Decision

The site module owns the site URL, name, monogram, title, description, locale, outbound links, Open Graph font family and brand palette. Metadata uses the site defaults for the home page and appends the site name to a page-specific title. Open Graph and Twitter use the same title and description as the page. The manifest uses the shared description and site URL; robots and sitemap also use that URL. The Header wordmark, the footer copyright line and the 404 title read the same module, while the footer's "Built with" line stays outside site identity. The URL configuration and fallback remain governed by ADR 0005.

## Consequences

A change to the shared identity reaches its consumers without duplicating metadata. Page overrides must continue to carry through to both social metadata formats, and URL changes must reach the manifest, robots and sitemap.

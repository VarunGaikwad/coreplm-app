---
name: "CorePLM Enterprise Design System"
description: "An authentic Siemens Teamcenter Active Workspace-inspired PLM design system built around Teamcenter teal (#005F87), deep rail teal (#003852), Tc green (#00843D), crisp white panels (#FFFFFF), #F0F2F4 workspace canvas, and sharp 2px Metro-style geometry."
---

## Overview

CorePLM is an enterprise PLM platform built for mechanical engineers, manufacturing leads, product designers, and PLM administrators. Modeled directly on Siemens Teamcenter Active Workspace, the interface pairs a deep Teamcenter teal top bar and 68px vertical icon-above-label rail (`#003852` / `#005F87`) with crisp white search and high-density `#FFFFFF` / `#F0F2F4` engineering workbenches, sharp `2px` corners, and unambiguous lifecycle/checkout states (`Working`, `Released`, `Obsolete`, and optimistic lock / BOM checkout).

## Colors

The palette uses **Teamcenter Teal** (`#005F87`), **Cerulean Active** (`#00769E`), **Deep Rail Teal** (`#003852`), and **Tc Brand Green** (`#00843D`) over a `#F0F2F4` application background, `#FFFFFF` flat panels, and `#D4D9DF` hairline borders. Status tokens encode **Information/Working** (`#00769E`), **Success/Released** (`#2E8540`), **Warning/Checkout Lock** (`#E6A23C`), and **Error** (`#D9363E`).

```yaml
colors:
  sidebar-dark: "#003852"
  on-sidebar-dark: "#FFFFFF"
  tc-header: "#004B6B"
  tc-tile: "#003E59"
  tc-tile-hover: "#00557A"
  tc-green: "#00843D"
  accent-blue: "#00769E"
  status-working: "#00769E"
  status-working-container: "#E1F2F8"
  on-status-working-container: "#00435C"
  status-released: "#2E8540"
  status-released-container: "#E6F4EA"
  on-status-released-container: "#184E24"
  status-obsolete: "#667788"
  status-obsolete-container: "#EAECEF"
  on-status-obsolete-container: "#263238"
  status-lock: "#E6A23C"
  status-lock-container: "#FDF3E3"
  on-status-lock-container: "#6E470B"
  light:
    primary: "#005F87"
    on-primary: "#FFFFFF"
    primary-container: "#00769E"
    on-primary-container: "#FFFFFF"
    secondary: "#00769E"
    on-secondary: "#FFFFFF"
    secondary-container: "#E1F2F8"
    on-secondary-container: "#003B54"
    tertiary: "#00843D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E0F2E8"
    on-tertiary-container: "#004720"
    error: "#D9363E"
    on-error: "#FFFFFF"
    error-container: "#FDECEC"
    on-error-container: "#7A161B"
    background: "#F0F2F4"
    on-background: "#1E2933"
    surface: "#FFFFFF"
    surface-dim: "#E4E8EC"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F7F8FA"
    surface-container: "#EDF0F3"
    surface-container-high: "#E4E8EC"
    surface-container-highest: "#D4D9DF"
    on-surface: "#1E2933"
    surface-variant: "#E6EBF0"
    on-surface-variant: "#526270"
    outline: "#667788"
    outline-variant: "#D4D9DF"
    inverse-surface: "#003852"
    inverse-on-surface: "#FFFFFF"
    inverse-primary: "#66C2E8"
  dark:
    primary: "#66C2E8"
    on-primary: "#002B3D"
    primary-container: "#005F87"
    on-primary-container: "#FFFFFF"
    secondary: "#4FB3DB"
    on-secondary: "#002636"
    secondary-container: "#003852"
    on-secondary-container: "#E1F2F8"
    tertiary: "#4CC982"
    on-tertiary: "#003317"
    tertiary-container: "#005929"
    on-tertiary-container: "#E0F2E8"
    error: "#F58B90"
    on-error: "#5E0F13"
    error-container: "#8C1D22"
    on-error-container: "#FDECEC"
    background: "#002B3D"
    on-background: "#E6EBF0"
    surface: "#003852"
    surface-dim: "#002B3D"
    surface-bright: "#004B6B"
    surface-container-lowest: "#002230"
    surface-container-low: "#003852"
    surface-container: "#004361"
    surface-container-high: "#004E70"
    surface-container-highest: "#005F87"
    on-surface: "#E6EBF0"
    surface-variant: "#004E70"
    on-surface-variant: "#A8BDC9"
    outline: "#7D95A6"
    outline-variant: "#00557A"
    inverse-surface: "#E6EBF0"
    inverse-on-surface: "#1E2933"
    inverse-primary: "#005F87"
```

## Typography

Enterprise UI typography uses **Inter** for neutral, high-density legibility across page titles (`20–24px`), section headings (`15–17px`), body text (`13–14px`), table cells (`12–13px`), and form labels (`12–13px`). Part numbers, revision codes, find numbers, quantities, and optimistic lock versions use **IBM Plex Mono** with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.3px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first engineering workbench (`1280px+`) using a persistent 224px left navigation rail, a 56px top context bar, and a fluid main workspace with a 4px base grid. Comfortable engineering density keeps BOM and catalog rows at 42–44px height with clear column alignment and generous breathing room around primary actions.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

**Low-contrast outlines & tonal layers**: Surfaces step cleanly from the cool `#F4F6F9` app canvas to `#FFFFFF` primary workbenches and `#F8F9FC` inspector panels, separated by crisp 1px `outline-variant` hairline borders. Avoid heavy drop shadows; reserve subtle elevation only for slide-over drawers, dropdowns, and modal dialogs.

## Shapes

**Active Workspace Metro**: Crisp, sharp corner radii—`2px` for tiles, buttons, badges, and inputs; `4px` for modal dialogs and elevated cards.

```yaml
rounded:
  sm: 2px
  DEFAULT: 2px
  md: 2px
  lg: 4px
  full: 9999px
```

## Motion & Micro-interaction

Fast, mechanical transitions: tree row expansion, checkout lock toggles, and hover states respond within `100ms` (`ease-out`), while drawers and modals enter in `200ms`. No decorative or looping animations.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Direct, technical, and unambiguous—mirroring engineering release terminology (`Check Out BOM`, `Check In & Save`, `Revise & Copy BOM`, `Release Revision`, `Mark Obsolete`).
- **Capitalisation**: Title Case for navigation and modal headings; Sentence case for helper text and empty states.
- **Identifiers & Numbers**: Always format part numbers (`ASM-4021`), revisions (`Rev B`), find numbers (`0010`), quantities (`2.00 EA`), and optimistic lock versions (`v14`) in `IBM Plex Mono` with `tabular-nums`.
- **Conflict & Lock Copy**: State clearly who holds the checkout lock or when an optimistic lock version mismatch occurs, with an immediate recovery action (`Reload Latest`, `Discard Draft`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`

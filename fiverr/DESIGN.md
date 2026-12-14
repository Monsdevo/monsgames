---
name: Monsdev on Fiverr
description: Two service scenes on one page, adapted from the Alpine Lake and racing car covers.
colors:
  ink: "#f6faff"
  blue: "#030d27"
  aqua: "#54dcff"
  green: "#a1eb8b"
  ivory: "#f6f7ed"
  action-ink: "#02122a"
  panel: "#0e191c"
typography:
  display:
    fontFamily: "Montserrat, sans-serif"
    fontSize: "13.1cqw"
    fontWeight: 900
    lineHeight: 0.99
    letterSpacing: "-.026em"
  modifications:
    fontFamily: "Anton, sans-serif"
    fontSize: "14.7cqw"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-.02em"
  body:
    fontFamily: "TASA Orbiter, sans-serif"
    fontSize: "clamp(1rem, 1.29vw, 1.16rem)"
    fontWeight: 450
    lineHeight: 1.52
  specialty:
    fontFamily: "TASA Orbiter, sans-serif"
    fontSize: "4.45cqw"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: ".24em"
rounded:
  gig: "99px"
  example: "15px"
  switch: "7px"
  row: "5px"
  dialog: "12px"
spacing:
  bar: "76px"
  bar-mobile: "92px"
  stage: "clamp(56px, 6vw, 86px)"
  detail: "clamp(44px, 4.5vw, 72px)"
  paragraph: ".9em"
components:
  gig:
    backgroundColor: "{colors.aqua}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.gig}"
    padding: "12px 24px"
  gig-modifications:
    backgroundColor: "{colors.green}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.gig}"
    padding: "12px 24px"
  watch:
    textColor: "{colors.ink}"
  motion:
    width: "44px"
    height: "44px"
    textColor: "#b6ccea"
  service-link-current:
    textColor: "{colors.aqua}"
  example:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.example}"
    padding: "14px"
---

# Design System: Monsdev on Fiverr

## Overview

**Creative North Star: "The two Fiverr covers"**

The Alpine Lake phone opens the App Store service in cobalt light. A low-poly racing car introduces software and game modifications in a dark green studio. Each scene pairs the original artwork with a two-line title and a direct invitation to view the gig.

This system applies only to [the Fiverr page](index.html), [its stylesheet](style.css) and [its interactions](page.js). The [surface brief](../.impeccable/surfaces/fiverr-index-html.md) records the direction.

**Key Characteristics**

- Each service has a distinct display face and accent.
- Both scenes share a reading face, starting price, Fiverr link and video control.

## Colors

### Primary

Aqua marks the App Store action, navigation underline and 5.2.3 reference. The second title line fades from ice blue to cyan, with solid aqua as the fallback.

### Secondary

Green picks out the modifications title, action, navigation state and selected example. Warm ivory replaces the cool white ink of the opening scene.

### Neutral

Midnight blue fades to near-black between services. Dark lettering keeps both filled actions legible. A deep green-gray panel separates the example from the car.

## Typography

Montserrat Black sets the first title and wordmark. Anton fits the longer modifications title. Both titles scale with the copy column, enlarging the second line by 1.49× and 1.216× respectively. TASA Orbiter carries the case study, tracked specialty line, paragraphs and controls. Prices and durations use tabular numerals.

## Layout

Center the two scenes within 86% of the viewport, capped at 1220px. Each stage splits 54% copy and 46% art. The case and scope follow their services below thin rules. The sticky header shares its height with the anchor scroll offset.

At 1140px the wrapper widens to 90%. At 940px the columns shift to 55% and 45%. At 720px and below, stack actions and artwork after the copy in a single column capped at 470px. At 365px and below, tighten the navigation and action labels.

## Elevation & Depth

Radial light, diagonal beams and masked artwork provide depth without box shadows. The native video dialog dims the page with a near-black backdrop. Smooth scrolling, transitions and the Glide Mode entrance run only when reduced motion is off.

Each service uses a muted WebM excerpt from its own video behind the artwork. The review loop fades out at the bottom. The garage loop fades at both edges. Both leave the static covers visible.

## Shapes

Full-width scenes have straight edges. Reserve pills for Fiverr links. The example nests smaller rounded controls inside its frame.

## Components

- **Navigation** uses two anchors. Hover and current location share the service accent and underline.
- **Actions** have a minimum height of 54px. Hover lightens the Fiverr link and shifts its arrow. The adjacent play control shows the clip duration.
- **Background motion** plays only in view while the tab is visible and the dialog is closed. The header button pauses or resumes both loops and updates its icon and accessible name. Reduced motion, Save Data or missing VP9 support disables previews and hides the button.
- **Full video** loads the MP4 only when the visitor chooses Watch video. The dialog uses native controls. Playback errors expose an MP4 link. Closing restores focus to the trigger.
- **Example interface** uses native radios. Selecting Modified reveals “+ Glide Mode” within a fixed-height area. Drive and Boost are illustrations.
- **Focus** uses a 3px accent outline with 5px offset. Radio labels use a 2px white outline with 2px offset.

## Do's and Don'ts

### Do

- **Do** keep the starting price and scope beside each service action.
- **Do** keep the phone and car clear of the reading column.

### Don't

- **Don't** imply that the App Store case guarantees approval.
- **Don't** apply these page styles to the portfolio or game pages.

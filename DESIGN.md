---
name: Periódico personal — Andrés Sánchez
description: A printed special edition about one person, set in newsprint, carbon ink and a second blue press plate.
colors:
  paper: "#e2dfd5"
  paper-deep: "#d4d0c3"
  ink: "#1a1714"
  ink-soft: "#3d3831"
  ink-muted: "#5c554a"
  press-blue: "#1c3c6b"
  on-blue: "#ebe6d8"
  on-blue-soft: "#c3cbd8"
typography:
  nameplate:
    fontFamily: "UnifrakturMaguntia, Old English Text MT, serif"
    fontSize: "clamp(3rem, 8.4vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  section-flag:
    fontFamily: "UnifrakturMaguntia, Old English Text MT, serif"
    fontSize: "clamp(1.75rem, 3vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1
  headline-xl:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(3.25rem, 8.6vw, 6rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.005em"
  headline-l:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 4.25rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0.005em"
  headline-m:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.005em"
  headline-s:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 2.4vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.005em"
  section-label:
    fontFamily: "League Gothic, Arial Narrow, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.06em"
  deck:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"onum\", \"pnum\""
  byline:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Libre Caslon Text, Georgia, serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  none: "0px"
  circle: "50%"
spacing:
  gutter: "clamp(1rem, 2.4vw, 2rem)"
  band: "clamp(1.5rem, 3vw, 2.5rem)"
  page: "1220px"
components:
  section-link:
    textColor: "{colors.ink}"
    typography: "{typography.section-label}"
    padding: "0.5rem clamp(0.75rem, 2.5vw, 2rem)"
  section-link-current:
    textColor: "{colors.press-blue}"
  blue-band:
    backgroundColor: "{colors.press-blue}"
    textColor: "{colors.on-blue}"
    rounded: "{rounded.none}"
  plate:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.none}"
  plate-cue:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0.35rem 0.75rem 0.3rem"
  plate-cue-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  close-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-blue}"
    padding: "0.4rem 0.8rem 0.3rem"
  close-button-hover:
    backgroundColor: "{colors.on-blue}"
    textColor: "{colors.press-blue}"
  classified-ad:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1rem 1.1rem"
  repo-link:
    textColor: "{colors.ink}"
    padding: "1rem 1.1rem"
  repo-link-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  ear:
    textColor: "{colors.ink}"
    padding: "0.5rem 0.75rem"
---

# Design System: Periódico personal — Andrés Sánchez

## Overview

**Creative North Star: "The Special Edition"**

Every page is a page of a printed newspaper about one person. Headlines, decks, bylines, captions, briefs, classifieds and an opinion column carry his real story. The press itself sets the system: newsprint stock, carbon black ink, and a second plate of Prussian printing blue. No colour exists that a two-plate press could not lay down, and every structural device is something a compositor would recognise: column rules, double rules, ears, a dateline bar, a section bar with page numbers.

The edition is modernised for the screen, not costumed. The paper is grey-warm newsprint with fibre noise, never a sepia filter over a beige card. Motion is mechanical and print-born: the nameplate inks left to right like a roller pass, rules draw from the centre, headline lines settle into place, photos develop from blue halftone into full colour under the pointer. With reduced motion everything is static and already developed.

It rejects the personal-site default (avatar hero, skill chips, card grid) and the vintage costume (sepia, beige card, decorative script on everything).

**Key Characteristics:**
- Newsprint ground (#e2dfd5) with SVG fibre noise and a faint vignette; carbon ink (#1a1714) for all text and rules.
- One second plate, press blue (#1c3c6b): halftone photos, drop caps, current section, pull quotes, and one solid blue band per page.
- Three faces with fixed jobs: blackletter for the nameplate and section flags, condensed caps for headlines and labels, Caslon for reading.
- A 12-column broadsheet grid, 1220px page, columns divided by 1px ink rules.
- Square corners everywhere; frames are built from rules, double rules and offset outlines, never from radius or soft shadow.

## Colors

Two inks on newsprint: carbon black does the reading, press blue does the emphasis.

### Primary
- **Press Blue** (#1c3c6b): The second plate. Halftone photo plates, drop caps, the current section link, pull quotes, chronology years, list markers, the focus ring, text selection, and the solid band per page.

### Neutral
- **Newsprint** (#e2dfd5): Page ground, slim masthead, plate cue chip, halftone print layer.
- **Newsprint Deep** (#d4d0c3): Plate backing behind photos, scrollbar track.
- **Carbon Ink** (#1a1714): All body text, every rule, inverted hover fills.
- **Ink Soft** (#3d3831): Decks, datelines, captions, colophon text.
- **Ink Muted** (#5c554a): Section page numbers, ad kind lines, job meta, dashed rule inside classifieds.
- **Reversed Newsprint** (#ebe6d8): Text and frames printed out of the blue band.
- **Reversed Soft** (#c3cbd8): Secondary text and hairlines inside the blue band (at 40 to 45% alpha for row dividers).

### Named Rules
**The Two-Plate Rule.** Every colour on the page is newsprint, carbon ink, or press blue. A third hue means a third plate the press does not have.

**The One Band Rule.** Each page carries one solid blue band (index, supplement, quotes table, chronology or song box) with reversed text. The band is the page's spot-colour moment; blue elsewhere is ink on paper, never a fill.

## Typography

**Nameplate Font:** UnifrakturMaguntia (fallback Old English Text MT, serif). The blackletter of the masthead; also the section flags, index title, drop caps, slim-masthead name and colophon name.
**Headline Font:** League Gothic (fallback Arial Narrow, sans-serif). Condensed caps, always uppercase, always weight 400; headlines, section bar, ears, captions' lead words, numbers in tables.
**Text Font:** Libre Caslon Text (fallback Georgia, serif), regular, italic and bold. Body copy with old-style proportional figures; italic carries decks, datelines and teasers.

### Hierarchy
- **Nameplate** (400, clamp(3rem, 8.4vw, 6rem), line-height 1, -0.01em, no wrap): Masthead only.
- **Section Flag** (400, clamp(1.75rem, 3vw, 2.25rem)): Blackletter section title flanked by double hairline rules.
- **Headline XL / L / M / S** (League Gothic 400, uppercase, line-height 0.92 to 1, balanced wrap): Lead story, second story, standard article, brief.
- **Section Label** (League Gothic 400, 1.375rem, 0.06em tracking, uppercase): Section bar links; the same voice at 1.0625 to 1.625rem labels ears, table heads, ad titles, pager links and directory terms.
- **Deck** (Caslon italic, clamp(1.125rem, 1.6vw, 1.3125rem), line-height 1.4, max 44em, ink-soft): Standfirst under a headline.
- **Body** (Caslon 400, 1.0625rem, line-height 1.6, old-style numerals, hyphenated, ragged right): Articles, often set in two ruled columns.
- **Byline** (Caslon 0.8125rem, 0.08em tracking, uppercase, between two hairlines): Author line of a real article, with an italic lowercase aside.
- **Caption** (Caslon 0.875rem, line-height 1.4, ink-soft, ruled below): Photo captions, led by a League Gothic caps name.

**The Lining Numbers Rule.** Body text uses old-style figures; any figure that is data (page numbers in the index, chronology years, the hours table) switches to lining, and the table to tabular lining.

## Layout

A 12-column grid (`repeat(12, minmax(0, 1fr))`) inside a 1220px page, with a fluid gutter (clamp(1rem, 2.4vw, 2rem)) used for column gaps, page padding and rule offsets. Articles take spans of 8/4, 7/5 or 6/6; the narrower column sits behind a 1px vertical ink rule. Content is grouped in bands (clamp(1.5rem, 3vw, 2.5rem) vertical padding) separated by a 3px rule, or a 6px double rule where the edition changes register. Body columns are 2-column with a 1px column rule.

Breakpoints: at 960px every span collapses to 12 and vertical column rules turn into 3px top rules; at 720px the masthead ears drop beside each other under the nameplate, the section bar scrolls horizontally, briefs, classifieds and body columns go to one column, and the hours table rows restack as grids; at 420px the slim masthead stacks.

## Elevation & Depth

Flat. Depth on the page is printed, not lit: rules, double rules and offset outline frames separate planes. The single shadow belongs to the slim masthead that slides in after scroll, the only element that genuinely floats above the paper.

**Shadow Vocabulary**
- **Slim masthead** (`0 6px 18px -10px rgba(26, 23, 20, 0.45)`): Fixed condensed masthead only.

**The Printed Depth Rule.** A frame is drawn with rules: a 1px border plus a 1px outline offset 3px (boxed panels, portrait), offset -5px (classified ads), or a 3px double border inside a 6px blue outline (index). No other element casts a shadow.

## Shapes

Square corners throughout (0px). The only curves are true circles: the expand sign on classified ads (1px ink ring, 50%) and the spinning record in the song box. Photos sit in 1px ink-ruled plates at fixed ratios (16:9, 4:3, 3:2, 20:9). Lines carry the form language: 1px rule, 3px heavy rule, 6px double rule, the masthead's 3px-over-1px pair, the section flag's twin hairlines, a 1px dashed muted rule where a classified unfolds.

## Components

**Masthead.** The front page of each edition. Two ruled ears (1px border, centred caption text, League Gothic caps lead word) flank the blackletter nameplate; below it the 3px-over-1px rule pair, an italic dateline bar between hairlines, and the section bar closed by a 3px rule.

**Section Bar.** League Gothic caps links separated by 1px vertical rules, each followed by an italic Caslon page number ("Pág. 2"). Hover and the current page draw a 2px underline from the centre (scaleX, 0.45s); the current page also turns press blue. A slim fixed copy (paper ground, 3px bottom rule, the only shadow) slides down after the masthead scrolls away.

**Halftone Plate (signature).** Each photo exists twice: the colour original underneath and a real blue halftone print over it. A circular mask (radius from the registered `--reveal` property) opens under the pointer to 9rem and develops fully (160%) on click, tap or focus, over 0.6 to 0.9s. With reduced motion the print layer is removed and the photo shows in colour.

**Plate Cue and Video Supplement.** Photos that open the video carry a paper chip with a 1px rule and League Gothic caps ("Ver video"); hover or focus inverts it to ink. The supplement is a blue band that unfolds top to bottom (clip-path, 0.9s); its close button is a reversed-newsprint outline that fills on hover.

**Index Box.** The front page's blue band: blackletter title, italic subtitle over a soft rule, entries pairing a large League Gothic page number with a caps section name and italic teaser. Hover underlines the section name 2px.

**Classified Ads (projects).** Ruled, offset-outlined ads on a faint white wash (12%, 28% on hover). A full-width toggle holds the caps title, an italic kind line and a ring sign whose vertical bar rotates away when open; the panel opens by animating grid rows (0.55s) above a dashed rule.

**Market Quotes Table (hours saved).** A blue band with a double-ruled head; League Gothic numerals, the "before" figure struck through in reversed soft, the delta with an inline SVG triangle. Restacks as grid rows on mobile.

**Briefs, Chronology, Directory, Jobs.** Short ruled units: briefs in a 1.45/1/1 grid with vertical rules, chronology rows with a large blue year, directory terms in caps, jobs with a tracked uppercase meta line.

**Opinion Column.** A ruled, offset-framed portrait beside the headline and byline; pull quotes in blue Caslon italic between a 3px and a 1px rule.

**Links.** Inline links inherit colour with a 1px underline offset 0.18em. The "continúa en la página" jump is bold italic with a 1px underline; hover turns it blue and widens the arrow gap. Pager links are League Gothic caps with a 2px underline on hover; the repository link inverts to ink on hover. Focus is a 2px press-blue outline offset 3px (reversed newsprint inside blue bands).

## Do's and Don'ts

### Do:
- **Do** keep every colour to newsprint, carbon ink (#1a1714) and press blue (#1c3c6b) with their listed tints.
- **Do** give each page exactly one solid blue band with reversed newsprint (#ebe6d8) text.
- **Do** set headlines in League Gothic 400 uppercase and reading text in Libre Caslon Text; keep blackletter for the nameplate, section flags, index title, drop caps and colophon name.
- **Do** separate columns and bands with rules (1px, 3px, 6px double) and frame boxes with border plus offset outline.
- **Do** print new photos as blue halftone plates that develop to colour under the pointer, with a static developed fallback for reduced motion.
- **Do** switch data figures to lining (tabular in tables) while body text keeps old-style numerals.

### Don't:
- **Don't** add rounded rectangles or radius; the only curves are true circles.
- **Don't** add soft shadows to cards or panels; the slim masthead's shadow is the only one.
- **Don't** introduce a third hue, a sepia filter, or a cream ground; the paper is grey-warm newsprint (#e2dfd5).
- **Don't** fall back to avatar heroes, skill chips or card grids; projects are classifieds, skills a directory, numbers a quotes table.
- **Don't** set blackletter for headlines or running text, or bold League Gothic.

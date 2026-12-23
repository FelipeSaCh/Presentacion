---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["Informacion_personal.html","academico.html","expectativas.html"]
---

# Surface brief: Periódico personal (4 páginas)

Scope: index.html (portada), Informacion_personal.html, academico.html, expectativas.html, styles/styles.css, js/scripts.js. Redesign of the whole site; the old look is replaced.
Mode: Experience (a personal showcase; the person's story and photos lead).
Audience: people Andrés shares the link with and visitors from his GitHub; laptop or phone, one sitting.
Job: know who he is (family, music), what he studied and built (engineering, automation, data), and what he expects next.
Proof: real photos (family, tuba, orchestra, graduation), real video, CV facts (Balance, Auditor, Postobón automation with measured hours saved).
Constraints: four pages and filenames kept; video reveal and expandable projects keep working; copy kept and corrected, facts updated to the Dec 2026 CV; no phone number or email on the public site; no invented quotes, awards or press.
Open decisions: whether he is still in the Banda Sinfónica de Medellín (copy keeps May 2025 wording); email publication not approved.

## Direction contract

THESIS: The site is a printed special edition about one person: every page is a newspaper page whose headlines, decks, captions, briefs and columns carry his real story. It refuses the category default of a personal site (hero with avatar, skill chips, card grid) and also the costume version of "vintage" (sepia filter on a beige card with a fancy font).

OWN-WORLD: Newsprint ground (grey-warm, not cream) with paper fibre noise, carbon ink black, and one second press plate: Prussian printing blue. Blue prints the halftone photos, drop caps, the masthead rule and one solid blue "suplemento" band per page with reversed newsprint text. Type: UnifrakturMaguntia blackletter nameplate, League Gothic condensed caps headlines, Libre Caslon Text body and italic decks. Components are newspaper parts: ears, dateline bar, section bar with page numbers, column rules, captions, briefs, classifieds (projects), market-quotes table (hours saved), opinion column with byline.

STORY: The visitor opens the front page, reads the lead headline about the musician who became a software engineer, scans the index box, and turns pages through the section bar to Personal (family, music, video), Académico (education, projects, professional life, hours saved, skills, GitHub) and Expectativas (his opinion column). They leave remembering the newspaper and the tuba.

FIRST VIEWPORT: Full-bleed newsprint. Top: left ear "Medellín, Colombia", centred blackletter nameplate "Andrés Sánchez" at about 7–8vw, right ear "Edición especial"; a double rule; dateline bar; section bar (Portada · Personal · Académico · Expectativas with Pág. 1–4). Below: lead headline in League Gothic across 8 of 12 columns with italic deck, the tuba photo in blue halftone under it; right 4 columns: solid blue "En esta edición" index whose three entries are the primary links to the other pages.

FORM: Vintage broadsheet front page and inside pages, modernised for the screen. seed: none (pinned) — "un tipo 'periódico' en donde se hable en términos de titulares, títulos, imágenes y biografías a modo de un periódico de estilo vintage, pero con estilos modernizados a un html, con animaciones, bordes y escritura que den más vida hacia un periódico vintage modernizado". Signature interaction: photos print as blue halftone and develop into full colour under the pointer (a growing circular reveal following the cursor; tap or focus on touch/keyboard). Motion grammar: one press-run on load (nameplate inked left to right like a roller pass, rules drawn from the centre, headline lines settling), sticky slim masthead after scroll, classifieds that unfold. Reduced motion: everything static and developed.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

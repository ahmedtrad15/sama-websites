# Website 10 — Storytelling Student Journey
## Formation SAMA — HistoiresMéd

---

## Design Concept

Website 10 is built around a single, powerful idea: **your career change is a story worth telling**. Rather than presenting a training programme as a list of features and prices, this site narrates the human journey of transformation — from doubt, to decision, to a meaningful career in healthcare.

The design takes direct inspiration from editorial publishing platforms (Medium, Substack) and narrative-first brands. Every section feels like turning a page in a book. Chapter numbers appear as oversized typographic markers in the margins. Pull-quotes break the flow like passages highlighted in a memoir. The hero introduces not a product, but a person — Marine — whose story the visitor can recognise as their own.

The core conversion insight: **people don't buy courses, they buy futures**. By making that future emotionally tangible through storytelling, this site builds trust and desire before ever mentioning price.

---

## Target Audience

- Adults in career transition (reconversion professionnelle), 25–50 years old
- Former administrative workers wanting to specialise in healthcare
- Young adults seeking a first recognised qualification in a hiring sector
- Parents returning to employment after a family break
- Jobseekers looking for a sector that genuinely recruits

These audiences share a common emotional profile: **hope mixed with fear of failure**. The storytelling approach directly addresses this by showing people like them who succeeded — Fatima, Marine, Julien, Sophie — making the transformation feel achievable and real.

---

## Conversion Strategy

1. **Emotional hook in the hero** — Marine's story creates immediate identification. The visitor thinks: "That sounds like me."
2. **"A day in the life" section** — Makes the future job concrete and desirable before the visitor has committed to anything.
3. **Portrait cards** — Three fictional students representing different entry profiles, increasing the sense of "this is for someone like me."
4. **Empathetic FAQ** — Questions are phrased as fears and hesitations ("Et si je n'ai pas de bases médicales ?"), not neutral queries. Answers are reassuring and personal.
5. **Financial objection elimination** — A dedicated financement section placed before the final CTA demolishes the #1 abandonment reason.
6. **Pull-quotes** — Formatted like book excerpts throughout the page, creating social proof without looking like fake testimonial boxes.
7. **6-step journey** — Gives the visitor a clear, non-intimidating path from "I'm interested" to "I'm enrolled."
8. **Story-closing CTA** — The final section frames the enrolment decision as a narrative choice: "Quelle sera votre histoire?"

---

## Colour Palette

| Role | Name | Hex |
|---|---|---|
| Primary action | Terracotta / Rust | `#C75B3A` |
| Background primary | Warm Cream | `#FDF6EC` |
| Text primary | Deep Brown | `#2D1810` |
| Accent / positive | Sage Green | `#7B9E87` |
| Background secondary | Light Warm Gray | `#F5EDE0` |
| Dark variant | Terracotta Dark | `#A84527` |
| Light variant | Terracotta Light | `#E07B5A` |

The palette deliberately avoids clinical blues and sterile whites. Warmth and earthiness communicate human authenticity rather than institutional authority.

---

## Typography

| Role | Font | Weights |
|---|---|---|
| Body / narrative text | Lora (serif) | 400, 500, 600, 700, italic |
| Headlines / display | Libre Baskerville | 400, 700, italic |

Both fonts are loaded from Google Fonts. The serif combination reinforces the editorial, literary feel. The contrast between Lora's warmth and Libre Baskerville's authority creates typographic hierarchy that reads like a well-designed book.

Base font size: 17px on desktop, 16px on tablet, 15px on mobile.

---

## UX Choices

- **Chapter numbers** — Oversized typographic markers (styled as background texture) give each section an identity without adding visual noise.
- **Pull-quote format** — Large quotation marks, coloured border-left, italic text. Immediately readable as testimonial without generic "stars and headshots" patterns.
- **Day-in-the-life timeline** — Linear chronological format with a vertical connector line and time markers. Makes the future job feel immediate and specific.
- **Step-by-step admission process** — Numbered circles with connecting line. Reduces perceived friction by making the path to enrolment predictable.
- **FAQ as "Vos inquiétudes"** — Reframing questions as feelings rather than queries increases emotional resonance.
- **Portrait cards on terracotta background** — Creates visual contrast and makes the "Public concerné" section feel like a gallery of real people.
- **Sticky navbar becomes opaque on scroll** — Starts transparent to let the hero breathe, becomes usable cream background once scrolling begins.
- **Reduced motion support** — All animations respect `prefers-reduced-motion` media query.

---

## SEO Approach

- **Unique H1**: "Votre Histoire dans la Santé Commence Ici — Formation SAMA" — includes primary keyword while remaining human and memorable.
- **Meta description**: Includes brand name (HistoiresMéd), key terms (SAMA, Titre professionnel, CPF), and a narrative hook.
- **Semantic HTML**: Proper heading hierarchy (h1 → h2 → h3 → h4), section landmarks, nav, footer, form labels.
- **19 content sections**: Extensive unique French copy (2500+ words) covering every qualification page signal (programme, débouchés, tarifs, validation, prérequis).
- **Alt text on all images**: Descriptive alt attributes, not keyword-stuffed.
- **RNCP reference**: Fiche RNCP 37767 mentioned multiple times, as used in healthcare sector job search.
- **Structured content**: FAQ format with questions phrased as natural language queries supports featured snippet eligibility.
- **Mobile-first**: Responsive layout, fast-loading fonts, minimal JS, helps Core Web Vitals.

---

## File Structure

```
website-10-storytelling/
├── index.html          Main HTML — 19 sections, all anchors
├── css/
│   └── style.css       Complete styles — 1000+ lines, mobile-first
├── js/
│   └── main.js         All interactions — 20 modules
├── images/             (placeholder directory)
│   ├── hero.jpg        Marine portrait — hero section
│   ├── formation.jpg   Training environment
│   ├── student-1.jpg   Fatima portrait
│   ├── student-2.jpg   Julien portrait
│   ├── student-3.jpg   Sophie portrait
│   ├── classroom.jpg   Group learning scene
│   ├── medical-office.jpg Cabinet médical
│   ├── graduation.jpg  Diploma/celebration
│   └── campus.jpg      Campus / hospital exterior
└── README.md           This file
```

---

## Technical Features

- Fixed navbar with `.scrolled` class triggered at 40px scroll
- Hamburger menu (`#hamburger`) toggling `.open` on `#navLinks`
- IntersectionObserver scroll animations (`.animate-on-scroll` → `.visible`)
- FAQ accordion using `max-height` toggle and `aria-expanded`
- Back-to-top button (`#backToTop`) with `.visible` class at 400px scroll
- Hero portrait subtle parallax on desktop
- Portrait card 3D tilt on hover
- Sequential stagger animations for timeline, steps, competences, tarifs
- Async form submission to web3forms API with loading state
- Success state shows `#formSuccess`, hides form
- `prefers-reduced-motion` respected throughout
- Smooth scroll offset accounts for fixed navbar height via CSS variable `--nav-h`

---

## Content Highlights

- Fictional student "Marine" introduced in hero, referenced throughout
- Three additional student portraits: Fatima, Julien, Sophie
- 5-time-block "Une journée dans la vie" narrative timeline
- 8 empathetically-framed FAQ questions unique to this site
- Full 6-chapter programme breakdown with approximate hours
- 6-step admission journey narrative
- Salary ranges, career progression pathway
- Full CPF / OPCO / France Travail / Alternance / Transition Pro financing section
- RNCP 37767, Niveau 4, Ministère du Travail references throughout
- Rentrée toute l'année, stage obligatoire, alternance possible, éligible CPF — all included naturally

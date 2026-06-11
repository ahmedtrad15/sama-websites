# SAMA Website 06 — Luxury Edition

## Concept
Luxury, premium, high-end private school positioning. Think Grandes Écoles aesthetic applied to professional training. Deep bordeaux, rose gold accents, Cormorant Garamond serif typography, and wide whitespace create an atmosphere of prestige and distinction.

## Files
- `index.html` — Complete landing page (2500+ words French content)
- `css/style.css` — Full design system, responsive, mobile-first
- `js/main.js` — Scroll effects, FAQ accordion, form submission, back-to-top
- `images/` — Place: hero.jpg, formation.jpg, student-1.jpg, student-2.jpg, student-3.jpg, medical-office.jpg, classroom.jpg, graduation.jpg, campus.jpg

## Design System
- **Colors:** Bordeaux #6B2D3E | Rose Gold #C8A97A | Near-black #1A1016 | Ivory #FBF8F3
- **Fonts:** Cormorant Garamond (headings) + Lato (body)
- **Unique elements:** Ornamental separators (— ✦ —), pull-quotes, transparent animated navbar, hero image reveal with gold frame border, circular testimonial portraits

## Sections (with anchor IDs)
1. Hero — full viewport, animated gradient, centered serif headline
2. Objectif de la formation
3. Activités visées
4. Public concerné & Prérequis
5. Compétences développées (3 columns)
6. Programme (#programme) — 6 modules
7. Modalités d'évaluation
8. Débouchés (#debouches)
9. Perspectives de carrière & rémunération
10. Méthodes pédagogiques
11. Accès & Délais
12. Validation & Certification
13. Tarifs (#tarifs) — 3 price cards
14. Financement CPF & OPCO (#financement)
15. Témoignages (circular portrait photos)
16. FAQ accordion (8 unique questions)
17. Contact (#contact) — web3forms integration
18. Final CTA
19. Footer

## Pricing
- E-learning: 2 250 € TTC
- Classe virtuelle: 2 950 € TTC
- Présentiel/Hybride: 3 950 € TTC

## Technical
- Mobile-first responsive CSS (breakpoints: 1024px, 768px, 480px)
- Sticky transparent navbar that becomes dark on scroll
- IntersectionObserver animations with stagger effect
- FAQ accordion with smooth max-height transitions
- web3forms contact form with async fetch and success state
- Back-to-top button with scroll visibility toggle
- Hamburger menu for mobile with animated X transition

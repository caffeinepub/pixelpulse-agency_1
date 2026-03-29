# PixelPulse Agency

## Current State
A dark neon-accented digital marketing agency website with custom cursor, scroll animations, marquee, pricing section, and contact form. Built in React/TypeScript/Tailwind.

## Requested Changes (Diff)

### Add
- Partner/client logos horizontal strip below hero
- Team section with 4 member cards (name, role, social links)
- Newsletter subscribe input in footer
- Split about section with two stacked images
- Stats counters (Projects, Experts, Years, Offices)

### Modify
- Complete visual redesign to match Quantum's clean, professional, light/white corporate style
- Navigation: fixed header, logo left, nav links center, phone number + "Let's Talk" CTA button right
- Hero: full-width slide-style section with large bold heading, subtitle, CTA
- Services section: 3 services (Web Design, Brand Strategy, Development) under heading "Empowering you and your business"
- About: two-column split with stacked images left, text + bullet points + stats counters right
- Team: 4-column grid with photo placeholder, name, role, social icons
- Portfolio: 3-item grid with category tag, title, description, Read More link
- Testimonials: carousel/slider style
- Contact: split layout - form left, address/email/phone + social icons right
- Footer: minimal, logo + newsletter subscribe + nav links

### Remove
- Dark neon color palette
- Custom animated cursor
- Marquee service strip
- Pricing section
- Floating neon background elements

## Implementation Plan
1. Redesign App.tsx with Quantum-inspired clean white/light layout
2. Implement fixed header with phone + CTA
3. Hero section with large typography and background image treatment
4. Partner logos strip (grayscale logos)
5. Services grid (3 cards)
6. About split section with images + stats counters
7. Team section (4 cards with social)
8. Portfolio grid (3 items)
9. Testimonials carousel
10. Contact split layout with form
11. Footer with newsletter
12. Generate placeholder images for team/portfolio/about via generate_image

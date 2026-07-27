# 💥 VAYRA MEDIA — "PULSE STUDIO"
## BOUTIQUE HIIT & GROUP FITNESS STUDIO — MASTER PROMPT
### 🎨 Design Style: High-Energy Gradient Pop — Electric Violet + Lime + Coral on Deep Ink
### 🌀 Signature Interaction: LIVE PULSE SYSTEM (a continuous heartbeat-line motif + elastic, energetic motion — opposite in feel to Ironcore's "impact" system)
### ✅ Plug & Play | Change [BRACKETED] values only | NO BACKEND REQUIRED

---

## ⚙️ QUICK CLIENT VARIABLES

```
STUDIO_NAME       = [Pulse Collective]
TAGLINE           = [Sweat Together. Glow Forever.]
CITY              = [Noida, Uttar Pradesh]
FOUNDED_YEAR      = [2021]
MEMBERS_COUNT     = [2,400+]
CLASSES_PER_WEEK  = [65+]
INSTRUCTORS_COUNT = [18]
PHONE             = [9876543210]
WHATSAPP          = [919876543210]
EMAIL             = [hello@pulsecollective.in]
ADDRESS           = [3rd Floor, DLF Mall of India, Sector 18, Noida 201301]
INSTAGRAM         = [@pulsecollective]
LOGO_FILE         = [logo.png]
FOUNDER_NAME      = [Kavya Bhatt]
CLASS_TYPES       = [HIIT Circuit, Dance Cardio, Power Yoga, Reformer Pilates, Boxing Fit, Strength Sculpt]
PRIMARY_COLOR     = [#7C3AED]
ACCENT_COLOR      = [#CFFF04]
CORAL_COLOR       = [#FF5C7A]
FORMSPREE_ID      = [your-formspree-id]
```

---

## 🎯 DESIGN PHILOSOPHY — PULSE STUDIO

Boutique fitness studios sell an experience and a community, not just equipment access — so this theme is built entirely around energy and social proof, and it deliberately shares almost nothing structurally with a hardcore strength-gym site: no dark industrial palette, no static hero photo, no spec-sheet layouts. Everything here moves, pulses, and feels alive, because that's what a first-time visitor needs to feel before they'll book a trial class.

**How the core UX psychology principles are applied here specifically:**

- **The Halo Effect** — instead of a single hero photo, the very first thing a visitor sees is a live, moving mosaic of real class moments (a self-animating photo grid, detailed below) paired with a genuinely bookable trial-class widget sitting right in the hero. That combination — visible energy + an immediately actionable next step — creates an instant impression of a studio that's both alive and easy to say yes to, and that "easy and energetic" halo carries through how visitors read the pricing and schedule later.

- **Cognitive Fluency** — with a bold, saturated palette and constant motion, this theme could easily become overwhelming, so it enforces strict discipline elsewhere: only 3 colors ever appear together on one screen at once (violet + one of lime/coral, never both accents simultaneously), one card shape system, and the trial-booking flow is always exactly 3 steps, every time it appears. The visual energy is loud; the interaction model underneath is simple and repeatable, which is what keeps the experience feeling fun rather than chaotic.

- **Micro-Interactions & the Peak-End Rule** — this theme's whole motion language (the "Live Pulse System") is built from small, continuous, joyful feedback: buttons bounce with a spring on click, the heartbeat-line motif animates constantly in the background, class cards do a little "wiggle" on hover. The booking confirmation at the end of the trial-class flow is the biggest single burst of this energy on the whole site (celebratory motion + a personal welcome message from [FOUNDER_NAME]) — a deliberately engineered "peak" moment right at the point of conversion, so the emotional high point and the action you want the visitor to take happen at the same instant.

**Who this is for:** Younger urban professionals, first-time gym-goers intimidated by traditional gyms, people looking for community and variety over solo lifting.

**Design references:** A modern boutique fitness brand (Barry's/F45-adjacent energy), a music festival's website (bold gradient, movement), a lifestyle app's onboarding flow (playful, low-friction).

**NOT this:** Dark, industrial, static, spec-sheet-driven, serious/intimidating
**YES this:** Loud, joyful, communal, constantly-in-motion, low-friction to book

---

## 🛠️ TECH STACK

```
Framework         : React 18 + TypeScript
Styling           : Tailwind CSS + Custom CSS Variables + CSS gradients (mesh-style)
Animations        : Framer Motion — spring-based (bouncy, elastic — opposite feel
                    to a hard "impact" cut), plus a continuous SVG pulse-line loop
Fonts             : Clash Display (headings — bold, rounded-geometric, energetic)
                    Satoshi/Inter (body)
Icons             : Lucide, 2px stroke, rounded caps
Form              : Formspree (no backend)
WhatsApp          : wa.me direct link
Maps              : Google Maps embed
NO BACKEND        : 100% static
Performance       : Mosaic hero uses CSS grid + lazy-loaded WebP tiles, not video,
                    to keep the "constant motion" feeling fast-loading
```

---

## 🌐 GLOBAL DESIGN SYSTEM — PULSE STUDIO

### Color Palette
```css
--ink              : #14121F   /* Primary dark background */
--ink-lift         : #1D1A2E   /* Raised panels on dark */
--violet           : #7C3AED   /* Primary brand color */
--violet-glow      : #A78BFA   /* Lighter violet, glow effects */
--lime             : #CFFF04   /* Primary accent — CTAs, high-energy highlights */
--coral            : #FF5C7A   /* Secondary accent — used for community/social content */
--white            : #FFFFFF   /* Text on dark */
--white-muted      : #B4AFC7   /* Secondary text on dark */
--card-surface     : rgba(255,255,255,0.04)  /* subtle glass-lite cards on ink bg */
--gradient-hero    : linear-gradient(135deg, #7C3AED 0%, #FF5C7A 100%)
--gradient-glow    : radial-gradient(circle, rgba(124,58,237,0.4), transparent 70%)
```

### Typography
```
H1 / Hero          : Clash Display Semibold, 84px desktop / 42px mobile
                      letter-spacing: -0.01em, line-height: 1.0
                      color: white, with ONE key word set in lime (never violet
                      or coral for text — those stay reserved for shapes/UI)

H2 / Section Head    : Clash Display Medium, 44px / 26px, white

Stat Numbers          : Clash Display Semibold, 52px, lime — count-up animated

Section Labels          : Satoshi Bold, 12px, uppercase, letter-spacing 0.16em
                          color: coral, prefixed with a small pulsing dot (●,
                          animates opacity 100%→40%→100% continuously — literal
                          "pulse" motif carried into typography-level detail)

Body Text                : Inter Regular, 16px, line-height: 1.7, color: white-muted

Class Card Time            : Satoshi Bold, 15px, lime
```

### Layout
```
Max-width: 1200px
Border-radius: 28px on large cards, 20px on small cards, full pill on all buttons
Section padding: 100px top/bottom desktop / 56px mobile
```

### UI Components
```
Primary CTA          : Lime bg, ink text (dark-on-bright for max pop), full pill
                        padding: 16px 36px, font: Clash Display Medium, 15px
                        hover: scale(1.04) + soft lime glow shadow expands
                        click: spring "squish" (scaleY 0.92 → 1, scaleX 1.05 → 1)

Secondary CTA          : 2px solid white border, white text, full pill
                          hover: fills white, text becomes ink

Class Card              : card-surface bg (subtle glass), border-radius: 20px,
                           1px violet-glow border at 20% opacity
                           hover: "wiggle" — rotate(-1deg) → rotate(1deg) →
                           rotate(0deg) spring sequence, border brightens to 50%

Instructor Chip          : circular photo (56px) + name, full pill background
                            (violet at 15% opacity), used in class cards to show
                            who's teaching without a separate heavy component

Trial Booking Widget      : Large glass card (card-surface + backdrop-blur),
                             lime accent border-top (4px), always visible in hero
```

### Background Pattern System
```css
/* Ink base throughout, with soft gradient glow blobs (violet + coral,
   blurred 80px, low opacity) positioned behind key sections — NOT flat
   dark like Ironcore, always some soft color bleeding in from the edges: */

Hero: ink + gradient-glow (violet, top-left) + gradient-glow (coral, bottom-right)
Classes: ink-lift, gradient-glow (violet, subtle, center)
Instructors: ink
Membership: ink-lift + gradient-glow (coral, top-right)
Community/Testimonials: ink
Trial Booking: ink-lift + gradient-glow (violet, full-width, very subtle)
```

---

## 📦 LOADING SCREEN — PULSE STUDIO

**Duration:** 1.3s, background: ink
1. A pulse-line (SVG heartbeat/ECG-style path) draws across the screen center, lime stroke (0.6s), with a spring "blip" at the peak
2. On the blip, [LOGO_FILE] pops in with a spring bounce (scale 0 → 1.1 → 1)
3. "[STUDIO_NAME]" fades up below, Clash Display, white
4. Exit: pulse-line continues off-screen right, pulling the loader away with it (0.4s)

---

## 🔵 NAVBAR — PULSE STUDIO

**Style:** Fixed, ink bg with backdrop-blur (glass), always slightly transparent (never fully opaque — matches the "alive," layered feel)

**Layout:**
- LEFT: [LOGO_FILE] (30px) + "[STUDIO_NAME]" — Clash Display, 16px
- CENTER: Classes · Instructors · Membership · Community · Contact
  — Satoshi Bold, 14px, white-muted; hover: white + tiny lime dot appears left of the word (not underline — matches the pulse-dot motif)
- RIGHT: "Book Free Trial" — lime pill button

**Mobile:**
- Hamburger → full-screen ink overlay with a large animated pulse-line running vertically behind the menu links
- Links: Clash Display, 30px, spring-bounce in one at a time

**WhatsApp button:** circular, gradient (violet→coral), continuous soft pulse-scale animation (1 → 1.08 → 1, 2.5s loop) — this theme is allowed constant subtle motion everywhere, unlike Ironcore's static restraint

---

## 🎬 HERO — PULSE STUDIO (fully unique structure — no dark single-photo template, no split image/text template)

**Layout:** NOT a single background photo. Instead: **a self-animating photo mosaic** — a CSS grid of 9-12 small class-moment photos that continuously and slowly cross-fade/shuffle (each tile independently swaps to a different photo every 3-5s on a randomized loop), filling roughly the right 55% of the hero as a living, breathing backdrop. Left 45% holds text + the trial booking widget.

Section label: "● [MEMBERS_COUNT] MEMBERS AND COUNTING"

H1 (Clash Display Semibold, 84px, white):
"Sweat Together.
[Glow] Forever." — "Glow" in lime

Body (Inter, 16px, white-muted, max-width 420px):
"[CLASSES_PER_WEEK] classes a week across HIIT, dance, yoga and strength — pick your vibe, we'll bring the energy."

**Signature hero interaction — INSTANT TRIAL BOOKING WIDGET (embedded directly in the hero, not a separate page):**
Glass card, lime top border:
- Step 1: Pick a class type (chip select from [CLASS_TYPES])
- Step 2: Pick a day (this week, horizontal scroll chips: Mon-Sun)
- Live-updating result below: shows 2-3 matching real class time slots pulled from a hardcoded schedule object, each with instructor chip + spot count
- "Reserve My Spot →" lime button per matching slot

This must be a genuinely functional component with real state (selecting class type + day filters the visible slot results) — this is the hero's core conversion mechanic, playing the same centerpiece role the Live Plate Loader plays in Ironcore, but built around booking rather than a scroll-linked visual.

Bottom-left: 3 pulse-dot stat chips — "[MEMBERS_COUNT] Members" · "[CLASSES_PER_WEEK]/wk" · "[INSTRUCTORS_COUNT] Instructors"

---

## 🔥 SECTION — CLASSES — PULSE STUDIO

**Background:** ink-lift + subtle violet glow
Section label: "● FIND YOUR CLASS"
H2: "Every Way to Move"

**Layout:** Card grid (NOT a spec-sheet row like Ironcore) — each class type gets a large glass card with a looping short cross-fade of 2-3 photos (same mosaic-tile technique as hero, smaller scale), class name, vibe tags (chips: "High Intensity" / "Beginner Friendly" / "Low Impact"), and instructor chips of who teaches it

Hover: card "wiggle" animation (see UI Components) + a lime "See This Week's Times →" link slides up from bottom

---

## 📅 SECTION — WEEKLY SCHEDULE — PULSE STUDIO

**Background:** ink
Section label: "● THIS WEEK"
H2: "Full Class Calendar"

**Layout:** Interactive calendar grid (day columns × time rows), each populated slot is a small lime/violet-tinted pill showing class name + instructor initial. Clicking a pill opens a small popover with full details + "Reserve" button. Functional filter chips above (by class type) dim non-matching pills rather than hiding them (keeps spatial layout stable, reduces cognitive reshuffling — a small but deliberate fluency choice)

---

## 🧑‍🏫 SECTION — INSTRUCTORS — PULSE STUDIO

**Background:** ink
Section label: "● MEET THE CREW"
H2: "The People Behind the Energy"

**Layout:** Grid of circular instructor photos (NOT rectangular like Ironcore's B&W roster) with a colored gradient ring around each (violet→coral, rotates slowly on hover), name + specialty tag below, small Instagram-handle link

---

## 💜 SECTION — COMMUNITY / TESTIMONIALS — PULSE STUDIO

**Background:** ink + coral glow
Section label: "● THE COLLECTIVE"
H2: "Real Members, Real Energy"

**Layout:** Instagram-style masonry of member/class photos interspersed with quote cards (mixed grid, NOT a separate testimonials carousel) — creates a social-proof "wall" feeling rather than a formal review section

Quote cards among the photos:
- "I used to hate the gym. Now I look forward to 6am HIIT." — Neha R., Member
- "The community here is the reason I've stuck with it for 2 years." — Arjun P., Member

---

## 💳 SECTION — MEMBERSHIP — PULSE STUDIO

**Background:** ink-lift + coral glow
Section label: "● JOIN THE COLLECTIVE"
H2: "Pick Your Plan"

**Layout:** 3 pill-rounded cards (28px radius — softest in this theme's system, matching the "join us, it's easy" tone), horizontal layout with a toggle switch at top: "Monthly / Annual" (functional toggle that updates displayed prices)

Tiers: DROP-IN · UNLIMITED (middle, lime border + small "Best Value" pulse-dot label, not a heavy badge) · FOUNDING MEMBER (includes merch + priority booking)

CTA per card: "Choose Plan" gradient button (violet→coral)

---

## 📞 SECTION — TRIAL BOOKING / CONTACT — PULSE STUDIO

**Background:** ink-lift + subtle violet glow
Section label: "● LET'S GO"
H2: "Book Your Free Trial Class"

**Layout:** Expanded version of the hero widget (full form now, Formspree-connected) — this is intentional repetition: the visitor already tried the lightweight version in the hero, now gets the complete flow

```html
<form action="https://formspree.io/f/[FORMSPREE_ID]" method="POST">
```
Fields: Name · Phone · Email · Preferred Class (from [CLASS_TYPES]) · Preferred Day/Time · Have you worked out before? (Yes/No toggle)
Submit: "Reserve My Free Trial 🎉" — gradient button, spring-squish on click

**Success state (the engineered "peak" moment per the philosophy above):**
Confetti-style burst animation (small lime/coral/violet dots, brief, tasteful — not overwhelming) + a warm personal note:
"You're in! [FOUNDER_NAME] and the team can't wait to sweat with you. Check your email for class details."

Sidebar: map, [ADDRESS], [PHONE], [WHATSAPP], studio hours

---

## 🔻 FOOTER — PULSE STUDIO

**Background:** #0E0C17 (deepest ink)
**Layout:** 3-column, Satoshi throughout
Col 1: [LOGO_FILE] + [STUDIO_NAME] + short energetic line
Col 2: [CLASS_TYPES] as text links
Col 3: [PHONE] / [WHATSAPP] / [INSTAGRAM] + "Website by Vayra Media · vayramedia.in" (lime text)
Bottom: "© [year] [STUDIO_NAME] · All Rights Reserved"

---

## 🌀 ANIMATION SYSTEM — PULSE STUDIO

```js
// Spring-based "elastic" motion used throughout — opposite feel to Ironcore's
// hard-cut impact system:
const springConfig = { type: "spring", stiffness: 300, damping: 20 };

initial: { opacity: 0, y: 20, scale: 0.96 }
whileInView: { opacity: 1, y: 0, scale: 1 }
transition: springConfig

// Continuous pulse-dot (section labels, WhatsApp button): opacity loop
// 1 → 0.4 → 1, 2s ease-in-out, infinite

// Mosaic hero tiles: each tile independently cross-fades to a new photo
// every 3-5s (randomized per-tile delay so they never sync/flash together)

// Class card "wiggle" hover: rotate -1deg → 1deg → 0deg, spring, 0.4s total

// Button click "squish": scaleY 1 → 0.92 → 1, scaleX 1 → 1.05 → 1, spring,
// 0.3s — tactile, playful feedback on every primary action

// Trial booking success: confetti burst (12-16 small particles, random
// trajectories, fade+fall, 1.2s) + success message spring-scales in
```

---

## 📱 MOBILE — PULSE STUDIO

- Hero: mosaic moves ABOVE text (full-width, shorter height), booking widget stacks below headline
- Classes: single column cards, mosaic cross-fade reduced to static image per card (performance)
- Weekly schedule: day columns become a horizontal swipe, one day visible at a time
- Instructors: 2-column grid
- Community wall: single column masonry
- Membership: vertical stack, Unlimited plan first
- Sticky mobile element: small floating "Book Free Trial" pill, bottom-center, always visible

---

## 🔍 SEO SETUP

```html
<title>[STUDIO_NAME] — Boutique Fitness Studio in [CITY] | HIIT, Yoga, Dance Cardio</title>
<meta name="description" content="[STUDIO_NAME] — [CLASSES_PER_WEEK] classes a
      week across HIIT, dance cardio, yoga and strength in [CITY].
      [MEMBERS_COUNT] members. Book your free trial class today.">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "name": "[STUDIO_NAME]",
  "address": { "@type": "PostalAddress", "streetAddress": "[ADDRESS]" },
  "telephone": "[PHONE]",
  "foundingDate": "[FOUNDED_YEAR]"
}
</script>
```

---

## ✅ FINAL CHECKLIST — PULSE STUDIO

- [ ] All [BRACKETED] values replaced
- [ ] Clash Display + Inter/Satoshi loading
- [ ] NO backend — Formspree ID set
- [ ] Hero mosaic: tiles independently cross-fade on randomized loop, not synced
- [ ] Hero: Instant Trial Booking Widget functional (class + day selection filters real slot results)
- [ ] Weekly Schedule: interactive calendar grid, filter-dims (doesn't hide) non-matching slots
- [ ] Classes: card "wiggle" hover working, mosaic mini cross-fade per card
- [ ] Instructors: gradient ring rotates slowly on hover
- [ ] Community section: mixed photo/quote masonry, not a formal carousel
- [ ] Membership: Monthly/Annual toggle functional, updates displayed prices
- [ ] Contact: full trial booking form functional via Formspree, confetti success animation working
- [ ] Continuous pulse-dot animation on section labels + WhatsApp button
- [ ] Spring/elastic easing applied consistently — no hard cuts anywhere in this theme
- [ ] Footer: "Website by Vayra Media · vayramedia.in" in lime
- [ ] Meta tags + ExerciseGym schema set

---
*Template by Vayra Media (vayramedia.in) · Pulse Studio Theme · Boutique HIIT & Group Fitness Studio Website*
*Loud. Joyful. Alive. No Backend Required.*

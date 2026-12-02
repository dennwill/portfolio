# DESIGN.md

Design reference based on **get.tech**, the .tech domain registry homepage. Analyzed 2026-12-02 from its live HTML and `main.css` (v3.28).

> **In one line:** a dark, terminal-flavored editorial look. Near-black canvas, warm cream headlines, muted slate body text, and one coral accent. Mono type for anything that acts like a command (buttons, tabs, URLs), and lowercase, short copy.

---

## 1. Design principles

1. **Dark by default, warm not cold.** The background is a neutral near-black (`#0f1012`), but headlines use a warm off-white (`#f0ece6`), never pure white. The result feels like paper under low light, not a code editor.
2. **One loud color.** Coral (`#fc8a7d`) is reserved for primary CTAs and the brand keyword (`.tech`). Lavender, sage, and teal appear only as small accents.
3. **Code as decoration, not as gimmick.** Monospace is used for interactive or "system" text: buttons, tab labels, domain URLs. A blinking `_` cursor after the hero keyword is the only overt terminal motif.
4. **Lowercase, few words.** Section headings are lowercase sentences ("our partners", "questions? consider them answered."). The copy brands itself as "No fluff. No extra words."
5. **Proof over promises.** Most of the page is social proof: startup logos, backers ("Backed by Y Combinator"), founder quotes, partner logos.
6. **Soft geometry.** Large radii (up to 6rem on desktop cards), 1px hairline borders at very low opacity, no drop shadows.

---

## 2. Color

### Core palette

| Token | Hex | Role |
|---|---|---|
| `--color-bg` | `#0f1012` | Page background. Also the text color on coral buttons. Used most often in the stylesheet. |
| `--color-surface` | `#16181c` | Raised cards (use-case highlight cards, sidebars, table heads) |
| `--color-surface-translucent` | `rgba(38,44,50,.3)` | Testimonial cards |
| `--color-border` | `#262c32` | Dividers, accordion rules, footer top border |
| `--color-hairline` | `hsla(36,25%,92%,.075)` | 1px card outline (cream at 7.5% opacity) |
| `--color-heading` | `#f0ece6` | All headings, emphasized text, outlined-button text |
| `--color-text` | `#79838c` | Body copy, inactive tabs, placeholders |
| `--color-text-dim` | `#52585f` | Accordion answers, author meta, outlined-button border |
| `--color-text-white` | `#ffffff` | Small emphasis spans only (e.g. `.tech` inside card URLs, author names) |

### Accents

| Token | Hex | Role |
|---|---|---|
| `--color-primary` | `#fc8a7d` | **Coral.** Primary buttons, hero `.tech` keyword, error text |
| `--color-primary-hover` | `#fb6655` | Button hover / focus (`#fb7464` is an intermediate step) |
| `--color-secondary` | `#cab8ec` | **Lavender.** Secondary highlight (`.text-secondary`), tooltips, campaign variants. Hover `#bba4e7` |
| `--color-green` | `#bdceb4` | **Sage.** Default link color, `.tech` suffix in testimonial URLs, success states |
| `--color-blue` | `#9cc4cd` | **Teal.** Links inside long-form content. Hover `#bed8de` |

### Light surfaces (secondary pages only)

| Token | Hex | Role |
|---|---|---|
| `--color-cream` | `#f0ece6` | Search bar fill, light section background |
| `--color-paper` | `#fefcf9` | Long-form content background |
| `--color-input-lavender` | `#eeebf3` | Alternate input fill |

### Rules
- Never use pure `#000` or `#fff` for large areas. Stay on the `#0f1012` / `#f0ece6` pair.
- Coral appears **at most once or twice per viewport**: the primary CTA and/or the keyword.
- Text on coral is `#0f1012`, never white.
- Fade edges of horizontally scrolling rows into the background with `linear-gradient(270deg, rgba(15,16,18,0), #0f1012)`.

---

## 3. Typography

### Families

| Role | Family | Fallback | Used for |
|---|---|---|---|
| Display | **Funnel Display** | sans-serif | h1–h6 |
| Body | **DM Sans** | sans-serif | Paragraphs, UI copy |
| Mono | **IBM Plex Mono** | monospace | Buttons, tab labels, domain URLs, footer/system text |

All three are on Google Fonts.

### Fluid root size

The whole system is set in `rem` on top of a root size that changes with each breakpoint. Everything scales together:

| Viewport | `html { font-size }` |
|---|---|
| < 768px | 5px |
| ≥ 768px | 5.5px |
| ≥ 992px | 6.25px |
| ≥ 1200px | 7px |
| ≥ 1400px | 8.5px |
| ≥ 1600px | 10px |

### Scale (desktop → mobile, in rem)

| Element | Size | Weight | Tracking | Line-height | Notes |
|---|---|---|---|---|---|
| h1 | 7.2 → 4.8 | 500 | −0.4rem → −0.1rem | 1.1 | Tight negative tracking |
| h2 | 5.2 | 400 | +0.064rem | 1.1 | Lowercase sentence |
| h3 (tabs) | 2.4 → 1.2 | 400 | 0.04em | 3 × size | Mono, UPPERCASE, underlined |
| Body | 2.8 → 1.7 | 400 | 0.04–0.056rem | ~1.2 | Color `--color-text` |
| Button | 3.0 → 1.6 | 500 | default | 1 | Mono |
| Card URL | 2.3 → 1.4 | 400 | default | 1 | Mono, cream |
| Footer | 2.4 → 1.5 | 300 | default | — | Light weight |

At 1600px+ that's a 72px h1 and 28px body text. Type is big and airy.

### Rules
- Headings use weight 400–500. The display face carries the personality, so never bold it.
- Headings are lowercase. UPPERCASE is reserved for mono tab labels and modal titles.
- Highlight keywords inline with a color span (`.text-primary`, `.text-secondary`), not with weight.

---

## 4. Spacing & layout

| Token | Value | Notes |
|---|---|---|
| `--section-pad` | `10rem` | Vertical padding per section (≈100px at desktop) |
| `--section-gutter` | `2rem` | Horizontal page gutter |
| `--gap` | `8rem` / `10rem` | Large column gaps |
| `--card-margin` | `5rem` | Between testimonial cards |
| Accordion `--pad` | `3.6rem` → `2.48rem` | Row padding |

**Container:** Bootstrap-style. `max-width` 540 / 720 / 960 / 1140 / **1290px**, 15px side padding.

**Breakpoints:** 576, 768, 992, 1200, 1400, 1600, 2300px (min-width). Mobile overrides at `max-width: 767.98px` and `991.98px`.

**Recurring layout: asymmetric two-column.** Heading on the left, content on the right:
- Testimonials: left `39%` (heading + subcopy, `padding-right: 9rem`), right `61%` (2-up card grid).
- FAQs: left `41.5%`, right `58.5%` (accordion).
- Columns stack on mobile.

---

## 5. Shape, borders, elevation

- **Radius scale:** `0.5rem` / `1rem` (inputs, buttons: `--input-radius`), `2rem`–`3rem` (mobile cards), `6rem` (desktop cards), `50%` (dots/avatars).
- **Borders:** always 1px. Use `--color-hairline` on cards and `--color-border` on dividers.
- **Elevation:** none. Separate layers with surface color (`#0f1012` → `#16181c`) and hairlines, not shadows.

---

## 6. Components

### Button
```css
.btn {
  --btn-color: #fc8a7d;
  --btn-pad-y: 1.2rem; --btn-pad-x: 2.5rem;   /* varies per context: up to 2rem / 4.5rem */
  display: inline-flex; align-items: center; justify-content: center;
  background: var(--btn-color);
  border: 1px solid var(--btn-color);
  border-radius: var(--input-radius);          /* 0.5–1rem */
  color: #0f1012;
  font: 500 3rem/1 "IBM Plex Mono", monospace; /* 1.6rem mobile */
  padding: var(--btn-pad-y) var(--btn-pad-x);
  transition: color .15s ease-in-out, border-color .15s ease-in-out, background-color .15s ease-in-out;
}
.btn:hover, .btn:focus-visible { --btn-color: #fb6655; }
```
- **Outlined variant** (`.btn--outlined`): transparent fill, `border-color: #52585f`, text `#f0ece6`. On hover the border lightens to `#79838c`.
- Labels are short and lowercase: `search`, `login`, `contact`.

### Search bar (hero)
- Cream pill (`background: #f0ece6`, `border-radius: var(--input-radius)`), ~62rem wide.
- Input has dark text (`#0f1012`), placeholder `#79838c`, left padding for an inline icon.
- A coral `search` button sits inside the bar on the right (`margin-left: 1rem`).
- Validation errors show below in coral: "Please enter a valid domain name".

### Navbar
- Absolutely positioned over the hero (`position: absolute; top: 0`), transparent background, `padding: 6rem gutter 4rem`.
- Logo on the left (`height: 6.1rem` → `3.5rem`). Lowercase text links on the right (`contact`, `login`).
- A compact search button fades in (`opacity` / `visibility`) once the hero search scrolls out of view. It slides in with the `navbarSlideIn` animation.

### Highlight card (use cases)
- `background: #16181c`, hairline border, `border-radius: 6rem` (3rem mobile), `min-width/height: 32rem`, `padding: 5rem 3rem 3rem`.
- Content stacks vertically: company logo → backer line in body text ("Backed by Y Combinator") → mono URL `www.alice` + white `.tech`.
- Cards sit in a horizontally scrolling row with the scrollbar hidden and `4rem` gaps.

### Category tabs
- Mono, UPPERCASE, `#79838c`, underlined with `text-underline-offset: 2rem`, `padding: 0 6rem`.
- The active tab gets a coral indicator (`--active:before { background: #fc8a7d; border-radius: .8rem }`).
- The tab row scrolls horizontally on mobile.
- Categories: Finance, Education, Healthcare, Automobile, Dev Ops, Web 3, Hardware, Business Intelligence.

### Logo marquee
- Rows of `logo + www.name.tech` items scroll continuously (`--animation-duration: 70s` / `90s`, alternating directions via `slideLeft` / `slideRight`).
- They pause on hover or press. Edges fade into the background with ~50vh gradient masks on both sides.

### Testimonial card
- `background: rgba(38,44,50,.3)`, hairline border, `border-radius: 6rem`, `padding: 6rem 6rem 7.2rem`.
- Quote in body text. Author name in white, title in `<small>` dim.
- The URL row is mono cream with a sage `.tech` and a small square glyph before it.
- Laid out 2-up (`width: calc(50% - .588em)`).

### Accordion (FAQ)
- Rows are separated by 1px `rgba(38,44,50,.5)` rules (top rule on the first row).
- Header is a flex row: question on the left, +/− SVG icon on the right.
- Body is `#52585f` and collapses via `max-height: 0; opacity: 0` → open, with `transition: all .2s ease-in-out`.

### Footer
- `border-top: 1px solid #262c32`, light weight (300), `2.4rem` → `1.5rem`.
- Legal line ("© 2026 … All Rights Reserved") on the left. Lowercase links on the right: blog, privacy policy, whois, report abuse, legal.
- Links inherit color with no underline.

### Modals (login / signup)
- Titles are UPPERCASE ("LOG IN TO PLACE YOUR ORDER!"). Primary action uses the solid button, secondary uses outlined ("Create Account").

---

## 7. Motion

| Pattern | Spec |
|---|---|
| Scroll reveal | `opacity` + `transform`, `--reveal-duration: 1s`, `--reveal-delay: .2s`, `--reveal-stagger: .2s`, easing `cubic-bezier(0,0,0,1)` (strong ease-out). Elements carry `data-animated-reveal="n"` for stagger order. |
| Typing hero | The keyword is typed in with typed.js. A `_` cursor pseudo-element blinks via `@keyframes blink` (`1s step-end infinite`). |
| Hero illustration | Lottie (bodymovin 5.12) animation. |
| Hover / focus | `.15s ease-in-out` on color, border, background. Small transforms at `.15–.3s`. |
| Marquee | 70s / 90s linear loops. Pauses on hover. |
| Accordion | `max-height .35s ease, opacity .25s ease`. |

Keep motion slow and ease-out. Nothing bounces.

---

## 8. Page structure (homepage)

1. **Navbar:** logo · `contact` · `login`
2. **Hero:** h1 "nothing says tech like being on **.tech**_" (coral keyword with blinking cursor), subline "No fluff. No extra words. Just a sharp .tech domain that signals you're building real tech.", domain search bar with a `search` CTA.
3. **Use cases:** h2 "500K+ builders trust .tech for their tech startups." with subcopy. Below it: a highlight-card scroller (startup logo + backer + URL), category tabs, and a logo marquee.
4. **Testimonials:** h2 "these founders agree, ".tech just makes sense!"" on the left, two founder quote cards on the right.
5. **Partners:** h2 "our partners" (community and dev-platform logos). Then "Get your .tech domain at:" (registrar logos).
6. **FAQs:** h2 "questions? consider them answered." on the left, accordion on the right.
7. **Footer.**

---

## 9. Voice & copy

- **Tone:** confident, terse, builder-to-builder.
- **Case:** lowercase headings and nav. Sentence case for body text.
- **Patterns:** short declaratives in groups of three ("No fluff. No extra words. Just…"), a question answered right away ("questions? consider them answered."), audience words like *builders*, *founders*, *startups*, *investors*.
- **Emphasis:** color the key noun (`.tech`) instead of adding adjectives.

---

## 10. Starter tokens

```css
:root {
  /* color */
  --color-bg: #0f1012;
  --color-surface: #16181c;
  --color-surface-translucent: rgba(38, 44, 50, .3);
  --color-border: #262c32;
  --color-hairline: hsla(36, 25%, 92%, .075);
  --color-heading: #f0ece6;
  --color-text: #79838c;
  --color-text-dim: #52585f;
  --color-primary: #fc8a7d;
  --color-primary-hover: #fb6655;
  --color-secondary: #cab8ec;
  --color-green: #bdceb4;
  --color-blue: #9cc4cd;

  /* type */
  --font-display: "Funnel Display", sans-serif;
  --font-body: "DM Sans", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  /* shape & space */
  --radius-input: 1rem;
  --radius-card: 6rem;
  --section-pad: 10rem;
  --section-gutter: 2rem;

  /* motion */
  --ease-out: cubic-bezier(0, 0, 0, 1);
  --reveal-duration: 1s;
  --reveal-stagger: .2s;
}

html { font-size: 5px; }
@media (min-width: 768px)  { html { font-size: 5.5px; } }
@media (min-width: 992px)  { html { font-size: 6.25px; } }
@media (min-width: 1200px) { html { font-size: 7px; } }
@media (min-width: 1400px) { html { font-size: 8.5px; } }
@media (min-width: 1600px) { html { font-size: 10px; } }

body {
  background: var(--color-bg);
  color: var(--color-text);
  font: 400 1.7rem/1.2 var(--font-body);
  letter-spacing: .0561rem;
}
@media (min-width: 768px) { body { font-size: 2.8rem; letter-spacing: .04rem; } }

h1, h2, h3, h4, h5, h6 {
  color: var(--color-heading);
  font-family: var(--font-display);
  font-weight: 400;
  line-height: 1.1;
}
```

> **Note on adapting this:** this file describes get.tech's visual language as a reference. If you apply it to this portfolio, adapt the patterns (palette roles, type pairing, layout rhythm). Don't copy the brand's logo, illustrations, or copy.

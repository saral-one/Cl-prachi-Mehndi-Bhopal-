---
version: alpha
name: MehndiGo
description: A premium wedding-booking system with editorial serif headlines, high-contrast call-to-action buttons, and soft coral accents on a bright, spacious canvas.
colors:
  primary: "#111827"
  secondary: "#F04438"
  tertiary: "#E5E7EB"
  neutral: "#FFFFFF"
  surface: "#FFFFFF"
  on-surface: "#111827"
  error: "#EF4444"
  accent-soft: "#FFF1F1"
  border: "#E4363626"
  border-strong: "#10182840"
  coral: "#E6373733"
typography:
  headline-display:
    fontFamily: Playfair Display
    fontSize: 60px
    fontWeight: 600
    lineHeight: 66px
    letterSpacing: 0px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 44px
    fontWeight: 600
    lineHeight: 60px
    letterSpacing: 0px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 33px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: 0px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 29.25px
    letterSpacing: 0px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.08em
  nav-link:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.08em
  pill-label:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.1em
  eyebrow:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 32px
  section: 96px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.neutral}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 14px 32px
    height: 54px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 14px 32px
    height: 54px
  button-secondary-border:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: 12px 28px
    height: 50px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: 32px
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px 12px
---
# MehndiGo

## Overview
MehndiGo feels premium, wedding-focused, and lightly editorial, with a polished service-brand tone rather than a playful consumer-app feel. The layout is spacious and airy, balancing trust-building information with a strong conversion flow. Serif headlines and coral accents create a luxe, celebratory mood suited to brides and families booking artists for special occasions.

## Colors
- **Primary (#111827):** A deep ink used for the main text, navigation, and the strongest button treatments. It gives the brand a formal, trustworthy foundation.
- **Secondary (#F04438):** A vivid coral-red used for emphasis, active states, and conversion highlights. It supplies energy without feeling neon or overly aggressive.
- **Surface (#FFFFFF):** The dominant background color, keeping the interface bright, clean, and uncluttered. It lets the typography and coral accents breathe.
- **On-surface (#111827):** The primary readable text color on white surfaces. It ensures strong contrast for headlines, labels, and navigation.
- **Accent-soft (#FFF1F1):** A pale blush background for badges, pills, and subtle highlight treatments. It reinforces the wedding theme with a gentle romantic tint.
- **Border (#E4363626):** A very soft coral-tinted border used for cards and UI outlines. It keeps containers visible while preserving the minimal feel.
- **Border-strong (#10182840):** A darker translucent border for outlined buttons and separators. Use sparingly when the UI needs stronger definition.
- **Coral (#E6373733):** A low-opacity coral wash used for shadows and delicate emphasis. It adds warmth without competing with content.
- **Tertiary (#E5E7EB):** A neutral light gray for secondary dividers and less prominent UI edges. It helps structure content without heaviness.
- **Error (#EF4444):** Reserved for alerts, invalid states, or critical indicators. It should be used selectively to avoid confusing it with the brand accent.

## Typography
Headlines use Playfair Display with a confident, high-contrast serif voice. The large display sizes create a luxury/editorial feeling, especially in hero sections where the brand wants to feel elegant and wedding-worthy.

Body copy uses Inter for clarity and modern readability. Regular weights keep paragraphs approachable, while medium and semibold weights support labels, metadata, and controls without competing with the serif headings.

Uppercase and letter-spacing are important for small navigational and badge-style text. Use tighter, all-caps styling with increased tracking for pills, nav links, and eyebrow labels to echo the crisp, premium UI language.

## Layout
The layout is centered and wide, with a large hero area and generous negative space. Content tends to sit in a fixed-max-width container rather than a dense fluid grid, so the design feels calm and premium on large screens.

Spacing follows a clear 8px-based rhythm with larger jumps for sections and hero composition. Use `spacing.xs` and `spacing.sm` for tight UI details, `spacing.md` and `spacing.lg` for card internals and component separation, and `spacing.section` for major vertical breaks.

Buttons, cards, and content blocks use generous internal padding to reinforce the spacious feel. Horizontal alignment is clean and symmetrical, with enough breathing room around call-to-action clusters to keep the experience uncluttered.

## Elevation & Depth
Depth is subtle rather than dramatic. The system relies on soft borders, mild shadows, and tonal contrast instead of heavy drop shadows or layered glass effects.

Cards and UI callouts use a faint coral border and a very light shadow to float above the white background. This keeps the interface tactile while preserving the refined, modern wedding-brand aesthetic.

## Shapes
The shape language is soft and rounded, with pill buttons and gentle card radii. Interactive elements often use full rounding, while larger containers use `rounded.xl` for a polished, inviting look.

Avoid sharp corners except where structural simplicity is needed. The overall feeling should be smooth, friendly, and premium rather than rigid or technical.

## Components
Buttons are highly prominent and rounded. Use `button-primary` for the main conversion action: dark background, white text, `rounded.full`, and generous horizontal padding. Use `button-secondary` for the white outlined alternative with dark text. Use `button-secondary-border` for lighter utility actions where the coral brand accent should be visible but not dominant.

Buttons should feel substantial, with a minimum height around 54px and comfortable padding. Text should be semibold, concise, and ideally all-caps or title case depending on context. Hover states should preserve the same shapes while slightly increasing contrast or tint; avoid sharp color inversions.

Cards use `card` with a white background, `rounded.xl`, soft coral-tinted borders, and subtle shadowing. They should hold social proof, artist summaries, and feature highlights without appearing heavy.

Inputs should be clean, white, and lightly bordered, with rounded corners and clear focus states. The visible pattern suggests search fields and filter controls that are unobtrusive but highly legible, using the primary text color and a soft border rather than bold fills.

Chips and category pills should remain compact, rounded, and easy to scan. Default chips are white with subdued borders; active chips can switch to the dark primary fill to indicate selection.

Navigation links should use uppercase or near-uppercase styling with generous tracking and moderate weight. They should look like a premium menu bar rather than a dense utility nav.

Badges and trust callouts should use small pill containers with soft borders or blush backgrounds. Keep iconography simple and paired with short, confidence-building copy.

## Do's and Don'ts
- Do keep the interface bright, spacious, and conversion-oriented.
- Do use Playfair Display for hero headlines and Inter for all UI text.
- Do prefer pill-shaped buttons and chips over sharp rectangular controls.
- Do use coral as an accent for emphasis, not as a full-surface background.
- Do keep borders soft and shadows subtle.
- Don't introduce heavy gradients, dark panels, or dramatic depth effects.
- Don't replace the serif headline style with a generic sans-serif system.
- Don't overcrowd sections; preserve generous whitespace around content blocks.
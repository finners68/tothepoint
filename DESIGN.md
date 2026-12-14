---
version: alpha
name: The Garden Builders
description: A refined garden-services brand blending editorial elegance with practical, trust-building calls to action.
colors:
  primary: "#d0563f"
  secondary: "#8f8a44"
  tertiary: "#ffffff"
  neutral: "#f5f1e8"
  surface: "#ffffff"
  on-surface: "#525252"
  error: "#c63f3f"
  border: "#e5e7eb"
  overlay: "#00000099"
typography:
  headline-display: { fontFamily: "PalatinoStdRoman", fontSize: "48px", fontWeight: 400, lineHeight: "60px" }
  headline-lg: { fontFamily: "PalatinoStdRoman", fontSize: "40px", fontWeight: 400, lineHeight: "48px" }
  headline-md: { fontFamily: "GillSansMTStd-Book", fontSize: "32px", fontWeight: 400, lineHeight: "35.2px" }
  headline-sm: { fontFamily: "GillSansMTStd-Book", fontSize: "24px", fontWeight: 400, lineHeight: "30px" }
  subhead-lg: { fontFamily: "Josefin Sans", fontSize: "20px", fontWeight: 300, lineHeight: "28px" }
  subhead-md: { fontFamily: "Josefin Sans", fontSize: "18px", fontWeight: 300, lineHeight: "24px" }
  body-lg: { fontFamily: "Josefin Sans", fontSize: "18px", fontWeight: 300, lineHeight: "28px" }
  body-md: { fontFamily: "Josefin Sans", fontSize: "16px", fontWeight: 300, lineHeight: "24px" }
  body-sm: { fontFamily: "Josefin Sans", fontSize: "14px", fontWeight: 300, lineHeight: "20px" }
  label-lg: { fontFamily: "Josefin Sans", fontSize: "16px", fontWeight: 400, lineHeight: "20px" }
  label-md: { fontFamily: "Josefin Sans", fontSize: "14px", fontWeight: 400, lineHeight: "18px", letterSpacing: "0.02em" }
  label-sm: { fontFamily: "Josefin Sans", fontSize: "12px", fontWeight: 400, lineHeight: "16px", letterSpacing: "0.04em" }
  nav-link: { fontFamily: "Josefin Sans", fontSize: "14px", fontWeight: 300, lineHeight: "18px", letterSpacing: "0.03em" }
  button-text: { fontFamily: "Josefin Sans", fontSize: "14px", fontWeight: 400, lineHeight: "16px", letterSpacing: "0.04em" }
rounded: { none: 0px, sm: 4px, md: 8px, lg: 12px, xl: 16px, full: 9999px }
spacing: { xs: 8px, sm: 20px, md: 30px, lg: 70px, xl: 100px }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "{colors.surface}", typography: "{typography.button-text}", rounded: "{rounded.none}", padding: "13px 30px", height: "40px" }
  button-primary-hover: { backgroundColor: "{colors.secondary}", textColor: "{colors.surface}" }
  button-secondary: { backgroundColor: "transparent", textColor: "{colors.surface}", typography: "{typography.button-text}", rounded: "{rounded.none}", padding: "13px 30px", height: "40px" }
  button-secondary-hover: { backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}" }
  button-tertiary: { backgroundColor: "transparent", textColor: "{colors.on-surface}", typography: "{typography.label-md}", padding: "0px" }
  card: { backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", rounded: "{rounded.md}", padding: "16px" }
  input: { backgroundColor: "{colors.surface}", textColor: "{colors.on-surface}", rounded: "{rounded.none}", padding: "12px 16px" }
  chip: { backgroundColor: "{colors.neutral}", textColor: "{colors.on-surface}", rounded: "{rounded.full}", padding: "6px 12px" }
---

# Design system

The site's visual language (colours, type, shapes, spacing) follows the tokens above; `src/styles.css` maps each one to a CSS variable.

- Hero sections are spacious and image-led, with white text over a dark overlay.
- Terracotta `primary` is kept for the main "request a quote" path; olive `secondary` for brand details and hover.
- Serif (Palatino) for display headlines, Gill Sans for section headings, Josefin Sans light for body and UI.
- Square buttons and inputs; cards get a modest 8px radius and a pale border, no heavy shadows.
- Palatino and Gill Sans are licensed fonts: the CSS uses them where installed and falls back to close system faces.

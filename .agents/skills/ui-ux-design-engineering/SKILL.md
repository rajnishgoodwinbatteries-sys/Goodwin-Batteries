---
name: ui-ux-design-engineering
description: World-class UI/UX design engineering, visual craft, WCAG AA/AAA color contrast, typography, motion, and mobile-first responsiveness guidelines (synthesizing ibelick/ui-skills, anthropics/frontend-design, vercel-labs/web-design-guidelines, jakubkrehel/skills, nextlevelbuilder/ui-ux-pro-max, and shadcn/ui). Load whenever creating, auditing, or refactoring any UI component, page, form, or layout.
---

# UI/UX Design Engineering & Accessibility Skill

## 1. Non-Negotiable Contrast & Color Visibility Rules (WCAG AA/AAA)
- **Light surfaces (`bg-white`, `bg-slate-50`, `bg-[#F6F8F7]`, `bg-background`, `bg-surface`)**:
  - Primary body text MUST be `#0F171A` / `text-slate-900` (contrast >= 14:1).
  - Secondary/muted text MUST be `#475569` / `text-slate-600` or darker (never `text-slate-300` or `text-gray-300` on light backgrounds).
  - Form inputs (`<input>`, `<select>`, `<textarea>`) MUST explicitly set `bg-white text-slate-900 placeholder:text-slate-400 border-slate-300` so typed text is always 100% visible across iOS, Android, and desktop OS dark/light modes.
- **Dark surfaces (`bg-[#0B1215]`, `bg-[#071426]`, `bg-slate-950`)**:
  - Primary text MUST be `text-white` (`#FFFFFF`).
  - Secondary text MUST be `text-slate-300` or lighter (never `text-slate-600` or `text-slate-700` on dark backgrounds).
  - Accent links/labels MUST use bright high-contrast shades (`text-emerald-400`, `text-sky-400`, `text-[#F5B800]`) rather than dark brand green (`#00843D` fails contrast on dark obsidian!).
- **Buttons**:
  - Dark green (`#00843D`) or Deep Navy (`#071426`) buttons MUST use `text-white` (NEVER `text-black`).
  - Bright WhatsApp Green (`#25D366`) or Gold (`#F5B800`) buttons MUST use deep dark text (`text-[#052411]` or `text-[#0B1215]`).
- **Native OS Controls**:
  - Keep `color-scheme: light;` on `:root` so `<select>` dropdown menus and `<option>` items never render white-on-white on dark-mode macOS/iOS devices.

## 2. Mobile-First & Multi-Viewport Responsiveness (360px – 1440px)
- Zero horizontal overflow (`overflow-x: clip` on `html, body`, `min-w-0` on flex children, `break-words` on long headings).
- Minimum touch target size of `44px × 44px` (`py-3` / `min-h-[44px]`) for all interactive buttons, tabs, and links on mobile.
- Single-column stacking below `sm:`/`md:` with clear vertical breathing room; sticky mobile CTAs must add matching bottom padding (`pb-20 md:pb-0`) so footer links are never covered.
- Never place fixed floating widgets where they overlap another sticky bar or drawer.

## 3. Typography & Visual Hierarchy
- Use `font-heading` (`Outfit`) for display headlines and section titles with tight tracking (`tracking-tight`) and crisp line-height (`leading-[1.06]`).
- Use `font-sans` (`Inter`) for body prose (14px–16px, `leading-relaxed`, max width `65ch`).
- Use `font-mono` (`JetBrains Mono`) for technical specs, prices, phone numbers, serial codes, and telemetry badges (`tabular-nums`).
- Avoid generic AI slop: replace raw emojis in navigation/cards with crisp `lucide-react` icons, use deliberate dark/light section rhythm, and maintain consistent border radii (`rounded-xl`, `rounded-2xl`, `rounded-3xl`).

## 4. Accessibility, Focus States & Motion
- Every interactive element must show a visible `:focus-visible` ring (`ring-2` or `outline: 2px solid #00843D`).
- Every icon-only button must include `aria-label`.
- Respect `prefers-reduced-motion: reduce` for GSAP, Framer Motion, and CSS transitions.
- Never use `animate-ping` or loud infinite motion where it distracts from conversion CTAs.

## 5. Pre-Ship UI Verification Checklist
1. Scan for `text-white` inside light containers and `text-black` inside dark/brand buttons.
2. Verify all form inputs, selects, and textareas have explicit readable text + placeholder contrast.
3. Verify mobile viewports (360px, 390px) have zero horizontal overflow and readable font sizes (`>= 12px`).
4. Run `npm run build` and confirm zero TypeScript or CSS bundling errors.

# ImanAI Design System

**Blueprint:** `src/components/HomePage.jsx` and `src/components/HomePage.css`  
**Status:** Canonical project system  
**Scope:** Homepage, shared learning menus, subject hubs, and future learning screens

## Brand direction

ImanAI is friendly, clear, and encouraging. Use soft surfaces, strong navy text, a bright blue action colour, and green success/growth cues. Decorations support the learning experience; they must not reduce readability.

## Canonical colour palette

| Role | Token | Hex | Use |
|---|---|---|---|
| Brand navy | `--ds-brand-navy` | `#081B49` | Primary headings and high-emphasis text |
| Brand blue | `--ds-brand-blue` | `#0B6EBD` | Links and deeper blue actions |
| Bright blue | `--ds-brand-blue-bright` | `#0089F9` | Primary subject/CTA blue |
| Blue soft | `--ds-brand-blue-soft` | `#E8F5FF` | Blue tint and selected surfaces |
| Brand green | `--ds-brand-green` | `#087640` | Brand heading and learning positive states |
| Bright green | `--ds-brand-green-bright` | `#13A86B` | Growth and highlight accents |
| Green soft | `--ds-brand-green-soft` | `#EDFDF4` | Streak and success surfaces |
| Primary surface | `--ds-surface` | `#FFFFFF` | Cards and shells |
| Soft surface | `--ds-surface-soft` | `#F4FAFF` | Page and panel backgrounds |
| Cream surface | `--ds-surface-cream` | `#FBFAF7` | Calm, undecorated page backgrounds |
| Primary text | `--ds-brand-ink` | `#29435D` | Card titles and body text |
| Muted text | `--ds-muted` | `#47658E` | Supporting copy |
| Light muted text | `--ds-muted-light` | `#667A98` | Metadata and low-emphasis copy |
| Success | `--ds-success` | `#14BD8D` | Completed progress |
| Warning | `--ds-warning` | `#F5AD00` | Warnings and age/level accents |
| Danger | `--ds-danger` | `#CE4B56` | Destructive actions and errors |
| Subtle border | `--ds-border-subtle` | `#DCEAFA` | Cards and controls |
| Input border | `--ds-input-border` | `#D8E0E5` | Neutral resting input outline |
| Input focus | `--ds-input-focus` | `#477568` | Single muted-green focus border |
| Input focus halo | `--ds-input-focus-ring` | `0 0 0 3px rgba(71, 117, 104, 0.14)` | Soft focus visibility without a second outline |
| Input placeholder | `--ds-input-placeholder` | `#596879` | Readable hint text on white |
| Checkbox outline | `--ds-input-checkbox-border` | `#71818B` | Visible unchecked checkbox outline |

### Subject accents

| Subject | Token | Hex |
|---|---|---|
| Reading | `--ds-reading-accent` | `#30AA9D` |
| Speaking | `--ds-speaking-accent` | `#C5447E` |
| Mathematics | `--ds-math-accent` | `#2F80ED` |
| Islamic Education | `--ds-islam-accent` | `#18A97B` |
| KSSR Mathematics | `--ds-kssr-accent` | `#7950CE` |
| KSSR Malay | `--ds-malay-accent` | `#8944D8` |
| Robot & Code | `--ds-robot-accent` | `#0EA5E9` |

Do not introduce a new subject accent for every feature. Each subject keeps one accent, a matching soft tint, and white text or navy text only when contrast is sufficient.

## Typography

| Role | Font | Weight | Tracking | Use |
|---|---|---|---|---|
| Display | Baloo 2 | 800 | `-0.045em` | Hero names and playful primary headings |
| Heading | Outfit | 700–800 | `-0.02em` | Section and component headings |
| Body | Fredoka | 500–600 | Normal | Friendly descriptions and feature copy |
| Interface | Inter | 400–700 | Normal | Controls, metadata, forms, and dense UI |
| Arabic/Jawi | Amiri / Noto Naskh Arabic | 400–700 | Normal | Arabic and Jawi script |

## Complete typography scale

The scale in the attached component reference uses fixed, accessible roles rather than arbitrary text sizes:

| Role | Size | Weight | Font | Example use |
|---|---:|---:|---|---|
| Hero | `40px` | 800 | Baloo 2 | `ds-hero`, primary welcome headline |
| Heading 1 | `34px` | 800 | Outfit | `ds-heading-1`, major page title |
| Heading 2 | `24px` | 800 | Outfit | `ds-heading-2`, section title |
| Heading 3 | `20px` | 800 | Outfit | `ds-heading-3`, card/dialog title |
| Highlight | `18px` | 600 | Fredoka | `ds-highlight`, important supporting line |
| Body large | `16px` | 500 | Fredoka | Main content and descriptions |
| Body | `15px` | 500 | Fredoka | Default long-form copy |
| Body small | `14px` | 500 | Fredoka | Compact descriptions |
| Caption | `13px` | 500 | Inter | Help, metadata, timestamps |
| Overline | `12px` | 800 | Outfit | Small uppercase section labels |
| Numeric | `11px` | 700 | Inter/tabular | Progress and compact data |

Use `text-wrap: balance` for display headlines and `text-wrap: pretty` for body copy. Limit primary paragraph copy to approximately 65 characters.

## Complete semantic color palette

| Role | Base | Soft | Text/contrast use |
|---|---|---|---|
| Primary/brand | `--ds-brand-blue-bright` `#0089F9` | `--ds-brand-blue-soft` `#E8F5FF` | White text on the primary fill |
| Deep brand | `--ds-brand-blue` `#0B6EBD` | `--ds-brand-blue-soft` | Active states and links |
| Success | `--ds-success` `#14BD8D` | `--ds-success-soft` `#DCFCE7` | Dark green text or white text only with sufficient contrast |
| Informational | `--ds-info` `#2563EB` | `--ds-info-soft` `#DBEAFE` | Informational banners and links |
| Warning | `--ds-warning` `#F5AD00` | `--ds-warning-soft` `#FEF3C7` | Dark amber text |
| Danger | `--ds-danger` `#CE4B56` | `--ds-danger-soft` `#FEE2E2` | Dark red text or white destructive action text |
| Neutral | `--ds-neutral-700` `#334155` | `--ds-neutral-100` `#F1F5F9` | Text and quiet surfaces |
| Surface | `--ds-surface` `#FFFFFF` | `--ds-surface-soft` `#F4FAFF` | Cards, sheets, and page surfaces |

Neutrals run from `--ds-neutral-50` through `--ds-neutral-900`. Avoid mixing this cool neutral scale with warmer gray values in new components.

## Component catalog

### Buttons

Use the shared `Button` component for actions.

| Variant | Use | Behavior |
|---|---|---|
| Primary | Highest-priority action | Blue fill, 44px minimum, physical lower edge |
| Secondary | Alternative action | White surface, blue text, visible border |
| Success | Confirm or complete | Green fill |
| Danger | Irreversible or destructive action | Red fill |
| Ghost | Low-priority utility action | Transparent, text/neutral emphasis |
| Icon-only | Compact control | 36px–44px square, must have `aria-label` |

All buttons support default, hover, active, focus-visible, disabled, and loading states. Loading controls must remain visible and expose status to assistive technology.

### Badges and chips

Badges are small status labels; chips represent removable filters or selections.

- Neutral: `neutral`
- Success: `success`
- Informational: `info`
- Warning: `warning`
- Danger: `danger`
- Keep badges sentence-cased.
- Keep one status meaning per badge.
- A chip uses `Badge` plus a separate close control; do not make the whole removable chip a dead-end button.
- Use square/compact inner radii inside 999px status containers.

### Cards

Use `ds-card` or `StandardCard`.

| Card | Use |
|---|---|
| Standard card | Content with icon, title, subtitle, optional status, and action |
| Subject card | Distinct subject accent, icon, title, description |
| Age card | Locked/available grade path |
| Content card | Modal, confirmation, dashboard, or report content |
| Single-select card | One choice from several options |
| Multi-select card | One or more choices |
| Coming-soon card | Visible locked/future curriculum item |

Cards use `--ds-radius-md`, `--ds-shadow-card`, and a 1px subtle border only when elevation needs a clear boundary.

### Avatars

| Size | Token | Use |
|---|---|---|
| Small | `--ds-avatar-sm` 32px | Compact navigation and member lists |
| Medium | `--ds-avatar-md` 40px | Default account controls |
| Large | `--ds-avatar-lg` 64px | Profile summaries |

Use a 50% radius and 2px white surface ring. The fallback is initials in `ds-avatar`; meaningful images require alt text.

### Form controls

Use `Input` and `ds-field` composition.

- Label: visible above the control or explicitly associated with the control. Placeholder text is never the only label.
- Placeholder: hint only; never a replacement for a label.
- Help text: neutral, concise, and below the control.
- Error text: red, specific, and linked with `aria-describedby`.
- Invalid state: `aria-invalid="true"` plus red border.
- Focus: use a 1px `--ds-input-focus` border and one soft `--ds-input-focus-ring` halo. Do not combine a thick blue outline with a second wrapper shadow.
- Default: white surface, 1px neutral `--ds-input-border`, 12px radius, 48px minimum height, 16px medium-weight text, and 12–16px horizontal padding.
- Leading/trailing icons: 18–20px, muted at rest, aligned to the text baseline, and separated from text by 8–12px. Icons must not reduce the input's usable text width.
- Placeholder: `--ds-input-placeholder` (`#596879`) on white; keep hint text at 4.5:1 contrast for normal-size text.
- Focused input text remains navy; never brighten the entire field or use a saturated blue double border.
- Password visibility controls and other essential icon-only actions use a 44px minimum hit area.
- Unchecked checkbox outline uses `--ds-input-checkbox-border`; maintain at least 3:1 contrast against the surface.
- Disabled: muted background and 65% opacity.
- Minimum target: 44px.

Supported controls: text, search, number/date, textarea, checkbox, radio, switch, select, and single/multi-select cards.

See the interactive [input field prototype](./prototypes/input-fields.html) for the default, focused, helper, error, and disabled appearances.

For wrapped inputs, apply the focus border and halo to the single field wrapper (`:focus-within`) and remove the browser outline only from that nested input. Standalone inputs use the same surface, border, radius, typography, and focus tokens directly on the input. Suppress the native outline only when the matching visible border and halo replace it; never stack a blue outline on a second colored ring.

### Welcome and sign-in surfaces

- Use the plain white `--ds-surface` page surface; omit cream backgrounds, decorative gradients, background blobs, and floating doodles behind authentication forms.
- Center the welcome heading at every breakpoint. Keep the title-to-tabs gap compact (12px) and the tab-to-fields gap consistent (16px).
- Keep the social divider within 16–20px of the primary sign-in action. Never use `space-between` to separate the credential form from social sign-in; preserve the intended reading flow even when the panel fills the viewport.
- Render social providers in equal-width columns with centered, recognizable brand marks and labels. On screens at or below 380px, use icon-only buttons with accessible provider names.
- Keep the main credential action primary. Continue-as-guest uses a subtle brand-blue-tinted background and blue outline/text, with no success-green fill or raised shadow.
- On mobile, keep the guest prompt and action directly below the social-provider buttons; do not use `margin-top: auto` to separate them from social sign-in.
- Place the legal footer after the guest action and balance its text wrapping to avoid a single-word last line. Link only to published ImanAI policy pages; if a destination is not ready, the placeholder must explain that it is unavailable instead of navigating to an empty page.
- State only integrations that are actually enabled. Do not claim reCAPTCHA or another security service is active unless it is integrated.
- On screens at or below 380px, social providers may become icon-only, but each button remains at least 48px high and retains an accessible provider name.
- Give the password visibility control a 44px hit area.
- Keep the locale label beside its flag (4px gap) and keep the disclosure chevron separate. Use the app's canonical locale values: `bm` for Malay and `eng` for English; `bm` displays the Malaysian flag and `eng` the US English flag.
- Do not repeat the login/signup switch in a footer when the top tabs already provide that navigation.

### Search

- Single search field with leading search icon.
- Clear control appears only when text is present.
- Empty search result uses an intentional empty state.
- Do not reset unrelated filters without confirmation.

### Tabs

Use `ds-tabs` and `ds-tab`.

- One active tab: `aria-selected="true"`.
- Active tab uses a blue 3px bottom border.
- Support keyboard arrow navigation.
- Keep tab labels sentence-cased.

### Progress and steps

- Progress bars use `ds-progress` and a clipped fill.
- Percentages use tabular numerals.
- Step numbers use 28px circles.
- States: upcoming (gray), active (blue), complete (green).
- Do not animate width in reduced-motion mode.

### Feedback

| Pattern | Use |
|---|---|
| Banner | Persistent contextual message inside the page |
| Toast | Temporary result at the viewport edge |
| Inline notification | Validation or local status next to a field |
| Loading | Skeleton or progress status matching the layout |
| Empty state | Helpful next action |
| Error state | Direct explanation and retry action |

Use the classes `ds-banner--info`, `ds-banner--success`, `ds-banner--warning`, and `ds-banner--danger`. Every feedback change that matters should use `role="status"` or `role="alert"` appropriately.

### Navigation

- Desktop: shared collapsible sidebar.
- Mobile: shared bottom navigation with 44px–68px targets.
- Header: compact 44px shell, with title and account actions.
- Back: visible text on spacious layouts, icon-only only where space requires.
- Active item: distinct fill/icon color plus `aria-current="page"`.
- Mobile navigation remains outside the scroll container and reserves safe-area padding.

### Modal, dropdown, and overlay

- Use a modal only for focused, interrupting decisions.
- Use inline expansion or popovers for settings and contextual actions.
- Backdrop: `--ds-z-overlay` and `rgba(15, 23, 42, .42)`.
- Modal: `--ds-z-modal`, max 560px width, 24px radius, 32px shadow.
- Trap focus while open, restore focus after close, and support Escape.
- Dropdown content belongs above page content using `--ds-z-dropdown`.

### Date and calendar

- Use the native date input unless a visual calendar is required.
- Calendar uses 7 equal columns.
- Selected date uses the primary brand blue fill.
- Show clear month navigation and current/selected state.
- Calendar buttons require visible focus and `tabular-nums`.

## Complete sizing scale

| Category | Values |
|---|---|
| Control heights | Small `36px`, medium `44px`, large `52px` |
| Icon sizes | Small `16px`, medium `20px`, large `24px` |
| Avatar sizes | Small `32px`, medium `40px`, large `64px` |
| Radii | 8px, 12px, 18px, 24px, 32px, pill |
| Page widths | Narrow `640px`, default `1040px`, wide `1400px` |
| Z-index | Dropdown `100`, sticky `200`, overlay `800`, modal `900`, toast `1000` |
| Duration | Fast `120ms`, normal `180ms`, slow `280ms` |

### Text roles

| Role | Token/size | Line height |
|---|---|---|
| Display XL | `--ds-display-xl` | `--ds-leading-tight` |
| Display/hero LG | `--ds-display-lg` | `--ds-leading-tight` |
| Section heading | `--ds-heading-md` | `--ds-leading-heading` |
| Large body | `--ds-body-lg` | `--ds-leading-body` |
| Standard body | `--ds-body-md` | `--ds-leading-body` |
| Small body | `--ds-body-sm` | `--ds-leading-body` |
| Label | `--ds-label-md` | `--ds-leading-heading` |

Use sentence case for UI copy. Keep labels short and names realistic. Use `font-variant-numeric: tabular-nums` for scores, streaks, XP, coins, and progress.

## Spacing and shape

- Spacing scale: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`
- Use the scale as a rhythm, not as interchangeable decoration: 8–12px within a control, 12–16px between related controls, and 20–32px between page sections.
- Start page gutters at 16px on phones, increase to 24px on tablets, and use up to 32px on wide layouts.
- Start cards at 16–20px internal padding on phones; increase to 24–32px only when the viewport has room.
- Small component radius: `12px`
- Card radius: `18px`
- Large surfaces: `24px`
- Pills: `999px`
- Keep outer page spacing looser than card internals.
- Avoid uniform 20px spacing everywhere; use the spacing scale and visual alignment.

## Mobile-first responsive layout (required)

Responsive page CSS must describe the narrow phone layout first. Add enhancements with `min-width` media queries for tablet, laptop, and desktop; do not make a desktop composition the base and then try to shrink it with a long list of `max-width` overrides.

1. Establish the phone layout first: one content column, 16px page gutters, readable type, and touch targets at least 44px high.
2. Set the phone content order and decide which supporting visuals are genuinely useful there. Hide decorative or secondary hero art on small screens when it competes with the task; never hide required content or actions.
3. Use the spacing scale to define a consistent vertical rhythm. Keep related fields/actions close, group sections distinctly, and avoid compressing controls just to fit a fixed viewport height.
4. Let short screens scroll vertically. Prevent horizontal overflow, but do not clip forms, legal copy, or primary actions to force a no-scroll layout.
5. Add tablet changes at the project's established breakpoint (typically `600px` or `768px`), then introduce side-by-side content and wider max-width containers at laptop/desktop widths (typically `1024px` and above).
6. Only add height/orientation media queries when a real measured collision remains; preserve access to every control and keyboard focus target.
7. Verify at narrow phones, standard phones, tablet portrait/landscape, laptop, and wide desktop. Check both the default and expanded/alternate states (longer copy, validation, open dialogs, and mode switches).

Prefer a small set of progressive breakpoints and a fluid container over per-device pixel tuning. Use `min-height: 100dvh` for viewport-sized shells, safe-area insets where needed, and the page's own scroll container for overflow.

### Vertical fill and section alignment

Spacing tokens set the gaps between elements; they do not make a section fill its parent. For a viewport-height screen with a header and one primary panel:

- Make the outer shell a column flex layout with a viewport-aware minimum height. Keep the header at its content height and let the main region grow into the remaining space.
- Let the main region's grid/flex alignment stretch its single panel row. Do not use `align-content: start` when the panel is expected to fill the available viewport space.
- Use a column layout inside a full-height panel to distribute its named sections. Keep the normal spacing scale as the minimum gap; do not rely on empty margins or absolute positioning to place the last action.
- Center a short panel heading when the design calls for a centered form; align longer informational copy to the reading edge.
- On short screens, allow the panel and page to grow and scroll naturally. A `height: 100%` rule must never clip or compress the panel's minimum content.
- When a wider breakpoint changes the panel back to content height, explicitly restore `height: auto` and the intended alignment so mobile fill rules do not leak into desktop.

## Elevation

Use tinted, low-contrast shadows rather than pure black:

- Card: `--ds-shadow-card`
- Card hover: `--ds-shadow-card-hover`
- Focus: `--ds-shadow-focus`
- Primary shadowed buttons may use a 3–4px physical lower edge.

Do not add a border and a heavy shadow together unless elevation is required.

## Interaction states

- **Default:** Clear contrast and a stable 44px minimum touch target.
- **Hover:** Raise interactive cards 1–2px or brighten the surface.
- **Active:** Scale to `0.98` or translate 1px down.
- **Focus:** Keep a visible focus treatment. Buttons and cards use `--ds-shadow-focus`; form fields use the single muted `--ds-input-focus-ring` treatment.
- **Disabled:** Use opacity plus muted text and `cursor: not-allowed`; do not remove the lock/access explanation.
- **Motion:** 150–180ms for utility interactions and 200–300ms for state transitions.
- **Reduced motion:** Disable transforms and transitions under `prefers-reduced-motion`.

## Homepage component rules

### Header
- Desktop: compact 44px header aligned with the content width.
- Mobile: logo/actions remain in one row with no horizontal overflow.
- Account and points controls use navy text, white/soft surfaces, and 36–44px targets.

### Hero
- Keep the welcoming, left-aligned copy and the right-side mascot.
- Base hero surface: green-blue radial/linear blend:
  `--ds-hero-start`, `--ds-hero-middle`, `--ds-hero-end`.
- Hero heading uses Baloo 2; supporting copy uses Fredoka.
- Mascot is decorative (`aria-hidden="true"`).

### Subject cards
- Use one horizontal or compact card design across breakpoints.
- Desktop: 3 equal columns.
- Tablet: 2 columns.
- Narrow mobile: 1 column.
- The subject icon is the visual anchor; title and description remain text-first.
- Locked subjects retain their card, muted icon/title, lock badge, and access explanation.

### Age cards
- Keep all cards in the same age section.
- Locked age paths remain visible with disabled styling and Premium guidance.
- Use distinct age accents but do not mix in unrelated brand colours.

## Dark mode

Dark mode uses `#0F172A` to `#1A2942` surfaces, not pure black. Headings use `#F4F7FB`; supporting text uses `#B7C4D8`. Subject tints should be blended with navy surfaces and retain accessible contrast.

## Implementation status

| Priority | Status | Implementation |
|---|---|---|
| Design tokens | Complete | Canonical `--ds-*` tokens in `src/index.css` |
| Typography and spacing | Complete | Display, heading, body, UI, and Arabic font roles |
| Buttons, cards, badges, inputs | Complete | Shared primitives in `src/components/_shared/` |
| Navigation and layouts | Complete for shared menus | `SubjectMenuLayout`, `PageHeader`, `PageContainer`, desktop and mobile navigation |
| Shared learning components | Complete for shared shells | Hero, card, header, streak, stats, and button/input primitives |
| Responsive rules | Complete | Page grid, mobile overrides, `100dvh`, container queries, and viewport-safe padding |
| Interaction states | Complete for shared primitives | Hover, active, focus, disabled, and reduced-motion rules |
| Accessibility baseline | Complete | Skip link, visible focus, semantic labels, live regions, reduced motion |
| Documentation | Complete | This document and component rules |
| Testing and governance | In place | Browser suites, build/lint scripts, and design-system structure check |

## Shared component APIs

- `Button` — primary, secondary, success, danger, and ghost variants.
- `Badge` — neutral, success, info, warning, and danger tones.
- `Input` — accessible form input with disabled and `aria-invalid` states.
- `StandardCard` — icon-led menu card for subject and topic selection.
- `StandardHeroBanner` — shared welcome/subject hero.
- `SubjectMenuLayout` — shared page shell for subject menus and hubs.
- `PageHeader` — shared back/title/account navigation.
- `PageContainer.css` / `DesignSystem.css` — shared page width and primitive styles.

## New-page implementation blueprint

Read this document before creating or redesigning a page. Follow this order:

1. Identify the page type: dashboard, subject menu, lesson, quiz, form, report, or game shell.
2. Reuse `SubjectMenuLayout` or `PageLayout` instead of creating a new root shell.
3. Reuse `PageHeader` for subject pages and `StandardHeroBanner` for dashboard-style hero sections.
4. Build action controls with `Button`, status labels with `Badge`, and editable values with `Input`.
5. Reuse `StandardCard` for selection cards and subject/topic menus.
6. Apply `--ds-*` tokens for every visual choice. Do not hardcode another font family, brand color, radius, or shadow unless the page belongs to a documented subject-specific theme.
7. Implement the mobile layout first, then add tablet and desktop enhancements with progressive `min-width` breakpoints. Keep short viewports scrollable instead of squeezing or clipping content.
8. Preserve the shared sidebar/bottom-navigation clearance and `.view-container` scroll behavior.
9. Add `aria-label`, `aria-live`, semantic landmarks, and `:focus-visible` behavior.
10. Add the page root class to the full-bleed exception list when it manages its own internal max-width.

### Minimum page structure

```jsx
<main className="page-layout-root iman-layout" aria-label="Page title">
  <PageHeader title="Page title" onBack={onBack} language={language} />
  <section className="ds-page-shell" aria-labelledby="page-heading">
    <h1 id="page-heading">Page title</h1>
    {/* Page content */}
  </section>
</main>
```

Use `StandardHeroBanner` or `SubjectMenuLayout` instead of the skeleton when the page is a subject menu or dashboard.

### New-page decision checklist

- Does the page use a shared shell before custom layout CSS?
- Does it use the canonical fonts and text roles?
- Does it use existing subject colors rather than introducing a random accent?
- Are text colors and controls accessible in light and dark mode?
- Do all buttons have a 44px minimum target and visible focus?
- Does the page preserve back navigation and browser history?
- Does mobile content avoid bottom-navigation overlap?
- Are loading, empty, error, disabled, locked, and success states designed?
- Were 320px, 390px, tablet, laptop, and desktop layouts verified?

## Accessibility baseline

- Every icon-only control requires `aria-label` or linked visible text.
- Decorative icons and mascots use `aria-hidden="true"`.
- Page navigation uses semantic `<nav>`, `<main>`, `<section>`, and `<aside>` elements.
- Every actionable control has `:focus-visible` feedback.
- Status and feedback changes use `role="status"` and `aria-live="polite"` where appropriate.
- Locked controls remain discoverable and include an access explanation.
- Scores and progress use `aria-live` only for meaningful updates.

## Contribution governance

1. Add or change a reusable token before adding a hardcoded color or font.
2. Reuse `Button`, `Badge`, `Input`, `StandardCard`, and shared layouts where applicable.
3. Do not introduce an isolated component-specific palette; map subject colors to existing subject accents.
4. Preserve mobile bottom-navigation clearance and desktop sidebar behavior.
5. Run targeted browser suites and the production build for visual or shared-component changes.
6. Update this document when a token or component API changes.

## Regression checks

- `npm run design-system:check`
- `npm run build`
- `npm run lint`
- `node scripts/test-homepage.mjs <playwright-directory> --layout-only`
- `node scripts/test-desktop-sidebar.mjs <playwright-directory> --layout-only`
- `node scripts/test-subject-menus.mjs <playwright-directory>`

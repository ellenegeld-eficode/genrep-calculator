# Styling Instructions - Calculator App (Black and Yellow Theme)

Use this guide for all visual updates in this app.

## 1) Theme Direction
- Primary look: high-contrast black and yellow.
- Visual mood: clean, bold, and readable.
- Keep surfaces dark and accents yellow.

## 2) Color System
Use CSS variables and do not hardcode colors in components.

```css
:root {
  --bg-main: #0b0b0b;
  --bg-surface: #151515;
  --bg-elevated: #1f1f1f;
  --text-primary: #f5f5f5;
  --text-muted: #bdbdbd;
  --accent: #ffd400;
  --accent-strong: #ffbf00;
  --border: #2f2f2f;
  --danger: #ff5c5c;
  --focus-ring: #ffe566;
}
```

## 3) Typography
- Prefer a strong geometric sans-serif style.
- Base text size: 16px.
- Display (calculator output): 28px to 36px, weight 600 to 700.
- Use high contrast between text and background.

Recommended font stack:

```css
font-family: "Segoe UI", "Montserrat", "Trebuchet MS", sans-serif;
```

## 4) Layout and Spacing
- Keep calculator centered on page.
- Use a consistent spacing scale: 4, 8, 12, 16, 24.
- Calculator corner radius: 12px.
- Button corner radius: 8px.
- Use subtle elevation only on container, not every element.

## 5) Component Rules
### Page Background
- Use near-black background with subtle gradient.
- Avoid plain pure black with no visual depth.

### Calculator Container
- Background: --bg-surface.
- Border: 1px solid --border.
- Shadow: soft and subtle.

### Display
- Background: --bg-elevated.
- Text color: --accent for numeric value.
- Right align text.
- Thick enough padding for readability.

### Number Buttons
- Background: #242424.
- Text: --text-primary.
- Hover: slightly lighter background.

### Operator Buttons (+, -, *, /)
- Background: --accent.
- Text: #111111.
- Hover: --accent-strong.

### Equals Button
- Must stand out most.
- Use accent color with stronger shadow or slight scale effect on hover.

### Clear Button (C)
- Use danger color for fast recognition.
- Keep text high-contrast.

## 6) Interaction States
- Every clickable element must have hover, active, and focus-visible states.
- Use visible keyboard focus ring:

```css
outline: 2px solid var(--focus-ring);
outline-offset: 2px;
```

- Keep transitions quick and subtle (120ms to 180ms).

## 7) Accessibility Rules
- Maintain WCAG-friendly contrast.
- Do not use yellow text on white backgrounds.
- Keep tap targets at least 40px high.
- Ensure disabled states are visually distinct.

## 8) Responsive Behavior
- On small screens, reduce paddings first before reducing text too much.
- Keep button grid 4 columns.
- Ensure no horizontal scroll at mobile widths.

## 9) Code Style Rules for CSS
- Use CSS variables for all theme colors.
- Group styles by section: layout, container, display, buttons, states, responsive.
- Keep selectors simple and avoid deep nesting.

## 10) Quick Do and Dont
Do:
- Use black surfaces + yellow accents consistently.
- Keep the display and equals button visually prominent.
- Preserve clear hierarchy and spacing.

Dont:
- Mix extra accent colors unless needed for semantic states.
- Use low-contrast gray-on-black text.
- Add heavy animation or glowing effects everywhere.

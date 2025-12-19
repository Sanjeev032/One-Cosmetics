# One — Implementation Guide

## Getting Started

### Step 1: Include Fonts

Add Inter font to your HTML `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
```

### Step 2: Link Design System CSS

```html
<link rel="stylesheet" href="design-system.css">
```

Or if using a build system:

```css
@import './design-system.css';
```

### Step 3: Use SCSS (Optional)

If you prefer SCSS, import the SCSS file and compile:

```scss
@import './design-system.scss';
```

## File Structure

```
One/
├── design-system.css          # Main CSS file (use this)
├── design-system.scss         # SCSS version (optional)
├── design-tokens.json         # Design tokens for tools
├── BRAND_IDENTITY.md          # Complete brand documentation
├── STYLE_GUIDE.md             # Detailed style guide
├── QUICK_REFERENCE.md         # Quick reference
├── README.md                  # Overview and documentation
├── IMPLEMENTATION_GUIDE.md     # This file
├── examples/                  # HTML examples
│   ├── hero-section.html
│   ├── product-grid.html
│   ├── navigation.html
│   └── forms.html
└── components/                # React components
    ├── Button.jsx
    └── ProductCard.jsx
```

## Implementation Examples

### Basic HTML Page

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>One</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="design-system.css">
</head>
<body>
  <div class="container">
    <h1 class="h1">Welcome to One</h1>
    <p class="body">Minimal beauty. Maximum impact.</p>
    <button class="btn btn-primary">Shop Now</button>
  </div>
</body>
</html>
```

### React Component

```jsx
import React from 'react';
import './design-system.css';

function App() {
  return (
    <div className="container">
      <h1 className="h1">Welcome to One</h1>
      <p className="body">Minimal beauty. Maximum impact.</p>
      <button className="btn btn-primary">Shop Now</button>
    </div>
  );
}

export default App;
```

### Next.js Implementation

1. Create `styles/design-system.css` and copy the CSS file
2. Import in `_app.js`:

```jsx
import '../styles/design-system.css';
```

3. Use components and classes throughout your app

### Vue.js Implementation

1. Place `design-system.css` in `assets/`
2. Import in `main.js`:

```js
import './assets/design-system.css';
```

3. Use classes in templates:

```vue
<template>
  <div class="container">
    <h1 class="h1">Welcome to One</h1>
    <button class="btn btn-primary">Shop Now</button>
  </div>
</template>
```

## Customization

### Overriding Variables

You can override CSS variables:

```css
:root {
  --color-accent: #D4B5A4; /* Custom accent color */
  --space-lg: 28px; /* Custom spacing */
}
```

### Extending Components

Create your own components that extend the base styles:

```css
.custom-button {
  /* Extend base button */
  composes: btn btn-primary;
  /* Add custom styles */
  padding: 20px 40px;
}
```

## Integration with Design Tools

### Figma

1. Import `design-tokens.json` using a plugin like "Figma Tokens"
2. Map tokens to Figma styles and components
3. Use the color palette and typography styles

### Storybook

Create stories for components:

```jsx
import Button from './Button';

export default {
  title: 'One/Button',
  component: Button,
};

export const Primary = () => <Button variant="primary">Shop Now</Button>;
export const Secondary = () => <Button variant="secondary">Learn More</Button>;
export const Accent = () => <Button variant="accent">Add to Cart</Button>;
```

## Best Practices

### 1. Use Semantic HTML

```html
<!-- Good -->
<header>
  <nav>
    <a href="#">Shop</a>
  </nav>
</header>

<!-- Avoid -->
<div class="header">
  <div class="nav">
    <div class="link">Shop</div>
  </div>
</div>
```

### 2. Follow Spacing System

```html
<!-- Good: Use spacing utilities -->
<div class="mb-lg">
  <h2 class="h2">Title</h2>
</div>

<!-- Avoid: Custom margins -->
<div style="margin-bottom: 25px;">
  <h2 class="h2">Title</h2>
</div>
```

### 3. Maintain Typography Hierarchy

```html
<!-- Good -->
<h1 class="h1">Main Title</h1>
<h2 class="h2">Section Title</h2>
<h3 class="h3">Subsection</h3>

<!-- Avoid: Using wrong heading levels -->
<h3 class="h1">Main Title</h3>
```

### 4. Use CSS Variables

```css
/* Good */
.custom-element {
  color: var(--color-primary-black);
  padding: var(--space-lg);
}

/* Avoid: Hardcoded values */
.custom-element {
  color: #0A0A0A;
  padding: 24px;
}
```

### 5. Mobile-First Approach

```css
/* Good: Mobile-first */
.element {
  padding: var(--space-md);
}

@media (min-width: 1024px) {
  .element {
    padding: var(--space-lg);
  }
}

/* Avoid: Desktop-first */
.element {
  padding: var(--space-lg);
}

@media (max-width: 1023px) {
  .element {
    padding: var(--space-md);
  }
}
```

## Common Patterns

### Hero Section

See `examples/hero-section.html` for complete implementation.

### Product Grid

See `examples/product-grid.html` for complete implementation.

### Navigation

See `examples/navigation.html` for complete implementation.

### Forms

See `examples/forms.html` for complete implementation.

## Troubleshooting

### Fonts Not Loading

- Ensure Google Fonts link is in `<head>`
- Check network tab for font requests
- Verify font weights match (300, 400, 600, 700)

### Colors Not Applying

- Check CSS variable names match exactly
- Ensure `:root` variables are defined
- Verify no conflicting styles override variables

### Spacing Issues

- Use spacing utilities (`mb-lg`, `mt-xl`, etc.)
- Check container padding
- Verify section spacing classes

### Responsive Issues

- Ensure viewport meta tag: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
- Test at breakpoints: 768px, 1024px, 1440px
- Use mobile-first media queries

## Performance

### Optimize Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
```

### Minimize CSS

- Use only the CSS file you need
- Remove unused styles if customizing
- Consider CSS purging in production

### Image Optimization

- Use WebP format
- Provide fallbacks for older browsers
- Lazy load product images
- Use appropriate aspect ratios (3:4 for products)

## Support

For questions or issues:
1. Check `STYLE_GUIDE.md` for detailed specifications
2. Review `QUICK_REFERENCE.md` for common patterns
3. See `examples/` directory for implementation examples
4. Refer to `BRAND_IDENTITY.md` for brand guidelines

## Version

Design System Version: 1.0.0
Last Updated: 2024


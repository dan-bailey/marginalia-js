# marginalia-js

A lightweight, client-side library for displaying footnotes with smart positioning and smooth animations. No backend required—everything runs in the browser.

## Features

- 🎯 **Smart Positioning** - Uses Floating UI for intelligent popup placement
- ✨ **Smooth Animations** - CSS transitions for elegant fade-in/slide effects
- 🪶 **Lightweight** - No heavy dependencies, minimal footprint
- 📦 **Easy Integration** - Drop-in library for any website
- ♿ **Accessible** - Keyboard navigation and ARIA support
- 🎨 **Customizable** - CSS variables for styling and animation control

## Installation

### NPM
```bash
npm install marginalia-js
```

### CDN (coming soon)
```html
<script src="https://cdn.jsdelivr.net/npm/marginalia-js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/marginalia-js/dist/marginalia.css">
```

## Quick Start

### HTML Structure

```html
<script src="marginalia.umd.js"></script>
<link rel="stylesheet" href="marginalia.css">

<p>
  This is a sentence with a footnote.
  <span class="marginalia-anchor">
    <button class="marginalia-button" aria-label="Show footnote">
      <i class="fa-solid fa-ellipsis-vertical"></i>
    </button>
    <div class="marginalia-popup">
      <p>This is the footnote content. It can contain any HTML you want.</p>
    </div>
  </span>
</p>
```

### JavaScript

```javascript
// The library auto-initializes all marginalia anchors
Marginalia.init();

// Or manually initialize specific elements
Marginalia.init(document.querySelector('.marginalia-anchor'));
```

## Configuration

Customize animations and styling via CSS variables:

```css
:root {
  --marginalia-animation-duration: 200ms;
  --marginalia-animation-timing: ease-in-out;
  --marginalia-bg-color: white;
  --marginalia-border-color: #ccc;
  --marginalia-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
```

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check
```

## Browser Support

Works in all modern browsers that support ES2020 and CSS variables.

## License

MIT

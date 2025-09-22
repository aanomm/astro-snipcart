# Changelog

All notable changes to the Spodooki ecommerce site will be documented in this file.

## [1.0.0] - 2025-09-16

### Added
- **Spodooki Product Catalog**: Created 4 new Spodooki products with custom descriptions
  - Spodooki Swap Card Album ($9.95)
  - Mint Series Spodooki Swap Cards ($3.95)
  - Pink Series Spodooki Swap Cards ($3.95) 
  - Sapphire Series Spodooki Swap Cards ($3.95)

- **Custom Branding Components**:
  - `SpodookiBanner.astro` - Custom banner component with configurable colors
  - `SpodookiHero.astro` - Single-column hero section with full-width image
  - `SpodookiProductPage.astro` - Custom product page with colored buy buttons

- **Dynamic Color System**: 
  - Product-specific banner colors defined in frontmatter
  - Matching buy button colors for each product series
  - Default pink theme (#E7A6CE) for homepage and fallbacks

### Changed
- **Homepage Layout**: Replaced two-column hero with single-column centered design
- **Product Naming Convention**: Updated to "Series Name + Spodooki Swap Cards" format
- **Store Branding**: Changed from "Astro Snipcart Integration" to "Spodooki Swap Cards"
- **Currency**: Updated products to use USD pricing
- **Default Colors**: Changed from green (#649300) to pink (#E7A6CE) as primary brand color

### Technical Improvements
- **Framework Compliance**: Replaced CSS hacks with proper component-based customization
- **Tailwind Configuration**: Added custom Spodooki brand colors to theme
- **Component Architecture**: Built reusable components following design system patterns
- **Type Safety**: Added proper TypeScript interfaces for custom components

### Color Palette
- **Default/Pink**: #E7A6CE (homepage, fallback)
- **Mint Green**: #6DD310 (Mint Series)
- **Sapphire Blue**: #3976E0 (Sapphire Series) 
- **Album Green**: #649300 (Album product)

### Infrastructure
- **Package Management**: Converted from monorepo workspace to standalone project
- **Dependencies**: Updated to use published npm packages instead of workspace references
- **Environment**: Added Snipcart API key configuration
- **Assets**: Prepared for `cards-hero.png` hero image

### Removed
- Original demo products (t-shirts, socks)
- Two-column hero layout
- Default indigo color scheme
- Hardcoded CSS overrides

---

## Project Setup
This project was created from the astro-snipcart playground template and customized for Spodooki Swap Cards ecommerce store.
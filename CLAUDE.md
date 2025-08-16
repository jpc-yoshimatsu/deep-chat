# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Core Commands
- `npm run dev` - Start development server
- `npm run dev2` - Start development server with external access (--host)
- `npm run build` - Build for production (includes ImageKit optimization)
- `npm run generate` - Generate static site (includes ImageKit optimization)
- `npm run preview` - Preview production build

### ImageKit Integration
- ImageKit runs automatically during build/generate commands
- `imagekit --watch` runs during development for live optimization
- Configuration stored in `imagekit-result.json`

## Project Architecture

### Tech Stack
- **Nuxt 3** with SSR/SSG support
- **Vue 3** with Composition API
- **TypeScript** in strict mode
- **Vuetify 3** for UI components
- **Tailwind CSS** (limited plugins for complementary styling)
- **Pinia** for state management
- **Day.js** for date handling

### Directory Structure (Atomic Design)
```
src/
├── components/
│   ├── atoms/          # Basic UI components
│   └── organisms/      # Complex layouts (header, footer)
├── pages/              # File-based routing
├── layouts/            # Layout definitions
├── composables/        # Reusable logic
│   ├── mixins/         # Common functions (meta, validation)
│   └── store/          # Pinia stores
├── plugins/            # Nuxt plugins
├── assets/style/       # SCSS (Vuetify customization)
└── utils/              # Utilities
```

### Styling Strategy
- **Vuetify 3** is the primary UI framework
- **Tailwind CSS** is used selectively with limited core plugins enabled (width, cursor only)
- Core plugins are restricted in `tailwind.config.ts` to avoid conflicts with Vuetify
- SCSS is used for Vuetify theme customization

### Key Configuration Files
- `nuxt.config.ts` - Main Nuxt configuration with environment variables
- `tailwind.config.ts` - Tailwind with limited plugins and Vuetify-aligned breakpoints
- `src/plugins/vuetify.ts` - Vuetify theme and component configuration
- `src/composables/store/index.ts` - Main Pinia store definition

### Environment Variables
- Set up `.env` from `example.env`
- Key variables: `NUXT_PUBLIC_TITLE`, `NUXT_PUBLIC_URL`, `NUXT_PUBLIC_ADOBE_FONTS_ID`
- Adobe Fonts integration is optional (requires paid account)

### Private Package Dependencies
- Uses `@strategics-management/*` packages configured via `.npmrc`
- Packages are automatically available to team members with proper authentication

### Node.js Version
- Fixed to Node.js 20.19.0 via Volta configuration in `package.json`
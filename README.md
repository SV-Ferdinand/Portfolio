# Portfolio (modular)

Static site, no build step. ES modules need a server: `python3 -m http.server`, then open http://localhost:8000 (double-clicking index.html will not work).

Add your photo as `assets/profile.jpg`.

## Layout
- index.html: markup, SEO/JSON-LD, Tailwind config
- css/: base, layout, sections, components, responsive (link order matters)
- js/app.js: entry point and init order
- js/config, js/core: constants, shared state, router, utilities
- js/data/content.js: site content, projects and Orbit data
- js/components: command palette, terminal, event binding
- js/features: profile, projects, project detail, playground, orbit, orbit inspector
- js/effects: intro, neural background, typewriter

## Module dependencies
- `config/constants` → (none)
- `data/content` → (none)
- `core/state` → (none)
- `core/utils` → config/constants
- `core/router` → data/content, core/state, features/projects, features/project-detail, core/utils, features/orbit
- `features/profile` → config/constants, core/utils
- `features/projects` → data/content, core/state, core/utils
- `features/playground` → data/content, core/state, core/utils
- `features/project-detail` → data/content, core/state, config/constants, core/utils, effects/typewriter, features/playground
- `effects/typewriter` → config/constants, core/utils
- `features/orbit` → data/content, core/state, config/constants
- `features/orbit-inspector` → data/content, core/state, core/utils, features/orbit
- `effects/neural-background` → config/constants, core/state
- `components/terminal` → core/utils
- `components/command-palette` → data/content, core/state, core/utils, core/router
- `components/events` → data/content, core/state, config/constants, core/utils, features/projects, features/playground, features/project-detail, core/router, features/orbit, features/orbit-inspector, effects/neural-background, components/terminal, components/command-palette
- `effects/intro` → config/constants, core/state, features/orbit, effects/neural-background
- `app` → data/content, features/profile, effects/typewriter, features/projects, core/utils, core/router, core/state, features/orbit, features/orbit-inspector, effects/neural-background, components/terminal, components/events, effects/intro

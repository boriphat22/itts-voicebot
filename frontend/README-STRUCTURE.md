# ITTS × น้องไอติม — Frontend Structure

## Public website

~~~text
frontend/
├─ app/
│  ├─ page.jsx                         # route composition + auth actions only
│  ├─ features/page.jsx                # route chooses its widgets
│  ├─ about/page.jsx                   # route chooses its widgets
│  ├─ partner/page.jsx                 # route chooses its widgets
│  └─ integration/page.jsx             # current redirect route
├─ components/
│  └─ marketing/
│     ├─ SiteNav.jsx                   # navbar
│     ├─ HeroSection.jsx               # homepage hero
│     ├─ Hero.module.css               # hero-only styling
│     ├─ LiveDemoSection.jsx           # interactive call scenario demo
│     ├─ LiveDemoSection.module.css    # demo-only styling
│     ├─ FeatureSection.jsx             # features route
│     ├─ IttsOverviewSection.jsx        # about route
│     ├─ IttsOverviewSection.module.css # about-only styling
│     ├─ PartnerSection.jsx             # partner route
│     ├─ PricingSection.jsx             # partner route
│     ├─ ContactBand.jsx                # homepage contact block
│     ├─ SiteFooter.jsx                 # shared footer
│     ├─ HowItWorksSection.jsx          # reusable integration widget
│     ├─ DecorativeDivider.jsx          # reusable visual divider
│     └─ data.js                        # content/data only
├─ styles/
│  ├─ marketing.css                     # legacy shared marketing styles
│  └─ marketing-home-extracted.css      # extracted legacy styles
└─ README-STRUCTURE.md
~~~

## Route composition

| Route | Components rendered |
|---|---|
| / | SiteNav → Hero → Live Demo → ContactBand → Footer |
| /features | SiteNav → FeatureSection → Footer |
| /about | SiteNav → IttsOverviewSection → Footer |
| /partner | SiteNav → PartnerSection → PricingSection → Footer |
| /integration | Redirects to / (existing behavior) |

## Component rules

1. app/page.jsx owns route selection, authentication state and page composition. It must not contain section markup or section styling.
2. Each public section has its own JSX component. Stateful interactions stay inside the component that owns them (for example, Live Demo scenario selection).
3. Component-specific styling belongs in a matching *.module.css file. Do not add another page-wide override to fix a component.
4. components/marketing/data.js owns content arrays. Keep data out of layout components unless it is truly local to that component.
5. Shared navigation and footer are reusable components; route pages choose which content components to render directly.
6. Do not hide whole sections to simulate separate pages. Render only the components that belong to the route.
7. Do not use display:none or visibility:hidden as a layout correction. Fix the component's structure, spacing, sizing or responsive rules.
8. Preserve authentication, database and business logic while changing presentation.

## CSS migration

The Hero, Live Demo, and ITTS About section now have isolated CSS Modules. Feature and Partner sections still depend on legacy shared marketing styles. Migrate one section at a time into its own CSS Module, verify desktop/mobile, then remove only the legacy selectors that no longer have consumers. Do not mass-delete the legacy stylesheet before that check.

## Verification

- npm run build
- git diff --check
- Verify /, /features, /about, and /partner independently.
- Check desktop and mobile layouts after each component-level style migration.

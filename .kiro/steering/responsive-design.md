# Responsive Design Strategy

## Current State
App is mobile-first, optimized for 63yo user on phone.

## Mobile Design (< 768px)
- Bottom navigation bar
- Full-width action buttons
- Collapsible sections
- Large tap targets (48px+)
- Simplified layouts

## Desktop Design (≥ 768px) - TODO
Current issues:
- Bottom nav doesn't make sense on desktop
- Full-width buttons look stretched
- Mobile patterns feel awkward on large screens

Future improvements:
- Top horizontal nav (already exists, keep it)
- Sidebar for navigation on very large screens?
- Multi-column layouts where appropriate
- Constrained max-widths for forms/buttons
- More information density
- Hover states more prominent
- Keyboard shortcuts

## Implementation Notes
- Use Tailwind responsive prefixes (md:, lg:)
- Test both mobile and desktop regularly
- Don't make desktop feel like "blown up mobile"
- Keep mobile-first approach but enhance for desktop

## Priority
Focus on mobile functionality first. Polish desktop experience in later phase.

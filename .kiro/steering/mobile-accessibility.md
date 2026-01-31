# Mobile Accessibility for Older Users

## Rule
Design for a 63-year-old primary user. All interactive elements must be large, clear, and easy to tap.

## Touch Targets
- Minimum 44px × 44px (Apple HIG standard)
- Prefer 48px × 48px or larger
- Add padding around small icons to increase tap area
- Space buttons apart to prevent mis-taps

## Visual Clarity
- Large, readable text (minimum 16px, prefer 18px+)
- High contrast (white on dark, not gray on gray)
- Clear labels over icons when possible
- Icons should be 24px+ with descriptive text

## Interaction Patterns
- Confirm destructive actions (delete, remove)
- Show clear feedback on tap (color change, animation)
- Avoid tiny checkboxes - use large toggle buttons
- Use full-width buttons when possible

## Examples
- ❌ Small icon-only buttons (20px icon, no padding)
- ✅ Large buttons with icon + text (48px height minimum)
- ❌ Tiny color dots for categories
- ✅ Large color circles (24px+) with clear labels
- ❌ Cramped list items
- ✅ Spacious cards with breathing room

## Testing
Always test on actual mobile device, not just browser resize.

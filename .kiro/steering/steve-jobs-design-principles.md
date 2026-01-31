# Steve Jobs Design Principles

## Core Philosophy
"Design is not just what it looks like and feels like. Design is how it works." - Steve Jobs

## Key Principles to Apply

### 1. Three-Click Rule
**iPod Principle:** Any song should be reachable within 3 clicks.

**Applied to Bellbooks:**
- Any feature should be accessible within 3 taps
- Current state:
  - Overview → 1 tap (bottom nav)
  - Add expense → 2 taps (Expenses tab → + Add Expense)
  - View category → 2 taps (Categories tab → tap category)
  - Set budget → 2 taps (Budget tab → + Set Budget)
  - ✅ All core actions within 3 taps

### 2. Simplicity
"Simple can be harder than complex... But it's worth it in the end because once you get there, you can move mountains."

**Applied:**
- Remove unnecessary features
- Hide complexity until needed (collapsible subcategories, optional description field)
- One primary action per screen (+ Add button)

### 3. Focus
"People think focus means saying yes to the thing you've got to focus on. But that's not what it means at all. It means saying no to the hundred other good ideas."

**Applied:**
- Budget tracking is the core - everything else supports it
- No feature creep - stick to essential budget management
- Removed: complex reports, multiple views, unnecessary settings

### 4. Intuitive Interface
"It just works."

**Applied:**
- No instruction manual needed
- Visual feedback (color changes, progress bars)
- Familiar patterns (bottom nav like iOS apps)
- Large tap targets for 63yo user

### 5. Consistency
Same actions should work the same way everywhere.

**Applied:**
- All "add" buttons work the same (full-width, toggle to Done/Cancel)
- All lists have same structure
- Color coding consistent throughout

### 6. Delight in Details
Small touches that make the experience better.

**TODO:**
- Smooth animations on transitions
- Haptic feedback on button taps (mobile)
- Subtle micro-interactions
- Loading states that feel fast

## Implementation Checklist

- [x] 3-click rule for all features
- [x] Single primary action per screen
- [x] Hide complexity (collapsible sections)
- [x] Large, finger-friendly buttons
- [ ] Smooth transitions/animations
- [ ] Haptic feedback
- [ ] Micro-interactions
- [ ] Fast perceived performance

## Future Improvements

1. **Reduce friction further**
   - Quick add expense from overview (floating button?)
   - Swipe gestures for common actions
   - Smart defaults based on history

2. **Polish interactions**
   - Smooth page transitions
   - Button press animations
   - Pull to refresh

3. **Performance feel**
   - Optimistic UI updates
   - Skeleton screens instead of spinners
   - Instant feedback on all actions

## Remember
"You've got to start with the customer experience and work back toward the technology – not the other way around."

The app is for a 63yo mom who wants to track her budget. Every design decision should make that easier.

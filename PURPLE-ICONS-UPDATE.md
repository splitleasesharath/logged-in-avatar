# Purple Icons Update - November 19, 2025

## Summary

Created custom purple-bordered icons with "SL" Split Lease logo for "My Proposals" and "My Leases" menu items.

## Problem

The original "Leases white.svg" had white borders, but the design requires:
- **Purple borders** (#667eea)
- **Split Lease logo** ("SL") in the center
- **Consistent purple branding** throughout

## Solution

Created two new custom SVG icons:

### 1. Proposals-purple.svg
**Used for:**
- My Proposals (HOST/TRIAL_HOST)
- Suggested Proposal (GUEST)

**Design:**
- Document icon with purple outline
- "SL" logo in center (8px, bold, purple)
- Two horizontal lines representing text
- All elements in purple (#667eea)

**File location:** `public/icons/Proposals-purple.svg`

### 2. Leases-purple.svg
**Used for:**
- My Leases (all user types)

**Design:**
- Multiple stacked documents with purple outline
- "SL" logo in center (8px, bold, purple)
- Single horizontal line representing lease text
- Layered effect with opacity for depth
- All elements in purple (#667eea)

**File location:** `public/icons/Leases-purple.svg`

## Design Specifications

Both icons follow the same design language:

```
Color: #667eea (Split Lease purple)
Size: 24x24px
Logo: "SL" text, 8px, bold, centered
Stroke width: 2px (main paths), 1.5px (detail lines)
Font: Arial, sans-serif
```

### Icon Features:
- **Document shape** - Standard file/document silhouette
- **Purple borders** - All outlines in brand purple
- **SL branding** - Split Lease logo prominently displayed
- **Text lines** - Subtle horizontal lines suggesting content
- **Scalable** - SVG format, crisp at any size

## Component Updates

### LoggedInAvatar.tsx

**Before:**
```typescript
icon: '/icons/Leases white.svg'  // White borders
```

**After:**
```typescript
// For Proposals
icon: '/icons/Proposals-purple.svg'  // Purple borders + SL logo

// For Leases
icon: '/icons/Leases-purple.svg'  // Purple borders + SL logo
```

## Icon Mapping (Updated)

| Menu Item | Icon File | Description |
|-----------|-----------|-------------|
| My Proposals | Proposals-purple.svg | Single doc, purple, SL logo |
| Suggested Proposal | Proposals-purple.svg | Single doc, purple, SL logo |
| My Leases | Leases-purple.svg | Stacked docs, purple, SL logo |

## Visual Comparison

### Old (Leases white.svg):
- ❌ White borders
- ❌ No branding
- ❌ Generic document icon

### New (Purple icons):
- ✅ Purple borders (#667eea)
- ✅ "SL" Split Lease logo
- ✅ Brand-consistent design
- ✅ Distinguishable (Proposals vs Leases)

## Benefits

✅ **Brand consistency** - Purple color throughout
✅ **Clear branding** - Split Lease logo on documents
✅ **Better distinction** - Different designs for Proposals vs Leases
✅ **Professional** - Custom icons matching brand identity
✅ **Scalable** - SVG format, perfect at any size

## Files Created

```
public/icons/
├── Proposals-purple.svg  (single document, SL logo)
└── Leases-purple.svg     (stacked documents, SL logo)
```

## Testing

The component is live at **http://localhost:3000**

Refresh to see:
- ✅ Purple-bordered Proposals icon with "SL" logo
- ✅ Purple-bordered Leases icon with "SL" logo
- ✅ Consistent purple branding
- ✅ Clear Split Lease identity

## Next Steps

When you view the component:
1. Switch to HOST user type to see "My Proposals"
2. Check "My Leases" on any user type
3. Verify purple borders and "SL" logo are visible
4. Confirm icons match your Bubble design

If the logo needs adjustments (size, position, font), let me know and I can refine it!

## Design Notes

The "SL" logo is:
- **Positioned centrally** in the document
- **8px font size** for readability at 20px icon size
- **Bold weight** for emphasis
- **Purple color** matching borders

If you prefer a different logo style (icon instead of text, different positioning, etc.), we can easily modify the SVG files.

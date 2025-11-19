LOGGED IN AVATAR \- REUSABLE ELEMENT DOCUMENTATION  
Comprehensive Layout, Design & Style Guide for Code Migration

════════════════════════════════════════════════════════════════

OVERVIEW  
This document provides a complete specification of the “Logged In Header Avatar” reusable element in Bubble, including all layout properties, design styles, conditionals, shadows, and visual specifications needed for code-based replication.

════════════════════════════════════════════════════════════════

COMPONENT HIERARCHY

Logged In Header Avatar (Reusable Element)  
└── GF: profileDropdown (Group Focus)  
    └── G: Full Menu (Group)  
        ├── G:My Profile (Group)  
        │   ├── Image B (Image)  
        │   └── T: My Profile (Text)  
        │  
        ├── G:My proposals (Group)  
        │   ├── Image C (Image)  
        │   ├── T: Proposals (Text)  
        │   └── I: Notification alert (Text \- Badge)  
        │  
        ├── G:My proposals suggested (Group)  
        │   ├── Image (Icon)  
        │   └── T: (Text)  
        │  
        ├── G: Listings (Group)  
        │   ├── Image (Icon)  
        │   ├── T: (Text)  
        │   └── Notification badge (Text)  
        │  
        ├── G: Virtual Meetings (Group)  
        │   ├── Image (Icon)  
        │   ├── T: (Text)  
        │   └── Notification badge (Text)  
        │  
        ├── G: House manuals and visits (Group)  
        │   ├── Image (Icon)  
        │   └── T: (Text)  
        │  
        ├── G: My Leases (Group)  
        │   ├── Image (Icon)  
        │   ├── T: (Text)  
        │   └── Notification badge (Text)  
        │  
        ├── G: My Favorite Listings (Group)  
        │   ├── Image (Icon)  
        │   ├── T: (Text)  
        │   └── Notification badge (Text)  
        │  
        ├── G: Messages (Group)  
        │   ├── Image (Icon)  
        │   ├── T: (Text)  
        │   └── Notification badge (Text \- Red)  
        │  
        ├── G: Rental Application (Group)  
        │   ├── Image (Icon)  
        │   └── T: (Text)  
        │  
        ├── G: Reviews Manager (Group)  
        │   ├── Image (Icon)  
        │   └── T: (Text)  
        │  
        ├── G: Referral (Group)  
        │   ├── Image (Icon)  
        │   └── T: (Text)  
        │  
        └── G: Sign Out (Group)  
            ├── Image (Icon)  
            └── T: (Text)

════════════════════════════════════════════════════════════════

DETAILED SPECIFICATIONS

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. GROUP FOCUS CONTAINER (GF: profileDropdown)  
2. ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ELEMENT TYPE: Group Focus (Dropdown Menu Container)  
REFERENCE ELEMENT: G: Profile Image

POSITIONING:

- Offset top: 11px  
- \- Offset left: \-200px

LAYOUT:

- Container layout: Align to parent  
- \- Fixed-width: Checked  
- \- Min width: 0px  
- \- Max width: 300px  
- \- Fixed-height: Checked  
- \- Min height: 0px  
- \- Max height: 600px  
- \- Fit height to content: Yes (Checked)  
- \- Padding: All sides 0px

APPEARANCE:

- Style: Card \- Outset Soft (Overridden)  
- \- Background style: Flat color  
- \- Background color: Primary contrast (\#FFFFFF \- White)  
- \- Border style \- all borders: Solid, Roundness 10  
-   \- Width: 1px  
-   \- Color: \#000000 (Heading Color \- appears as dark gray \#6B6B6B)

SHADOW:

- Shadow style: Outset  
- \- Horizontal offset: 0px  
- \- Vertical offset: 10px  
- \- Blur radius: 20px  
- \- Spread radius: 0px  
- \- Box shadow color: \#000000 (Heading Color)

DIMENSIONS:

- Width: 0px \< 300px  
- \- Height: 0px \< 600px

CONDITIONALS: None

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  
2\. FULL MENU CONTAINER (G: Full Menu)  
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

ELEMENT TYPE: Group (Main Menu Container)

APPEARANCE:

- Style: None (Custom)  
- \- Opacity: 100%  
- \- Background style: None  
- \- Border style \- all borders: Dashed  
-   \- Width: 1px  
-   \- Color: \#6B6B6B  
-   \- Roundness: 0

SHADOW: None

LAYOUT:

- Width: 100%  
- \- Height: 0px \< 600px

CONDITIONALS: 

- Conditional 1: None visible

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. MENU ITEM GROUPS (Pattern for all menu items)  
4. ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Each menu item follows this structure:

GROUP CONTAINER:

- Type: Group  
- \- Style: None (Custom)  
- \- Opacity: 100%  
- \- Background style: Flat color  
- \- Background color: \#FFFFFF (White)  
- \- Border style \- all borders: Dotted  
-   \- Width: 1px  
-   \- Color: \#6B6B6B  
-   \- Roundness: 0  
- \- Shadow style: None  
- \- Width: 100%  
- \- Height: 46px  
- \- This element is not clickable: No (has workflows)

CONDITIONALS (Applied to each menu item group):

1. When “This Group is visible”:  
2.    \- Border style \- all borders: None

2\. When “This URL contains \[specific-path\]”:

- This element is visible: Yes  
-    (Example: “profile” for My Profile, “proposals” for My Proposals, etc.)  
3. When “This Group is hovered”:  
4.    \- Background color: \#CAC8C8 (Light gray hover state)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  
4\. ICON IMAGES (Common pattern)  
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PROPERTIES:

- Static image: User profile icon (purple/blue circle with user silhouette)  
- \- Dynamic image: User.svg path from database  
- \- Image cropping: Crop this image (checked)  
- \- Style: Image \- Rounded Square  
- \- Border style \- all borders: None  
- \- Border roundness: 5px  
- \- This element is not clickable: Yes

EXAMPLES:

* My Profile icon: Dynamic user image from database  
* • My Proposals: Purple document/proposal icon  
* • Suggested Proposal: Purple icon with sparkle  
* • My Listings: Purple list icon  
* • Virtual Meetings: Purple video icon  
* • House manuals: Purple book/document icon  
* • My Leases: Purple contract icon  
* • Favorite Listings: Purple heart icon  
* • Messages: Purple chat/message icon  
* • Rental Application: Purple application form icon  
* • Reviews Manager: Purple star/review icon  
* • Referral: Purple megaphone/share icon  
* • Sign Out: Purple logout/exit icon

SIZE: Approximately 20px x 20px (varies slightly per icon)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

5. TEXT LABELS (Menu Item Text)  
6. ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TYPOGRAPHY:

- Style: None (Custom) or Label \- Small Dark 14 (Overridden)  
- \- Font: DM Sans  
- \- Font size: 15px or 500 (weight)  
- \- Font color: \#000000 (Black)  
- \- Text alignment: Left-aligned  
- \- Word spacing: 0  
- \- Line spacing: 1.25  
- \- Letter spacing: 0  
- \- This element is not clickable: Yes

HTML/SEO:

- Do not apply bb-code: Checked  
- \- Recognize links and emails: Checked  
- \- HTML tag: normal

DIMENSIONS:

- Width: 70% or similar (fits within parent)  
- \- Height: 20px \- inf

TEXT CONTENT EXAMPLES:

* “My Profile”  
* • “My Proposals”  
* • “Suggested Proposal”  
* • “My Listings”  
* • “Virtual Meetings”  
* • “House manuals & Visits”  
* • “My Leases”  
* • “My Favorite Listings”  
* • “Messages”  
* • “Rental Application”  
* • “Reviews Manager”  
* • “Referral”  
* • “Sign Out”

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━  
6\. NOTIFICATION BADGES  
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

TYPE: Text element with circular styling

PURPLE BADGES (Most menu items):

- Style: None (Custom)  
- \- Font: DM Sans  
- \- Font size: 14px  
- \- Font weight: 700  
- \- Font color: \#FFFFFF (White)  
- \- Text alignment: Center (with “Center the text vertically” checked)  
- \- Background style: Flat color  
- \- Background color: Success (\#31135D) \- Purple color  
- \- Border style \- all borders: None  
- \- Border roundness: 20px (creates circular appearance)  
- \- Shadow style: None  
- \- Width: 25px  
- \- Height: 22px  
- \- This element is not clickable: Yes

RED BADGE (Messages):

- Same as purple badge but:  
- \- Background color: \#FF0000 or similar red color

DYNAMIC CONTENT:

- Text content: Current User’s \[ListType\] List:filtered:count  
-   Example: “Current User’s Proposals List:filtered:count”  
-     
- VISIBILITY:  
- \- Usually hidden when count is 0  
- \- Positioned to the right side of the menu item

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

7. VISUAL APPEARANCE SUMMARY  
8. ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OVERALL DROPDOWN:

- White background (\#FFFFFF)  
- \- Rounded corners (10px border radius)  
- \- Drop shadow (0px 10px 20px with blur)  
- \- Max width: 300px  
- \- Vertical list of menu items

MENU ITEMS:

- Each item has 46px height  
- \- White background by default  
- \- Light gray (\#CAC8C8) on hover  
- \- Left-aligned icon \+ text layout  
- \- Optional notification badge on the right  
- \- Dotted borders between items (removed when visible)  
- \- Orange highlight border on active page

SPACING:

- Items are stacked vertically with no gaps  
- \- Internal padding within each group allows for spacing  
- \- Icons positioned to the left (approximately 15-20px from left edge)  
- \- Text positioned after icon (approximately 10px spacing)  
- \- Notification badges positioned to the right (approximately 10-15px from right edge)

COLOR PALETTE:

- Primary Background: \#FFFFFF (White)  
- \- Hover State: \#CAC8C8 (Light gray)  
- \- Active Border: Orange/Coral color  
- \- Text: \#000000 (Black)  
- \- Icons: Purple/Blue tones  
- \- Purple Badge: \#31135D (Success color)  
- \- Red Badge: \#FF0000 or similar

TYPOGRAPHY:

- Font Family: DM Sans  
- \- Menu Text Size: 15px or 14px  
- \- Badge Text Size: 14px  
- \- Font Weight: 500 (regular text), 700 (badges)

════════════════════════════════════════════════════════════════

INTERACTION BEHAVIORS

1. DROPDOWN TRIGGER:  
2.    \- Triggered by clicking on the profile avatar image  
3.    \- Group Focus element appears below and slightly to the left

2\. HOVER STATES:

- Menu items change background to \#CAC8C8 on hover  
-    \- Indicates clickable/interactive state

3\. ACTIVE PAGE INDICATION:

- When URL contains specific path, corresponding menu item shows orange border  
-    \- Border is removed when item becomes visible (conditional)  
4. NAVIGATION:  
5.    \- Each menu item has click workflow  
6.    \- Navigates to corresponding page/section  
7.    \- Sign Out performs logout action

5\. NOTIFICATION UPDATES:

- Badge counts update dynamically based on user data  
-    \- Purple badges for most sections  
-    \- Red badge specifically for Messages (urgent notifications)

════════════════════════════════════════════════════════════════

RESPONSIVE CONSIDERATIONS

- Max width constraint: 300px  
- \- Min width: 0px (flexible)  
- \- Height adjusts to content (max 600px)  
- \- Fixed width and height properties enabled for stability  
- \- Fit height to content enabled for dynamic sizing

════════════════════════════════════════════════════════════════

IMPLEMENTATION NOTES FOR CODE MIGRATION

1. Use a dropdown/popover component that can be triggered by click  
2. 2\. Position dropdown relative to the avatar with offset (top: 11px, left: \-200px)  
3. 3\. Implement hover states with CSS :hover or JavaScript event listeners  
4. 4\. Use conditional rendering for active page highlighting  
5. 5\. Fetch notification counts from backend API  
6. 6\. Apply box-shadow CSS property for the shadow effect  
7. 7\. Use flexbox or CSS Grid for menu item layout  
8. 8\. Implement proper z-index for dropdown overlay  
9. 9\. Add click-outside-to-close functionality  
10. 10\. Ensure proper keyboard navigation (accessibility)

SHADOW CSS EXAMPLE:  
Box-shadow: 0px 10px 20px 0px rgba(0, 0, 0, 0.1);

BORDER RADIUS CSS:  
Border-radius: 10px;

HOVER STATE CSS:  
.menu-item:hover {  
  Background-color: \#CAC8C8;  
  Cursor: pointer;  
}

════════════════════════════════════════════════════════════════

END OF DOCUMENTATION
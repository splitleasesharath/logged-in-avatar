# Logged In Avatar Component

A fully-featured React dropdown menu component for authenticated users in the Split Lease application.

## Features

- **User Type Conditional Rendering**: Different menu items displayed for HOST, GUEST, and TRIAL_HOST users
- **Smart Routing**: Navigation paths adjust based on user data (e.g., single listing vs multiple listings)
- **Notification Badges**: Purple badges for most items, red badge for urgent Messages
- **Active Page Highlighting**: Visual indicator for current page
- **Hover States**: Interactive feedback on menu items
- **Click Outside to Close**: Dropdown closes when clicking outside
- **Responsive Design**: Works on desktop and mobile devices
- **Accessibility**: Keyboard navigation and ARIA attributes

## Installation

```bash
npm install
```

## Running the Demo

```bash
npm run dev
```

This will start a local development server at `http://localhost:3000` where you can test the component.

## Component Structure

```
src/
├── LoggedInAvatar.tsx    # Main component
├── LoggedInAvatar.css    # Component styles
├── types.ts              # TypeScript interfaces
├── App.tsx               # Demo application
├── App.css               # Demo styles
└── main.tsx              # Entry point
```

## Usage

```tsx
import LoggedInAvatar from './LoggedInAvatar';

<LoggedInAvatar
  user={currentUser}
  currentPath={currentPath}
  onNavigate={(path) => console.log('Navigate to:', path)}
  onLogout={() => console.log('User logged out')}
/>
```

## Props

### LoggedInAvatarProps

| Prop | Type | Description |
|------|------|-------------|
| `user` | `User` | Current user object with profile and stats |
| `currentPath` | `string` | Current page path for active highlighting |
| `onNavigate` | `(path: string) => void` | Callback when user clicks menu item |
| `onLogout` | `() => void` | Callback when user clicks Sign Out |

### User Interface

```typescript
interface User {
  id: string;
  name: string;
  email: string;
  userType: 'HOST' | 'GUEST' | 'TRIAL_HOST';
  avatarUrl?: string;
  proposalsCount: number;
  listingsCount: number;
  virtualMeetingsCount: number;
  houseManualsCount: number;
  leasesCount: number;
  favoritesCount: number;
  unreadMessagesCount: number;
}
```

## Menu Items by User Type

### All Users
- My Profile
- My Listings
- Virtual Meetings
- House manuals & Visits
- My Leases
- My Favorite Listings
- Messages
- Rental Application
- Reviews Manager
- Referral
- Sign Out

### HOST / TRIAL_HOST Only
- My Proposals

### GUEST Only
- Suggested Proposal

## Smart Routing Logic

The component implements intelligent routing based on user data:

- **My Listings**:
  - Multiple listings (>1): → `/host-overview`
  - Single listing (1): → `/host-dashboard`
  - No listings (0): → `/host-overview`

- **House Manuals**:
  - HOST with 1 manual: → `/host-house-manual`
  - HOST with 0 or >1 manuals: → `/host-overview`
  - GUEST: → `/guest-house-manual`

- **Virtual Meetings**:
  - HOST: → `/host-overview`
  - GUEST: → `/guest-dashboard`

- **My Leases**:
  - HOST: → `/host-leases`
  - GUEST: → `/guest-leases`

## Styling

The component matches the original Bubble design specifications:

- **Colors**:
  - Background: `#FFFFFF`
  - Hover: `#CAC8C8`
  - Active Border: `#FF6B35`
  - Purple Badge: `#31135D`
  - Red Badge: `#FF0000`

- **Typography**:
  - Font: DM Sans
  - Size: 15px (menu items), 14px (badges)
  - Weight: 500 (regular), 700 (badges)

- **Layout**:
  - Max width: 300px
  - Menu item height: 46px
  - Border radius: 10px
  - Shadow: `0px 10px 20px rgba(0,0,0,0.1)`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## License

Proprietary - Split Lease

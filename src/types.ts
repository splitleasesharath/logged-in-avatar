export type UserType = 'HOST' | 'GUEST' | 'TRIAL_HOST';

export interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  avatarUrl?: string;
  proposalsCount: number;
  listingsCount: number;
  virtualMeetingsCount: number;
  houseManualsCount: number;
  leasesCount: number;
  favoritesCount: number;
  unreadMessagesCount: number;
}

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  badgeCount?: number;
  badgeColor?: 'purple' | 'red';
  visibleFor?: UserType[];
  requiresData?: boolean;
}

export interface LoggedInAvatarProps {
  user: User;
  currentPath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

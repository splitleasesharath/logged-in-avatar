import React, { useState, useRef, useEffect } from 'react';
import { LoggedInAvatarProps, MenuItem } from './types';
import './LoggedInAvatar.css';
import {
  UserIcon,
  ProposalIcon,
  ListingIcon,
  VideoIcon,
  BookIcon,
  DocumentIcon,
  HeartIcon,
  MessageIcon,
  FolderIcon,
  StarIcon,
  MegaphoneIcon,
  LogoutIcon,
} from './icons';

const LoggedInAvatar: React.FC<LoggedInAvatarProps> = ({
  user,
  currentPath,
  onNavigate,
  onLogout,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getMenuItems = (): MenuItem[] => {
    const items: MenuItem[] = [
      {
        id: 'profile',
        label: 'My Profile',
        icon: UserIcon,
        path: '/profile',
      },
    ];

    // My Proposals - visible for HOST and TRIAL_HOST
    if (user.userType === 'HOST' || user.userType === 'TRIAL_HOST') {
      items.push({
        id: 'proposals',
        label: 'My Proposals',
        icon: ProposalIcon,
        path: '/proposals',
        badgeCount: user.proposalsCount,
        badgeColor: 'purple',
      });
    }

    // Suggested Proposal - visible for GUEST
    if (user.userType === 'GUEST') {
      items.push({
        id: 'suggested-proposal',
        label: 'Suggested Proposal',
        icon: ProposalIcon,
        path: '/guest-dashboard',
      });
    }

    // My Listings - visible for all
    items.push({
      id: 'listings',
      label: 'My Listings',
      icon: ListingIcon,
      path: user.listingsCount > 1 ? '/host-overview' : user.listingsCount === 1 ? '/host-dashboard' : '/host-overview',
      badgeCount: user.listingsCount,
      badgeColor: 'purple',
    });

    // Virtual Meetings
    items.push({
      id: 'virtual-meetings',
      label: 'Virtual Meetings',
      icon: VideoIcon,
      path: user.userType === 'GUEST' ? '/guest-dashboard' : '/host-overview',
      badgeCount: user.virtualMeetingsCount,
      badgeColor: 'purple',
    });

    // House manuals & Visits
    items.push({
      id: 'house-manuals',
      label: 'House manuals & Visits',
      icon: BookIcon,
      path: user.userType === 'GUEST' ? '/guest-house-manual' : user.houseManualsCount === 1 ? '/host-house-manual' : '/host-overview',
    });

    // My Leases
    items.push({
      id: 'leases',
      label: 'My Leases',
      icon: DocumentIcon,
      path: user.userType === 'GUEST' ? '/guest-leases' : '/host-leases',
      badgeCount: user.leasesCount,
      badgeColor: 'purple',
    });

    // My Favorite Listings
    items.push({
      id: 'favorites',
      label: 'My Favorite Listings',
      icon: HeartIcon,
      path: '/favorite-listings',
      badgeCount: user.favoritesCount,
      badgeColor: 'purple',
    });

    // Messages - with RED badge
    items.push({
      id: 'messages',
      label: 'Messages',
      icon: MessageIcon,
      path: '/messaging',
      badgeCount: user.unreadMessagesCount,
      badgeColor: 'red',
    });

    // Rental Application
    items.push({
      id: 'rental-application',
      label: 'Rental Application',
      icon: FolderIcon,
      path: user.userType === 'HOST' ? '/account' : '/rental-application',
    });

    // Reviews Manager
    items.push({
      id: 'reviews',
      label: 'Reviews Manager',
      icon: StarIcon,
      path: '/reviews-overview',
    });

    // Referral
    items.push({
      id: 'referral',
      label: 'Referral',
      icon: MegaphoneIcon,
      path: '/referral',
    });

    return items;
  };

  const handleMenuItemClick = (item: MenuItem) => {
    setIsOpen(false);
    onNavigate(item.path);
  };

  const handleSignOut = () => {
    setIsOpen(false);
    onLogout();
  };

  const isActivePath = (itemPath: string): boolean => {
    return currentPath.includes(itemPath.replace('/', ''));
  };

  const menuItems = getMenuItems();

  return (
    <div className="logged-in-avatar" ref={dropdownRef}>
      <button
        className="avatar-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle user menu"
        aria-expanded={isOpen}
      >
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={user.name} className="avatar-image" />
        ) : (
          <div className="avatar-placeholder">
            {user.name.charAt(0).toUpperCase()}
          </div>
        )}
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          <div className="menu-container">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  className={`menu-item ${isActivePath(item.path) ? 'active' : ''}`}
                  onClick={() => handleMenuItemClick(item)}
                >
                  <IconComponent className="menu-icon" />
                  <span className="menu-label">{item.label}</span>
                  {item.badgeCount !== undefined && item.badgeCount > 0 && (
                    <span className={`notification-badge ${item.badgeColor}`}>
                      {item.badgeCount}
                    </span>
                  )}
                </button>
              );
            })}

            <button className="menu-item sign-out" onClick={handleSignOut}>
              <LogoutIcon className="menu-icon" />
              <span className="menu-label">Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoggedInAvatar;

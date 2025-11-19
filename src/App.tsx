import React, { useState } from 'react';
import LoggedInAvatar from './LoggedInAvatar';
import { User, UserType } from './types';
import './App.css';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/profile');
  const [userType, setUserType] = useState<UserType>('HOST');

  // Mock user data - can be switched between HOST, GUEST, TRIAL_HOST
  const mockUsers: Record<UserType, User> = {
    HOST: {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      userType: 'HOST',
      avatarUrl: 'https://i.pravatar.cc/150?img=12',
      proposalsCount: 3,
      listingsCount: 2,
      virtualMeetingsCount: 1,
      houseManualsCount: 2,
      leasesCount: 4,
      favoritesCount: 0,
      unreadMessagesCount: 5,
    },
    GUEST: {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      userType: 'GUEST',
      avatarUrl: 'https://i.pravatar.cc/150?img=5',
      proposalsCount: 0,
      listingsCount: 0,
      virtualMeetingsCount: 2,
      houseManualsCount: 0,
      leasesCount: 1,
      favoritesCount: 7,
      unreadMessagesCount: 2,
    },
    TRIAL_HOST: {
      id: '3',
      name: 'Mike Wilson',
      email: 'mike@example.com',
      userType: 'TRIAL_HOST',
      avatarUrl: 'https://i.pravatar.cc/150?img=8',
      proposalsCount: 1,
      listingsCount: 1,
      virtualMeetingsCount: 0,
      houseManualsCount: 1,
      leasesCount: 0,
      favoritesCount: 3,
      unreadMessagesCount: 0,
    },
  };

  const currentUser = mockUsers[userType];

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    console.log('Navigating to:', path);
  };

  const handleLogout = () => {
    console.log('User logged out');
    alert('User logged out!');
  };

  const handleUserTypeChange = (type: UserType) => {
    setUserType(type);
    setCurrentPath('/profile'); // Reset path when switching user types
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <h1>Split Lease</h1>
          </div>

          <nav className="nav-links">
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('/browse'); }}>
              Browse
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); handleNavigate('/about'); }}>
              About
            </a>
          </nav>

          <LoggedInAvatar
            user={currentUser}
            currentPath={currentPath}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        </div>
      </header>

      <main className="app-main">
        <div className="demo-controls">
          <h2>Component Demo</h2>
          <p>Switch between user types to see different menu items:</p>

          <div className="user-type-selector">
            <button
              className={userType === 'HOST' ? 'active' : ''}
              onClick={() => handleUserTypeChange('HOST')}
            >
              Host User
            </button>
            <button
              className={userType === 'GUEST' ? 'active' : ''}
              onClick={() => handleUserTypeChange('GUEST')}
            >
              Guest User
            </button>
            <button
              className={userType === 'TRIAL_HOST' ? 'active' : ''}
              onClick={() => handleUserTypeChange('TRIAL_HOST')}
            >
              Trial Host
            </button>
          </div>

          <div className="current-user-info">
            <h3>Current User: {currentUser.name}</h3>
            <p><strong>Type:</strong> {currentUser.userType}</p>
            <p><strong>Current Path:</strong> {currentPath}</p>
          </div>

          <div className="user-stats">
            <h3>User Statistics:</h3>
            <ul>
              <li>Proposals: {currentUser.proposalsCount}</li>
              <li>Listings: {currentUser.listingsCount}</li>
              <li>Virtual Meetings: {currentUser.virtualMeetingsCount}</li>
              <li>House Manuals: {currentUser.houseManualsCount}</li>
              <li>Leases: {currentUser.leasesCount}</li>
              <li>Favorites: {currentUser.favoritesCount}</li>
              <li>Unread Messages: {currentUser.unreadMessagesCount}</li>
            </ul>
          </div>

          <div className="features-list">
            <h3>Features Implemented:</h3>
            <ul>
              <li>✅ Dropdown menu with proper positioning</li>
              <li>✅ Hover states on menu items</li>
              <li>✅ Active page highlighting</li>
              <li>✅ Notification badges (purple and red)</li>
              <li>✅ Conditional rendering based on user type</li>
              <li>✅ Smart routing based on data counts</li>
              <li>✅ Click outside to close</li>
              <li>✅ Proper styling matching design specs</li>
              <li>✅ Responsive design</li>
              <li>✅ Accessibility features</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

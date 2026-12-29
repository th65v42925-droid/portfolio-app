import React from 'react';
import { Home, Search, Users, UserCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const TABS = [
  { id: 'home', label: '首頁', Icon: Home },
  { id: 'search', label: '搜尋', Icon: Search },
  { id: 'community', label: '社群', Icon: Users },
  { id: 'profile', label: '個人', Icon: UserCircle }
];

export default function BottomNav() {
  const { activeTab, switchTab } = useApp();

  return (
    <nav className="bottom-nav" aria-label="主導覽列">
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`nav-item ${isActive ? 'active' : ''}`}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => switchTab(id)}
          >
            <Icon
              size={22}
              strokeWidth={isActive ? 2.4 : 1.7}
              fill={isActive && id === 'home' ? 'currentColor' : 'none'}
            />
            {isActive && <span className="nav-dot" />}
          </button>
        );
      })}
    </nav>
  );
}

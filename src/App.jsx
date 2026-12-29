import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import AuthScreen from './components/AuthScreen';
import HomePage from './components/HomePage';
import BottomNav from './components/BottomNav';
import UploadPage from './components/UploadPage';
import PostDetailPage from './components/PostDetailPage';
import SearchPage from './components/SearchPage';
import NotificationsPage from './components/NotificationsPage';
import CommunityPage from './components/CommunityPage';
import CommunityDetailPage from './components/CommunityDetailPage';
import ProfilePage from './components/ProfilePage';
import { BoardPickerModal, ShareModal } from './components/ActionModals';

function PhasePreviewModal({ title, desc }) {
  const { goBack } = useApp();
  return (
    <div className="modal-page" role="dialog" aria-modal="true" aria-label={title}>
      <header className="top-bar" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <button
          type="button"
          onClick={goBack}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600 }}
        >
          <ArrowLeft size={18} />
          <span>退出</span>
        </button>
        <span style={{ fontSize: 14, fontWeight: 600 }}>{title}</span>
      </header>
      <div style={{ padding: 24 }}>
        <div
          style={{
            padding: 20,
            borderRadius: 16,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{desc}</p>
        </div>
      </div>
    </div>
  );
}

function MainShell() {
  const { currentUser, currentView, activeTab, toast } = useApp();

  if (!currentUser) {
    return (
      <div className="app-viewport">
        <div className="app-shell">
          <AuthScreen />
          {toast && <div className="toast-banner">{toast}</div>}
        </div>
      </div>
    );
  }

  const tabParams = currentView?.type === 'tab' ? currentView.params : {};

  return (
    <div className="app-viewport">
      <div className="app-shell">
        {activeTab === 'home' && <HomePage />}
        {activeTab === 'search' && <SearchPage key={tabParams.searchTag || 'default'} initialTag={tabParams.searchTag} />}
        {activeTab === 'community' && <CommunityPage />}
        {activeTab === 'profile' && <ProfilePage />}

        <BottomNav />

        {currentView?.type === 'upload' && <UploadPage />}
        {currentView?.type === 'postDetail' && <PostDetailPage postId={currentView.postId} />}
        {currentView?.type === 'notifications' && <NotificationsPage />}
        {currentView?.type === 'communityDetail' && (
          <CommunityDetailPage communityId={currentView.communityId} />
        )}
        {currentView?.type === 'userProfile' && (
          <ProfilePage targetUserId={currentView.userId} />
        )}
        {currentView?.type === 'phasePreview' && (
          <PhasePreviewModal title={currentView.title} desc={currentView.desc} />
        )}

        <BoardPickerModal />
        <ShareModal />

        {toast && <div className="toast-banner">{toast}</div>}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

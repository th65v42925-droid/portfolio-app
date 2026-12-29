import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function AuthScreen() {
  const { login, register } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = login(identifier, password);
      if (!res.ok) setError(res.error);
    } else {
      const res = register({ id: identifier, email, password });
      if (!res.ok) setError(res.error);
    }
  };

  const fillDemo = () => {
    setMode('login');
    setIdentifier('ID_1144A019');
    setPassword('123456');
    setError('');
  };

  return (
    <div className="auth-screen">
      <div className="auth-header">
        <div className="brand-group">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
            <rect x="3" y="5" width="22" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="9.5" cy="11.5" r="2" fill="#EF4444" />
            <path d="M5 20L11.5 14.5L16 18.5L19.5 15L23 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="brand-title" style={{ fontSize: 24 }}>Portfolio</span>
        </div>
        <p className="auth-subtitle">
          {mode === 'login' ? '登入你的設計靈感圖版與創作社群' : '建立個人創作者帳號，開始收集與分享作品'}
        </p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-error" role="alert">{error}</div>}

        <div className="field-group">
          <label className="field-label" htmlFor="auth-id">
            {mode === 'login' ? '帳號 ID 或 Email' : '使用者名稱 / ID'}
          </label>
          <input
            id="auth-id"
            className="text-input"
            type="text"
            placeholder={mode === 'login' ? '例如：ID_1144A019 或 demo@portfolio.app' : '例如：Design_115'}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            autoComplete="username"
          />
        </div>

        {mode === 'register' && (
          <div className="field-group">
            <label className="field-label" htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              className="text-input"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
        )}

        <div className="field-group">
          <label className="field-label" htmlFor="auth-password">密碼</label>
          <input
            id="auth-password"
            className="text-input"
            type="password"
            placeholder="請輸入密碼（至少 4 碼）"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
        </div>

        <button type="submit" className="btn-primary">
          {mode === 'login' ? '登入 Portfolio' : '註冊並進入'}
        </button>

        {mode === 'login' && (
          <button type="button" className="btn-secondary" onClick={fillDemo}>
            一鍵填入測試帳號（ID_1144A019）
          </button>
        )}
      </form>

      <div className="auth-switch">
        {mode === 'login' ? (
          <>
            還沒有帳號嗎？
            <button type="button" onClick={() => { setMode('register'); setError(''); }}>
              立即註冊
            </button>
          </>
        ) : (
          <>
            已經有帳號了？
            <button type="button" onClick={() => { setMode('login'); setError(''); }}>
              返回登入
            </button>
          </>
        )}
      </div>
    </div>
  );
}

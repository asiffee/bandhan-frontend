import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function savedUser() {
  try {
    const saved = localStorage.getItem('bandhan_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(savedUser);

  function login(token, userData) {
    try {
      localStorage.setItem('bandhan_token', token);
      localStorage.setItem('bandhan_user', JSON.stringify(userData));
    } catch { /* ignore */ }
    setUser(userData);
  }

  function logout() {
    try {
      localStorage.removeItem('bandhan_token');
      localStorage.removeItem('bandhan_user');
    } catch { /* ignore */ }
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

// Where each kind of account goes after login.
export function panelPath(role) {
  return role === 'admin' ? '/admin' : role === 'matchmaker' ? '/matchmaker' : '/member';
}

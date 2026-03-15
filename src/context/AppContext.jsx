import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    name: 'Arjun Sharma',
    phone: '+91 98765 43210',
    city: 'Hyderabad',
    avatar: 'https://i.pravatar.cc/80?img=33',
    role: 'customer', // 'customer' | 'provider'
    savedProviders: ['p3', 'p1'],
    bookingsCount: 3,
    savedCount: 2,
  });

  const [toast, setToast] = useState(null);
  const [lang, setLang] = useState(localStorage.getItem('sevak_lang') || 'en');

  const showToast = (message, duration = 3000) => {
    setToast(message);
    setTimeout(() => setToast(null), duration);
  };

  const changeLanguage = (lng) => {
    setLang(lng);
    localStorage.setItem('sevak_lang', lng);
  };

  const toggleSaveProvider = (providerId) => {
    setUser(prev => {
      const saved = prev.savedProviders.includes(providerId)
        ? prev.savedProviders.filter(id => id !== providerId)
        : [...prev.savedProviders, providerId];
      return { ...prev, savedProviders: saved, savedCount: saved.length };
    });
  };

  return (
    <AppContext.Provider value={{ user, setUser, toast, showToast, lang, changeLanguage, toggleSaveProvider }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

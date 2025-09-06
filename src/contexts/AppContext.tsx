import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, ChatMessage, Alert } from '../types';
import { mockUser, mockAlerts } from '../data/mockData';

interface AppContextType {
  user: User;
  setUser: (user: User) => void;
  chatMessages: ChatMessage[];
  setChatMessages: (messages: ChatMessage[]) => void;
  alerts: Alert[];
  setAlerts: (alerts: Alert[]) => void;
  isChatOpen: boolean;
  setIsChatOpen: (open: boolean) => void;
  language: string;
  setLanguage: (lang: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User>(mockUser);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const value = {
    user,
    setUser,
    chatMessages,
    setChatMessages,
    alerts,
    setAlerts,
    isChatOpen,
    setIsChatOpen,
    language,
    setLanguage
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
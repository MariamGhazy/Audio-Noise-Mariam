// src/user/UserContext.tsx
import React, { createContext, useContext, useState } from 'react';

type UserCtx = {
  userName: string | null;
  setUserName: (name: string | null) => void;
};

const Ctx = createContext<UserCtx | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userName, setUserName] = useState<string | null>(null);
  return <Ctx.Provider value={{ userName, setUserName }}>{children}</Ctx.Provider>;
};

export const updateUserName = (name: string | null) => {
  const context = useContext(Ctx);
  if (!context) throw new Error('useUser must be used within <UserProvider>');
  context.setUserName(name);
};

export const useUser = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('useUser must be used within <UserProvider>');
  return v;
};

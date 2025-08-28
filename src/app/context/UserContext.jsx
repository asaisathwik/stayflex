"use client";
import { createContext, useContext, useMemo, useState } from "react";

const UserContext = createContext({ user: null, role: null, setUser: () => {}, setRole: () => {} });

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'owner' | 'renter'

  const value = useMemo(() => ({ user, role, setUser, setRole }), [user, role]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext);
}



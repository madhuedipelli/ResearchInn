import React, { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ id: 1, username: 'researcher1', role: 'RESEARCHER' });

  const switchRole = (role) => {
    if (role === 'RESEARCHER') {
      setUser({ id: 1, username: 'researcher1', role: 'RESEARCHER' });
    } else {
      setUser({ id: 2, username: 'reader1', role: 'READER' });
    }
  };

  return (
    <UserContext.Provider value={{ user, switchRole }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);

import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState([]);

  const completeLesson = () => setPoints(prev => prev + 10);

  const unlockBadge = (badge) => {
    setBadges(prev => (prev.includes(badge) ? prev : [...prev, badge]));
  };

  return (
    <UserContext.Provider value={{ points, badges, completeLesson, unlockBadge }}>
      {children}
    </UserContext.Provider>
  );
}
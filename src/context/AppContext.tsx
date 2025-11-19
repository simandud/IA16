import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, LearningPath, Budget, Expert, Workshop, Sponsor } from '../types';
import { mockUser, learningPaths, experts, workshops, sponsors } from '../data/mockData';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  learningPaths: LearningPath[];
  experts: Expert[];
  workshops: Workshop[];
  sponsors: Sponsor[];
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  upgradeToPremium: () => void;
  completeLesson: (lessonId: string, xpEarned: number) => void;
  addBadge: (badge: any) => void;
  updateStreak: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('finlit_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock authentication - in production, this would call an API
    if (email && password) {
      const loggedInUser = { ...mockUser, email };
      setUser(loggedInUser);
      setIsAuthenticated(true);
      localStorage.setItem('finlit_user', JSON.stringify(loggedInUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('finlit_user');
  };

  const upgradeToPremium = () => {
    if (user) {
      const updatedUser = { ...user, isPremium: true };
      setUser(updatedUser);
      localStorage.setItem('finlit_user', JSON.stringify(updatedUser));
    }
  };

  const completeLesson = (lessonId: string, xpEarned: number) => {
    if (user) {
      const updatedProgress = {
        ...user.progress,
        completedLessons: [...user.progress.completedLessons, lessonId],
        xp: user.progress.xp + xpEarned,
      };

      // Check if user leveled up
      if (updatedProgress.xp >= user.progress.xpToNextLevel) {
        updatedProgress.level += 1;
        updatedProgress.xp = updatedProgress.xp - user.progress.xpToNextLevel;
        updatedProgress.xpToNextLevel = Math.floor(user.progress.xpToNextLevel * 1.5);
      }

      const updatedUser = {
        ...user,
        progress: updatedProgress,
      };
      setUser(updatedUser);
      localStorage.setItem('finlit_user', JSON.stringify(updatedUser));
    }
  };

  const addBadge = (badge: any) => {
    if (user) {
      const updatedProgress = {
        ...user.progress,
        badges: [...user.progress.badges, badge],
      };
      const updatedUser = { ...user, progress: updatedProgress };
      setUser(updatedUser);
      localStorage.setItem('finlit_user', JSON.stringify(updatedUser));
    }
  };

  const updateStreak = () => {
    if (user) {
      const today = new Date().toDateString();
      const lastActivity = new Date(user.progress.lastActivityDate).toDateString();

      let newStreak = user.progress.streak;
      if (today !== lastActivity) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (yesterday.toDateString() === lastActivity) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }

      const updatedProgress = {
        ...user.progress,
        streak: newStreak,
        lastActivityDate: new Date(),
      };
      const updatedUser = { ...user, progress: updatedProgress };
      setUser(updatedUser);
      localStorage.setItem('finlit_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        learningPaths,
        experts,
        workshops,
        sponsors,
        isAuthenticated,
        login,
        logout,
        upgradeToPremium,
        completeLesson,
        addBadge,
        updateStreak,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

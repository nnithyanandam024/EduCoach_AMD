import React, { createContext, useContext, useState, useCallback } from 'react';
import userProfileData from '../data/userProfile.json';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [studentName, setStudentName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  const [language, setLanguage] = useState('english');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = useCallback((name, course, lang) => {
    setStudentName(name || userProfileData.name);
    setSelectedCourse(course || userProfileData.course);
    setLanguage(lang || userProfileData.preferredLanguage);
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    setStudentName('');
    setSelectedCourse('');
  }, []);

  const changeLanguage = useCallback(lang => {
    setLanguage(lang);
  }, []);

  return (
    <AppContext.Provider
      value={{
        studentName,
        selectedCourse,
        language,
        isLoggedIn,
        login,
        logout,
        changeLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};
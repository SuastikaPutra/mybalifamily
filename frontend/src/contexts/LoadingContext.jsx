// src/contexts/LoadingContext.jsx
import React, { createContext, useContext, useState, useMemo } from 'react';

const LoadingContext = createContext();

export const useLoading = () => {
  return useContext(LoadingContext);
};

export const LoadingProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Loading...');

  const startLoading = (message = 'Loading...') => {
    setIsLoading(true);
    setLoadingMessage(message);
  };

  const stopLoading = () => {
    setIsLoading(false);
    setLoadingMessage('Loading...'); // Reset message
  };

  // Memoize the value to prevent unnecessary re-renders of consumers
  const value = useMemo(() => ({
    isLoading,
    loadingMessage,
    startLoading,
    stopLoading,
  }), [isLoading, loadingMessage]);

  return (
    <LoadingContext.Provider value={value}>
      {children}
    </LoadingContext.Provider>
  );
};
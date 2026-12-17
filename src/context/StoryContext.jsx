import React, { createContext, useContext, useState } from 'react';
import { initialStoryData } from '../data/defaultStory';

const StoryContext = createContext(null);

// The story is read-only: everything readers see comes straight from
// src/data/defaultStory.js, so every deploy shows the latest chapters.
export function StoryProvider({ children }) {
  const [activeLightboxImg, setActiveLightboxImg] = useState(null);

  return (
    <StoryContext.Provider
      value={{
        storyData: initialStoryData,
        activeLightboxImg,
        setActiveLightboxImg
      }}
    >
      {children}
    </StoryContext.Provider>
  );
}

export function useStory() {
  const ctx = useContext(StoryContext);
  if (!ctx) throw new Error('useStory must be used within a StoryProvider');
  return ctx;
}

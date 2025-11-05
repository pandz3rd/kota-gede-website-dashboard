import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Story, StoryFormData } from '../types/story';
import { storyService } from '../services/storyService';

interface StoryContextType {
  stories: Story[];
  loading: boolean;
  error: string | null;
  addStory: (storyData: StoryFormData & { isPublished: boolean }) => Promise<void>;
  deleteStory: (id: string) => Promise<void>;
  updateStory: (id: string, storyData: Partial<Story>) => Promise<void>;
  fetchStories: () => Promise<void>;
  getStoryById: (id: string) => Promise<Story | null>;
}

const StoryContext = createContext<StoryContextType | undefined>(undefined);

export const useStoryContext = () => {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStoryContext must be used within a StoryProvider');
  }
  return context;
};

interface StoryProviderProps {
  children: ReactNode;
}

export const StoryProvider: React.FC<StoryProviderProps> = ({ children }) => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasInitialized, setHasInitialized] = useState(false);

  const fetchStories = async () => {
    // Prevent multiple fetches
    if (hasInitialized && !loading) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const fetchedStories = await storyService.getAllStories();
      setStories(fetchedStories);
      setHasInitialized(true);
    } catch (err) {
      console.error('Error in fetchStories:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch stories');
      setHasInitialized(true);
    } finally {
      setLoading(false);
    }
  };

  const addStory = async (storyData: StoryFormData & { isPublished: boolean }) => {
    try {
      setLoading(true);
      setError(null);
      const newStory = await storyService.createStory(storyData);
      setStories(prev => [newStory, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create story');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteStory = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await storyService.deleteStory(id);
      setStories(prev => prev.filter(story => story.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete story');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateStory = async (id: string, storyData: Partial<Story>) => {
    try {
      setLoading(true);
      setError(null);
      await storyService.updateStory(id, storyData);
      setStories(prev => 
        prev.map(story => 
          story.id === id 
            ? { ...story, ...storyData, updatedAt: new Date().toISOString() }
            : story
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update story');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getStoryById = async (id: string): Promise<Story | null> => {
    try {
      return await storyService.getStoryById(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch story');
      return null;
    }
  };

  return (
    <StoryContext.Provider value={{
      stories,
      loading,
      error,
      addStory,
      deleteStory,
      updateStory,
      fetchStories,
      getStoryById
    }}>
      {children}
    </StoryContext.Provider>
  );
};
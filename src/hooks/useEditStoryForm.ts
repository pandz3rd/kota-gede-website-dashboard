import { useState, useEffect } from 'react';
import { useStoryContext } from '../contexts/StoryContext';
import { StoryFormData } from '../types/story';

export const useEditStoryForm = (storyId: string, onSuccess?: () => void) => {
  const { getStoryById, updateStory } = useStoryContext();
  const [isLoading, setIsLoading] = useState(true);

  const [formData, setFormData] = useState<StoryFormData & { isPublished: boolean }>({
    title: '',
    description: '',
    image: '',
    isPublished: true
  });

  // Load story data when component mounts
  useEffect(() => {
    const loadStory = async () => {
      try {
        const story = await getStoryById(storyId);
        if (story) {
          setFormData({
            title: story.title,
            description: story.description,
            image: story.image,
            isPublished: story.isPublished
          });
        }
      } catch (error) {
        console.error('Error loading story:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadStory();
  }, [storyId, getStoryById]);

  const handleSubmit = (isCancel: boolean = false) => {
    if (isCancel) {
      // Go back without saving
      onSuccess?.();
      return;
    }

    // Validate required fields
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    if (!formData.description.trim()) {
      alert('Description is required');
      return;
    }

    // Update story in context
    const submitUpdate = async () => {
      try {
        await updateStory(storyId, {
          title: formData.title,
          description: formData.description,
          image: formData.image,
          isPublished: formData.isPublished,
          status: formData.isPublished ? 'Published' : 'Draft'
        });

        // Call success callback
        onSuccess?.();
      } catch (error) {
        console.error('Error updating story:', error);
        // Error is already handled in context, just log it here
      }
    };

    submitUpdate();
  };

  return {
    formData,
    setFormData,
    handleSubmit,
    isLoading
  };
};
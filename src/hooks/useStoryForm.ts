import { useState } from 'react';
import { useStoryContext } from '../contexts/StoryContext';
import { StoryFormData } from '../types/story';

export const useStoryForm = (onSuccess?: () => void) => {
  const { addStory } = useStoryContext();

  const [formData, setFormData] = useState<StoryFormData & { isPublished: boolean }>({
    title: '',
    description: '',
    image: '',
    isPublished: true
  });

  const handleSubmit = (isCancel: boolean = false) => {
    if (isCancel) {
      // Reset form and go back
      setFormData({
        title: '',
        description: '',
        image: '',
        isPublished: true
      });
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

    // Add story to context
    const submitStory = async () => {
      try {
        await addStory(formData);

        // Reset form
        setFormData({
          title: '',
          description: '',
          image: '',
          isPublished: true
        });

        // Call success callback
        onSuccess?.();
      } catch (error) {
        console.error('Error creating story:', error);
        // Error is already handled in context, just log it here
      }
    };

    submitStory();
  };

  return {
    formData,
    setFormData,
    handleSubmit
  };
};
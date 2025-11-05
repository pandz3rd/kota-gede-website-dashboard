import { useState } from 'react';
import { useArticleContext } from '../contexts/ArticleContext';
import { BodyComponent, ArticleFormData } from '../types/article';

export const useArticleForm = (onSuccess?: () => void) => {
  const { addArticle } = useArticleContext();

  const [formData, setFormData] = useState<ArticleFormData>({
    title: '',
    slug: '',
    excerpt: '',
    imageContainer: '',
    publishedDate: '',
    isPublished: true
  });

  const [selectedArticles, setSelectedArticles] = useState<string[]>([]);
  const [bodyComponents, setBodyComponents] = useState<BodyComponent[]>([]);

  const handleArticleToggle = (articleId: string) => {
    setSelectedArticles(prev => 
      prev.includes(articleId) 
        ? prev.filter(id => id !== articleId)
        : prev.length < 3 ? [...prev, articleId] : prev
    );
  };

  const addBodyComponent = (type: BodyComponent['type']) => {
    const newId = bodyComponents.length > 0 ? Math.max(...bodyComponents.map(c => c.id)) + 1 : 1;
    
    setBodyComponents([...bodyComponents, { type, id: newId, value: '' }]);
  };

  const updateComponentData = (componentId: number, field: string, value: string) => {
    setBodyComponents(prev =>
      prev.map(component => {
        if (component.id === componentId) {
          return { ...component, [field]: value };
        }
        return component;
      })
    );
  };

  const deleteComponent = (componentId: number) => {
    setBodyComponents(prev => prev.filter(component => component.id !== componentId));
  };

  const reorderComponents = (draggedId: number, targetId: number) => {
    setBodyComponents(prev => {
      const draggedIndex = prev.findIndex(c => c.id === draggedId);
      const targetIndex = prev.findIndex(c => c.id === targetId);
      
      if (draggedIndex === -1 || targetIndex === -1) return prev;
      
      const newComponents = [...prev];
      const [draggedComponent] = newComponents.splice(draggedIndex, 1);
      newComponents.splice(targetIndex, 0, draggedComponent);
      
      return newComponents;
    });
  };

  const handleSubmit = (isCancel: boolean = false) => {
    if (isCancel) {
      // Reset form and go back
      setFormData({
        title: '',
        slug: '',
        excerpt: '',
        imageContainer: '',
        publishedDate: '',
        isPublished: true
      });
      setSelectedArticles([]);
      setBodyComponents([]);
      onSuccess?.();
      return;
    }

    // Validate required fields
    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    if (!formData.excerpt.trim()) {
      alert('Excerpt is required');
      return;
    }

    // Add article to context
    const submitArticle = async () => {
      try {
        await addArticle({
          formData,
          bodyComponents,
          relatedStories: selectedArticles
        });

        // Reset form
        setFormData({
          title: '',
          slug: '',
          excerpt: '',
          imageContainer: '',
          publishedDate: '',
          isPublished: true
        });
        setSelectedArticles([]);
        setBodyComponents([]);

        // Call success callback
        onSuccess?.();
      } catch (error) {
        console.error('Error creating article:', error);
        // Error is already handled in context, just log it here
      }
    };

    submitArticle();
  };

  return {
    formData,
    setFormData,
    selectedArticles,
    bodyComponents,
    handleArticleToggle,
    addBodyComponent,
    updateComponentData,
    deleteComponent,
    reorderComponents,
    handleSubmit
  };
};
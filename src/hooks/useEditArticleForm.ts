import { useState, useEffect } from 'react';
import { useArticleContext } from '../contexts/ArticleContext';
import { BodyComponent, ArticleFormData } from '../types/article';

export const useEditArticleForm = (articleId: string, onSuccess?: () => void) => {
  const { getArticleById, updateArticle } = useArticleContext();
  const [isLoading, setIsLoading] = useState(true);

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

  // Load article data when component mounts
  useEffect(() => {
    const loadArticle = async () => {
      try {
        const article = await getArticleById(articleId);
        if (article) {
          setFormData({
            title: article.title,
            slug: article.slug,
            excerpt: article.excerpt || '',
            imageContainer: article.imageContainer,
            publishedDate: article.publishedDate,
            isPublished: article.isPublished
          });
          setSelectedArticles(article.relatedStories);
          setBodyComponents(article.bodyComponents);
        }
      } catch (error) {
        console.error('Error loading article:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadArticle();
  }, [articleId, getArticleById]);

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
      // Go back without saving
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

    // Update article in context
    const submitUpdate = async () => {
      try {
        await updateArticle(articleId, {
          title: formData.title,
          slug: formData.slug,
          excerpt: formData.excerpt,
          imageContainer: formData.imageContainer,
          publishedDate: formData.publishedDate,
          isPublished: formData.isPublished,
          bodyComponents,
          relatedStories: selectedArticles,
          status: formData.isPublished ? 'Published' : 'Draft'
        });

        // Call success callback
        onSuccess?.();
      } catch (error) {
        console.error('Error updating article:', error);
        // Error is already handled in context, just log it here
      }
    };

    submitUpdate();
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
    handleSubmit,
    isLoading
  };
};
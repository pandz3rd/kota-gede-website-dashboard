import React, { createContext, useContext, useState, ReactNode } from 'react';
import { BodyComponent, ArticleFormData } from '../types/article';
import { articleService, FirestoreArticle } from '../services/articleService';

export type Article = FirestoreArticle;

interface ArticleContextType {
  articles: Article[];
  loading: boolean;
  error: string | null;
  addArticle: (articleData: {
    formData: ArticleFormData;
    bodyComponents: BodyComponent[];
    relatedStories: string[];
  }) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  updateArticle: (id: string, articleData: Partial<Article>) => Promise<void>;
  fetchArticles: () => Promise<void>;
  getArticleById: (id: string) => Promise<Article | null>;
}

const ArticleContext = createContext<ArticleContextType | undefined>(undefined);

export const useArticleContext = () => {
  const context = useContext(ArticleContext);
  if (!context) {
    throw new Error('useArticleContext must be used within an ArticleProvider');
  }
  return context;
};

interface ArticleProviderProps {
  children: ReactNode;
}

export const ArticleProvider: React.FC<ArticleProviderProps> = ({ children }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasInitialized, setHasInitialized] = useState(false);

  const fetchArticles = async () => {
    // Prevent multiple fetches
    if (hasInitialized && !loading) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const fetchedArticles = await articleService.getAllArticles();
      setArticles(fetchedArticles);
      setHasInitialized(true);
    } catch (err) {
      console.error('Error in fetchArticles:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch articles');
      setHasInitialized(true);
    } finally {
      setLoading(false);
    }
  };

  const addArticle = async (articleData: {
    formData: ArticleFormData;
    bodyComponents: BodyComponent[];
    relatedStories: string[];
  }) => {
    try {
      setLoading(true);
      setError(null);
      const newArticle = await articleService.createArticle(articleData);
      setArticles(prev => [newArticle, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create article');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteArticle = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await articleService.deleteArticle(id);
      setArticles(prev => prev.filter(article => article.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete article');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateArticle = async (id: string, articleData: Partial<Article>) => {
    try {
      setLoading(true);
      setError(null);
      await articleService.updateArticle(id, articleData);
      setArticles(prev => 
        prev.map(article => 
          article.id === id 
            ? { ...article, ...articleData, updatedAt: new Date().toISOString() }
            : article
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update article');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getArticleById = async (id: string): Promise<Article | null> => {
    try {
      return await articleService.getArticleById(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch article');
      return null;
    }
  };

  return (
    <ArticleContext.Provider value={{
      articles,
      loading,
      error,
      addArticle,
      deleteArticle,
      updateArticle,
      fetchArticles,
      getArticleById
    }}>
      {children}
    </ArticleContext.Provider>
  );
};
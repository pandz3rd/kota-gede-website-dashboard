import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useEditArticleForm } from '../hooks/useEditArticleForm';
import { useArticleContext } from '../contexts/ArticleContext';
import ArticleHeader from '../components/article/ArticleHeader';
import ArticleBody from '../components/article/ArticleBody';
import ArticleFooter from '../components/article/ArticleFooter';

interface EditArticleProps {
  articleId: string;
  onBack: () => void;
}

const EditArticle: React.FC<EditArticleProps> = ({ articleId, onBack }) => {
  const { articles, fetchArticles } = useArticleContext();
  const {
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
  } = useEditArticleForm(articleId, onBack);

  // Fetch articles on component mount
  React.useEffect(() => {
    fetchArticles();
  }, []);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
          </button>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">/article/edit</h1>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-10 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-4"></div>
            <div className="h-10 bg-gray-200 rounded mb-4"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        </button>
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900">/article/edit</h1>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <ArticleHeader 
          formData={formData}
          onFormDataChange={setFormData}
        />

        <ArticleBody
          bodyComponents={bodyComponents}
          onAddComponent={addBodyComponent}
          onUpdateComponentData={updateComponentData}
          onDeleteComponent={deleteComponent}
          onReorderComponents={reorderComponents}
        />

        <ArticleFooter
          articles={articles}
          selectedArticles={selectedArticles}
          formData={formData}
          onArticleToggle={handleArticleToggle}
          onFormDataChange={setFormData}
          onSubmit={handleSubmit}
          isEdit={true}
          currentArticleId={articleId}
        />
      </div>
    </div>
  );
};

export default EditArticle;
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useArticleForm } from '../hooks/useArticleForm';
import { useArticleContext } from '../contexts/ArticleContext';
import ArticleHeader from '../components/article/ArticleHeader';
import ArticleBody from '../components/article/ArticleBody';
import ArticleFooter from '../components/article/ArticleFooter';

interface AddArticleProps {
  onBack: () => void;
}

const AddArticle: React.FC<AddArticleProps> = ({ onBack }) => {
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
    handleSubmit
  } = useArticleForm(onBack);

  // Fetch articles on component mount
  React.useEffect(() => {
    fetchArticles();
  }, []);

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
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900">/article/add</h1>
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
        />
      </div>
    </div>
  );
};

export default AddArticle;
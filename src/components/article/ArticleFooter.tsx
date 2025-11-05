import React from 'react';
import { ArticleFormData } from '../../types/article';
import { Article } from '../../contexts/ArticleContext';

interface ArticleFooterProps {
  articles: Article[];
  selectedArticles: string[];
  formData: ArticleFormData;
  onArticleToggle: (articleId: string) => void;
  onFormDataChange: (data: ArticleFormData) => void;
  onSubmit: (isCancel?: boolean) => void;
  isEdit?: boolean;
  currentArticleId?: string;
}

const ArticleFooter: React.FC<ArticleFooterProps> = ({
  articles,
  selectedArticles,
  formData,
  onArticleToggle,
  onFormDataChange,
  onSubmit,
  isEdit = false,
  currentArticleId
}) => {
  // Filter out current article and only show published articles
  const availableArticles = articles.filter(article => 
    article.status === 'Published' && 
    article.id !== currentArticleId
  );

  return (
    <div className="space-y-6">
      <h2 className="text-base sm:text-lg font-semibold text-gray-900">Footer</h2>
      
      <div>
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
          Related Articles (Choose up to 3)
        </label>
        <div className="border border-gray-300 rounded-md p-3 sm:p-4 max-h-32 sm:max-h-40 overflow-y-auto min-h-[80px] sm:min-h-[100px]">
          {availableArticles.length === 0 ? (
            <div className="text-center py-3 sm:py-4">
              <p className="text-xs sm:text-sm text-gray-500">No published articles available</p>
            </div>
          ) : (
            availableArticles.map((article) => (
              <div key={article.id} className="flex items-center space-x-2 sm:space-x-3 py-2">
                <div
                  className={`w-3 h-3 sm:w-4 sm:h-4 rounded-sm border-2 flex items-center justify-center cursor-pointer ${
                    selectedArticles.includes(article.id!)
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300'
                  } ${selectedArticles.length >= 3 && !selectedArticles.includes(article.id!) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => {
                    if (selectedArticles.length >= 3 && !selectedArticles.includes(article.id!)) {
                      return; // Don't allow more than 3 selections
                    }
                    onArticleToggle(article.id!);
                  }}
                >
                  {selectedArticles.includes(article.id!) && (
                    <div className="w-1 h-1 sm:w-2 sm:h-2 bg-white rounded-sm"></div>
                  )}
                </div>
                <div className="flex-1">
                  <span className="text-xs sm:text-sm text-gray-700 font-medium line-clamp-1">{article.title}</span>
                  <p className="text-xs text-gray-500 mt-1 hidden sm:block">
                    Published: {new Date(article.publishedDate || article.createdAt).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
        {selectedArticles.length >= 3 && (
          <p className="text-xs text-amber-600 mt-1">Maximum 3 articles can be selected</p>
        )}
      </div>

      {/* Published Status and Action Buttons */}
      <div className="flex flex-col space-y-4 pt-4 border-t border-gray-200 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="flex items-center space-x-2">
          <div
            className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center cursor-pointer ${
              formData.isPublished
                ? 'bg-blue-500 border-blue-500'
                : 'border-gray-300'
            }`}
            onClick={() => onFormDataChange({...formData, isPublished: !formData.isPublished})}
          >
            {formData.isPublished && (
              <div className="w-2 h-2 bg-white rounded-sm"></div>
            )}
          </div>
          <span className="text-xs sm:text-sm font-medium text-gray-700">Published</span>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={() => onSubmit(true)}
            className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors text-sm sm:flex-none sm:px-6 sm:text-base"
          >
            Cancel
          </button>
          <button
            onClick={() => onSubmit(false)}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm sm:flex-none sm:px-6 sm:text-base"
          >
            {isEdit ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleFooter;
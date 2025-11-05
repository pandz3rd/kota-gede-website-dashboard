import React from 'react';
import { ArticleFormData } from '../../types/article';

interface ArticleHeaderProps {
  formData: ArticleFormData;
  onFormDataChange: (data: ArticleFormData) => void;
}

const EXCERPT_MAX_LENGTH = 200;

const ArticleHeader: React.FC<ArticleHeaderProps> = ({ formData, onFormDataChange }) => {
  const handleChange = (field: keyof ArticleFormData, value: string | boolean) => {
    if (field === 'excerpt' && typeof value === 'string') {
      value = value.slice(0, EXCERPT_MAX_LENGTH);
    }
    onFormDataChange({ ...formData, [field]: value });
  };

  return (
    <div className="mb-8">
      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Header</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Title Article <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              placeholder="Enter article title (required)"
              onChange={(e) => handleChange('title', e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base"
            />
          </div>
          
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Slug <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.slug}
              placeholder="Enter article slug (required)"
              onChange={(e) => handleChange('slug', e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base"
            />
          </div>
          
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Excerpt <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={2}
              value={formData.excerpt}
              onChange={(e) => handleChange('excerpt', e.target.value)}
              placeholder="Enter article excerpt (required)"
              maxLength={EXCERPT_MAX_LENGTH}
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base sm:rows-3"
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-500">Brief description of the article content</p>
              <span className="text-xs text-gray-400">{formData.excerpt.length}/{EXCERPT_MAX_LENGTH}</span>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-3 sm:space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Image Container <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.imageContainer} 
              onChange={(e) => handleChange('imageContainer', e.target.value)}
              placeholder="Enter image URL (required)"
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base"
            />
          </div>
          
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Published Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={formData.publishedDate}
                onChange={(e) => handleChange('publishedDate', e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleHeader;
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useEditStoryForm } from '../hooks/useEditStoryForm';

interface EditStoryProps {
  storyId: string;
  onBack: () => void;
}

const EditStory: React.FC<EditStoryProps> = ({ storyId, onBack }) => {
  const { formData, setFormData, handleSubmit, isLoading } = useEditStoryForm(storyId, onBack);

  const handleChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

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
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">/story/edit</h1>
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
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900">/story/edit</h1>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
        <div className="space-y-4 sm:space-y-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Story Information</h2>
          
          <div className="space-y-3 sm:space-y-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base"
                placeholder="Enter story title..."
              />
            </div>
            
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows={3}
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base sm:rows-4"
                placeholder="Enter story description..."
              />
            </div>
            
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                Image URL
              </label>
              <input
                type="text"
                value={formData.image}
                onChange={(e) => handleChange('image', e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base"
                placeholder="https://example.com/image.jpg"
              />
            </div>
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
                onClick={() => handleChange('isPublished', !formData.isPublished)}
              >
                {formData.isPublished && (
                  <div className="w-2 h-2 bg-white rounded-sm"></div>
                )}
              </div>
              <span className="text-xs sm:text-sm font-medium text-gray-700">Published</span>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => handleSubmit(true)}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors text-sm sm:flex-none sm:px-6 sm:text-base"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSubmit(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm sm:flex-none sm:px-6 sm:text-base"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditStory;
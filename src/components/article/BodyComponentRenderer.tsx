import React from 'react';
import { Trash2, GripVertical } from 'lucide-react';
import { BodyComponent } from '../../types/article';

interface BodyComponentRendererProps {
  component: BodyComponent;
  onUpdateData: (componentId: number, field: string, value: string) => void;
  onDeleteComponent: (componentId: number) => void;
  onDragStart: (componentId: number) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (componentId: number) => void;
  isDragging: boolean;
}

const BodyComponentRenderer: React.FC<BodyComponentRendererProps> = ({
  component,
  onUpdateData,
  onDeleteComponent,
  onDragStart,
  onDragOver,
  onDrop,
  isDragging
}) => {
  const renderComponent = () => {
    switch (component.type) {
      case 'bodyText':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Body Text
            </label>
            <textarea
              rows={3}
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="Enter your content text here..."
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base sm:rows-4"
            />
          </div>
        );

      case 'bodyTitle':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Body Title
            </label>
            <input
              type="text"
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="Enter section title..."
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-base sm:text-lg font-semibold"
            />
          </div>
        );

      case 'subtitle':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Subtitle
            </label>
            <input
              type="text"
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="Enter subtitle..."
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent font-medium text-sm sm:text-base"
            />
          </div>
        );

      case 'singleImage':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Single Image URL
            </label>
            <input
              type="text"
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base"
            />
          </div>
        );

      case 'multipleImage':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Multiple Image URLs (comma separated)
            </label>
            <textarea
              rows={2}
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg, https://example.com/image3.jpg"
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md  focus:border-transparent text-sm sm:text-base sm:rows-3"
            />
            <p className="text-xs text-gray-500 mt-1">Separate multiple URLs with commas</p>
          </div>
        );

      case 'video':
        return (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
              Video URL
            </label>
            <input
              type="text"
              value={component.value}
              onChange={(e) => onUpdateData(component.id, 'value', e.target.value)}
              placeholder="https://www.youtube.com/embed/VIDEO_ID or https://player.vimeo.com/video/VIDEO_ID"
              className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-md focus:border-transparent text-sm sm:text-base"
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div 
      className={`relative border border-gray-200 rounded-lg p-4 bg-gray-50 transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-95' : 'opacity-100 scale-100'
      }`}
      draggable
      onDragStart={() => onDragStart(component.id)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(component.id)}
    >
      {/* Drag Handle */}
      <div className="absolute top-2 left-2 cursor-move text-gray-400 hover:text-gray-600 hidden sm:block">
        <GripVertical className="w-5 h-5" />
      </div>
      
      {/* Delete Button */}
      <button
        type="button"
        onClick={() => onDeleteComponent(component.id)}
        className="absolute top-2 right-2 w-6 h-6 sm:w-8 sm:h-8 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors group"
        title="Delete component"
      >
        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
      </button>
      
      {/* Component Content */}
      <div className="pl-2 sm:pl-8 pr-8 sm:pr-10">
        {renderComponent()}
      </div>
    </div>
  );
};

export default BodyComponentRenderer;
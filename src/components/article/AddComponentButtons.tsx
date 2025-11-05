import React from 'react';
import { BodyComponent } from '../../types/article';

interface AddComponentButtonsProps {
  onAddComponent: (type: BodyComponent['type']) => void;
}

const AddComponentButtons: React.FC<AddComponentButtonsProps> = ({ onAddComponent }) => {
  const componentTypes = [
    { type: 'bodyText' as const, label: 'Body Text', color: 'blue' },
    { type: 'bodyTitle' as const, label: 'Body Title', color: 'purple' },
    { type: 'subtitle' as const, label: 'Subtitle', color: 'indigo' },
    { type: 'singleImage' as const, label: 'Single Image', color: 'green' },
    { type: 'multipleImage' as const, label: 'Multiple Image', color: 'yellow' },
    { type: 'video' as const, label: 'Video', color: 'red' },
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
      purple: 'bg-purple-100 text-purple-700 hover:bg-purple-200',
      indigo: 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200',
      green: 'bg-green-100 text-green-700 hover:bg-green-200',
      yellow: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200',
      red: 'bg-red-100 text-red-700 hover:bg-red-200',
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 sm:p-4">
      <div className="text-center mb-4">
        <h3 className="text-xs sm:text-sm font-medium text-gray-700 mb-3">Add Content Component</h3>
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2">
          {componentTypes.map(({ type, label, color }) => (
            <button
              key={type}
              type="button"
              onClick={() => onAddComponent(type)}
              className={`px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm rounded-md transition-colors font-medium ${getColorClasses(color)}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AddComponentButtons;
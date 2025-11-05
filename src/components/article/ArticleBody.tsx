import React from 'react';
import { BodyComponent } from '../../types/article';
import BodyComponentRenderer from './BodyComponentRenderer';
import AddComponentButtons from './AddComponentButtons';

interface ArticleBodyProps {
  bodyComponents: BodyComponent[];
  onAddComponent: (type: BodyComponent['type']) => void;
  onUpdateComponentData: (componentId: number, field: string, value: string) => void;
  onDeleteComponent: (componentId: number) => void;
  onReorderComponents: (draggedId: number, targetId: number) => void;
}

const ArticleBody: React.FC<ArticleBodyProps> = ({
  bodyComponents,
  onAddComponent,
  onUpdateComponentData,
  onDeleteComponent,
  onReorderComponents
}) => {
  const [draggedComponentId, setDraggedComponentId] = React.useState<number | null>(null);

  const handleDragStart = (componentId: number) => {
    setDraggedComponentId(componentId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetComponentId: number) => {
    if (draggedComponentId && draggedComponentId !== targetComponentId) {
      onReorderComponents(draggedComponentId, targetComponentId);
    }
    setDraggedComponentId(null);
  };

  return (
    <div className="mb-8">
      <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 sm:mb-6">Body</h2>
      
      <div className="space-y-4 sm:space-y-6">
        {bodyComponents.length > 0 && (
          <div className="text-xs sm:text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
            <p className="flex items-center">
              <span className="mr-2">💡</span>
              <strong>Tip: </strong> Drag the grip icon (⋮⋮) to reorder components, or use the trash icon to delete them.
            </p>
          </div>
        )}
        
        {/* Render existing body components */}
        {bodyComponents.map((component) => (
          <BodyComponentRenderer
            key={component.id}
            component={component}
            onUpdateData={onUpdateComponentData}
            onDeleteComponent={onDeleteComponent}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            isDragging={draggedComponentId === component.id}
          />
        ))}

        {/* Add Component Section */}
        <AddComponentButtons onAddComponent={onAddComponent} />
      </div>
    </div>
  );
};

export default ArticleBody;
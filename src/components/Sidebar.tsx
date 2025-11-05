import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart3, FileText, BookOpen, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const currentPage = location.pathname.substring(1) || 'summary';

  const menuItems = [
    {
      id: 'summary',
      label: 'Summary',
      icon: BarChart3,
    },
    {
      id: 'articles',
      label: 'Articles',
      icon: FileText,
    },
    {
      id: 'stories',
      label: 'Stories',
      icon: BookOpen,
    },
  ];

  const handleMenuClick = (pageId: string) => {
    navigate(`/${pageId}`);
    // Don't auto-close sidebar when changing pages
  };

  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-12 sm:top-16 sm:pt-4 left-0 z-40 h-[calc(100vh-3rem)] sm:h-[calc(100vh-4rem)] w-64 bg-white shadow-lg transform transition-transform duration-300 border-r border-gray-200 overflow-y-auto
        lg:z-auto lg:shadow-none lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header for mobile */}
        {/* <div className="lg:hidden flex justify-between items-center p-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-800">Menu</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div> */}

        {/* Navigation Menu */}
        <nav className="p-4 pt-8 lg:pt-8 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`
                  flex items-center w-full px-4 py-3 rounded-lg text-left transition-colors
                  ${isActive 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-700' : 'text-gray-400'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
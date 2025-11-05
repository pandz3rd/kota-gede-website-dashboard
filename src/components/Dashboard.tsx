import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Summary from '../pages/Summary';
import Articles from '../pages/Articles';
import Stories from '../pages/Stories';

interface DashboardProps {
  currentPage: string;
}

const Dashboard: React.FC<DashboardProps> = ({ currentPage }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case 'summary':
        return <Summary />;
      case 'articles':
        return <Articles />;
      case 'stories':
        return <Stories />;
      default:
        return <Summary />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        isSidebarOpen={isSidebarOpen}
      />
      
      <div className="flex flex-1">
        <Sidebar 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className="flex-1 transition-all duration-300 flex flex-col lg:ml-64 min-h-0">
          <div className="flex-1 p-4 sm:p-6">
            {renderPage()}
          </div>
          
          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-3 px-4 sm:py-4 sm:px-6">
            <div className="text-center text-xs sm:text-sm text-gray-600">
              © 2024 Dashboard Kotagede. All rights reserved.
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Dashboard
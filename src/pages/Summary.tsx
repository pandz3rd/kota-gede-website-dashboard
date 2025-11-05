import React from 'react';
import { BarChart3, Users, FileText, TrendingUp } from 'lucide-react';
import { useArticleContext } from '../contexts/ArticleContext';
import { useStoryContext } from '../contexts/StoryContext';

const Summary: React.FC = () => {
  const { articles, fetchArticles } = useArticleContext();
  const { stories, fetchStories } = useStoryContext();

  // Fetch articles on component mount
  React.useEffect(() => {
    fetchArticles();
    fetchStories();
  }, []); // Remove fetchArticles dependency to prevent re-fetching

  const totalArticles = articles.length;
  const totalPublished = articles.filter(article => article.status === 'Published').length;
  const totalDrafts = articles.filter(article => article.status === 'Draft').length;
  const totalStories = stories.length;

  const stats = [
    {
      title: 'Total Articles',
      value: totalArticles.toString(),
      change: `${totalPublished} Published`,
      trend: 'up',
      icon: FileText,
      color: 'blue'
    },
    {
      title: 'Draft Articles',
      value: totalDrafts.toString(),
      change: 'Unpublished',
      trend: 'up',
      icon: BarChart3,
      color: 'orange'
    },
    {
      title: 'Published Articles',
      value: totalPublished.toString(),
      change: 'Live Content',
      trend: 'up',
      icon: Users,
      color: 'green'
    },
    {
      title: 'Total Stories',
      value: totalStories.toString(),
      change: 'Story Content',
      trend: 'up',
      icon: TrendingUp,
      color: 'orange'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">Dashboard Summary</h1>
        <p className="text-sm sm:text-base text-gray-600">Welcome to Kotagede Dashboard. Here's an overview of your content.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-50 text-blue-600',
            green: 'bg-green-50 text-green-600',
            purple: 'bg-purple-50 text-purple-600',
            orange: 'bg-orange-50 text-orange-600'
          }[stat.color];

          return (
            <div key={index} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-1.5 rounded-lg sm:p-2 ${colorClasses}`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                </div>
                <span className="text-gray-500 text-xs font-medium hidden sm:inline sm:text-sm">{stat.change}</span>
              </div>
              <div>
                <p className="text-gray-600 text-xs mb-1 sm:text-sm">{stat.title}</p>
                <p className="text-lg font-bold text-gray-900 sm:text-xl lg:text-2xl">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-4 sm:p-6">
          <div className="space-y-4">
            {articles.slice(0, 5).map((article) => (
              <div key={article.id} className="flex items-center space-x-3 sm:space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  article.status === 'Published' ? 'bg-green-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {article.status === 'Published' ? 'Published' : 'Draft'}: "{article.title}"
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(article.updatedAt).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
            {articles.length === 0 && (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500">No recent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;
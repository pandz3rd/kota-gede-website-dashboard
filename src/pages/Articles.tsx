import React from 'react';
import { Edit, Trash2, RefreshCw, Plus } from 'lucide-react';
import { useArticleContext } from '../contexts/ArticleContext';
import AddArticle from './AddArticle';
import EditArticle from './EditArticle';
import DeleteConfirmModal from '../components/DeleteConfirmModal';

const Articles: React.FC = () => {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [editingArticleId, setEditingArticleId] = React.useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [articleToDelete, setArticleToDelete] = React.useState<{ id: string; title: string } | null>(null);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const { articles, deleteArticle, loading, error, fetchArticles } = useArticleContext();

  // Fetch articles on component mount
  React.useEffect(() => {
    fetchArticles();
  }, []); // Remove fetchArticles dependency to prevent re-fetching

  if (showAddForm) {
    return <AddArticle onBack={() => setShowAddForm(false)} />;
  }

  if (editingArticleId !== null) {
    return <EditArticle articleId={editingArticleId} onBack={() => setEditingArticleId(null)} />;
  }

  const handleDeleteClick = (id: string, title: string) => {
    setArticleToDelete({ id, title });
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!articleToDelete) return;

    setIsDeleting(true);
    try {
      await deleteArticle(articleToDelete.id);
      setDeleteModalOpen(false);
      setArticleToDelete(null);
    } catch (error) {
      console.error('Error deleting article:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    if (!isDeleting) {
      setDeleteModalOpen(false);
      setArticleToDelete(null);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // const getArticleDescription = (bodyComponents: any[]) => {
  //   // This function is no longer needed since we'll use excerpt
  //   return 'No excerpt available';
  // };

  const totalArticles = articles.length;
  const totalPublished = articles.filter(article => article.status === 'Published').length;

  return (
    <div className="space-y-8 relative">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="text-red-600 text-sm">{error}</div>
            <button
              onClick={fetchArticles}
              className="ml-auto text-red-600 hover:text-red-800"
              aria-label="Refresh articles"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Statistics Section */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-row justify-between w-full sm:space-x-8 lg:space-x-16">
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-lg sm:text-lg font-medium text-gray-600 mb-1 sm:mb-2">
              Total Articles
            </h2>
            <p className="text-2xl sm:text-6xl font-bold text-gray-900">
              {totalArticles}
            </p>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h2 className="text-lg sm:text-lg font-medium text-gray-600 mb-1 sm:mb-2">
              Total Published
            </h2>
            <p className="text-2xl sm:text-6xl font-bold text-gray-900">
              {totalPublished}
            </p>
          </div>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          disabled={loading}
          className="flex-row items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium text-sm justify-center w-full sm:w-auto sm:px-6 sm:py-3 sm:text-base hidden md:inline-flex"
        >
          Add&nbsp;Article
        </button>
      </div>

      {/* Floating Add Button for Mobile */}
      <button
        onClick={() => setShowAddForm(true)}
        disabled={loading}
        className="fixed bottom-6 right-6 z-50 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg w-[50px] h-[50px] flex items-center justify-center text-3xl md:hidden transition-colors"
        aria-label="Add Article"
        style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
      >
        <Plus className="w-7 h-7" />
      </button>

      {/* Articles Container */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 text-gray-400 animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading articles...</p>
            </div>
          ) : articles.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Edit className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No articles yet</h3>
              <p className="text-gray-600 mb-6">Get started by creating your first article.</p>
              <button 
                onClick={() => setShowAddForm(true)}
                className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Article
              </button>
            </div>
          ) : (
            <>
              {/* Desktop / Tablet: Table (md and up) */}
              <table className="w-full min-w-[700px] hidden md:table">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-900 border-b border-gray-200 sm:px-6 sm:py-4 sm:text-sm">
                      Article
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-900 border-b border-gray-200 sm:px-6 sm:py-4 sm:text-sm">
                      Published
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-900 border-b border-gray-200 sm:px-6 sm:py-4 sm:text-sm">
                      Status
                    </th>
                    <th className="px-3 py-3 text-left text-xs font-medium text-gray-900 border-b border-gray-200 sm:px-6 sm:py-4 sm:text-sm w-20">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((article) => (
                    <tr key={article.id} className="border-b border-gray-200">
                      <td className="px-3 py-3 border-r border-gray-200 sm:px-6 sm:py-4">
                        <div className="flex items-start space-x-2">
                          <div className="w-10 h-8 rounded overflow-hidden flex-shrink-0 mt-1 bg-gray-100 sm:w-16 sm:h-12">
                            {article.imageContainer ? (
                              <img 
                                src={article.imageContainer} 
                                alt={article.title || 'Article image'}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  const target = e.target;
                                  if (target instanceof HTMLImageElement) {
                                    target.style.display = 'none';
                                    if (target.parentElement) {
                                      target.parentElement.innerHTML = '<div class="w-full h-full bg-gray-200 flex items-center justify-center"><span class="text-gray-400 text-xs">No Image</span></div>';
                                    }
                                  }
                                }}
                              />
                            ) : (
                              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-400 text-xs">No Image</span>
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="text-xs font-medium text-gray-900 mb-1 line-clamp-2 sm:text-base">{article.title || 'Untitled Article'}</h3>
                            <p className="text-xs text-gray-600 line-clamp-2 sm:text-sm">{article.excerpt || 'No excerpt available'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3 border-r border-gray-200 sm:px-6 sm:py-4">
                        <span className="text-xs text-gray-900 sm:text-sm">
                          {formatDate(article.publishedDate || article.createdAt)}
                        </span>
                      </td>
                      <td className="px-3 py-3 border-r border-gray-200 sm:px-6 sm:py-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-medium rounded sm:px-3 sm:text-sm ${article.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {article.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 sm:px-6 sm:py-4">
                        <div className="flex items-center space-x-1">
                          <button 
                            onClick={() => setEditingArticleId(article.id ?? null)}
                            disabled={loading}
                            className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors sm:w-8 sm:h-8"
                            aria-label={`Edit ${article.title || 'article'}`}
                          >
                            <Edit className="w-3 h-3 text-white sm:w-4 sm:h-4" />
                          </button>
                          <button
                            onClick={() => article.id && handleDeleteClick(article.id, article.title)}
                            disabled={loading}
                            className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors sm:w-8 sm:h-8"
                            aria-label={`Delete ${article.title || 'article'}`}
                          >
                            <Trash2 className="w-3 h-3 text-white sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile: Card list (shown on small screens) */}
              <div className="space-y-4 md:hidden p-4">
                {articles.map((article) => (
                  <article key={article.id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="flex items-start space-x-3">
                      <div className="w-20 h-14 rounded overflow-hidden flex-shrink-0 bg-gray-100">
                        {article.imageContainer ? (
                          <img
                            src={article.imageContainer}
                            alt={article.title || 'Article image'}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const target = e.target;
                              if (target instanceof HTMLImageElement) {
                                target.style.display = 'none';
                                if (target.parentElement) {
                                  target.parentElement.innerHTML = '<div class="w-full h-full bg-gray-200 flex items-center justify-center"><span class="text-gray-400 text-xs">No Image</span></div>';
                                }
                              }
                            }}
                          />
                        ) : (
                          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-400 text-xs">No Image</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start">
                          <h3 className="text-sm font-medium text-gray-900 line-clamp-2">{article.title || 'Untitled Article'}</h3>
                          <span className={`ml-2 inline-flex px-2 py-0.5 text-xs font-medium rounded ${article.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                            {article.status}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-gray-600 line-clamp-2">{article.excerpt || 'No excerpt available'}</p>

                        <div className="mt-3 flex items-center justify-between">
                          <time className="text-xs text-gray-500">{formatDate(article.publishedDate || article.createdAt)}</time>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => setEditingArticleId(article.id ?? null)}
                              disabled={loading}
                              className="inline-flex items-center px-2 py-1 bg-blue-500 text-white rounded-md text-xs hover:bg-blue-600 transition-colors"
                              aria-label={`Edit ${article.title || 'article'}`}
                            >
                              <Edit className="w-3 h-3" />
                              <span className="ml-2 hidden sm:inline">Edit</span>
                            </button>
                            <button
                              onClick={() => article.id && handleDeleteClick(article.id, article.title)}
                              disabled={loading}
                              className="inline-flex items-center px-2 py-1 bg-red-500 text-white rounded-md text-xs hover:bg-red-600 transition-colors"
                              aria-label={`Delete ${article.title || 'article'}`}
                            >
                              <Trash2 className="w-3 h-3" />
                              <span className="ml-2 hidden sm:inline">Delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Article"
        message={`Are you sure you want to delete "${articleToDelete?.title}"? This action cannot be undone.`}
        isDeleting={isDeleting}
      />
    </div>
  );
};

export default Articles;
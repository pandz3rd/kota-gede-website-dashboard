import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ArticleProvider } from './contexts/ArticleContext';
import { StoryProvider } from './contexts/StoryContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/summary" element={
            <ProtectedRoute>
              <ArticleProvider>
                <StoryProvider>
                  <Dashboard currentPage="summary" />
                </StoryProvider>
              </ArticleProvider>
            </ProtectedRoute>
          } />
          <Route path="/articles" element={
            <ProtectedRoute>
              <ArticleProvider>
                <StoryProvider>
                  <Dashboard currentPage="articles" />
                </StoryProvider>
              </ArticleProvider>
            </ProtectedRoute>
          } />
          <Route path="/stories" element={
            <ProtectedRoute>
              <ArticleProvider>
                <StoryProvider>
                  <Dashboard currentPage="stories" />
                </StoryProvider>
              </ArticleProvider>
            </ProtectedRoute>
          } />
          <Route path="/" element={<Navigate to="/summary" replace />} />
          <Route path="*" element={<Navigate to="/summary" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
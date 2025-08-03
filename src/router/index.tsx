import React, { Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { Layout } from '@/components';
import { ROUTES } from '@/constants';

// 使用 React.lazy 進行程式碼分割
const HomePage = React.lazy(() => import('@/pages/HomePage'));
const SearchResultsPage = React.lazy(() => import('@/pages/SearchPage/SearchResultsPage'));
const DetailPage = React.lazy(() => import('@/pages/DetailPage/DetailPage'));
const RegisterPage = React.lazy(() => import('@/pages/RegisterPage/RegisterPage'));
const SettingsPage = React.lazy(() => import('@/pages/SettingsPage/SettingsPage'));
const ProfilePage = React.lazy(() => import('@/pages/ProfilePage/ProfilePage'));
const FavoritesPage = React.lazy(() => import('@/pages/FavoritesPage/FavoritesPage'));
const DocsPage = React.lazy(() => import('@/pages/DocsPage/DocsPage'));
const CategoriesPage = React.lazy(() => import('@/pages/CategoriesPage/CategoriesPage'));
const NotificationsPage = React.lazy(() => import('@/pages/NotificationsPage/NotificationsPage'));

// 載入中組件
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '200px' 
  }}>
    <div style={{ 
      fontSize: '16px', 
      color: '#1890ff' 
    }}>
      載入中...
    </div>
  </div>
);

// 路由配置
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: 'search',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SearchResultsPage />
          </Suspense>
        ),
      },
      {
        path: 'api/:id',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <DetailPage />
          </Suspense>
        ),
      },
      {
        path: 'register',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: 'settings',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SettingsPage />
          </Suspense>
        ),
      },
      {
        path: 'profile',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <ProfilePage />
          </Suspense>
        ),
      },
      {
        path: 'favorites',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <FavoritesPage />
          </Suspense>
        ),
      },
      {
        path: 'docs',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <DocsPage />
          </Suspense>
        ),
      },
      {
        path: 'categories',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CategoriesPage />
          </Suspense>
        ),
      },
      {
        path: 'notifications',
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <NotificationsPage />
          </Suspense>
        ),
      },
    ],
    errorElement: (
      <div style={{ 
        textAlign: 'center', 
        padding: '50px', 
        color: '#ff4d4f' 
      }}>
        頁面載入錯誤，請重新整理頁面
      </div>
    ),
  },
  {
    path: '*',
    element: (
      <div style={{ 
        textAlign: 'center', 
        padding: '50px', 
        color: '#666' 
      }}>
        404 - 頁面不存在
      </div>
    ),
  },
]);

export default router;
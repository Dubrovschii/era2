import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import { QueuePage } from '@/pages/QueuePage';
import { ChatPage } from '@/pages/ChatPage';
import { StatusBar } from '@/widgets/generation-queue';
import Layout from '@/widgets/common/layout/Layout';

function AppLayout() {
  return (
    <Layout>
      <Outlet />
      <StatusBar />
    </Layout>
  );
}

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <QueuePage /> },
      { path: '/chat', element: <ChatPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}

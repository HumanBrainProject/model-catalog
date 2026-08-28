import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import { ModelCatalogPage } from './pages/ModelCatalogPage';
import { AddModelPage } from './pages/AddModelPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <ModelCatalogPage />,
      },
      {
        path: '/add-model',
        element: <AddModelPage />,
      },
    ],
  },
]);

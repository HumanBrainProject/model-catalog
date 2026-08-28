// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Root from "./routes/root";
import ModelsList from "./pages/ModelsList";
import TestsList from "./pages/TestsList";
import ModelDetail from "./pages/ModelDetail";
import TestDetail from "./pages/TestDetail";
import ModelResult from "./pages/ModelResult";
import TestResult from "./pages/TestResult";
import AddModelPage from "./pages/AddModelPage";
import AddTestPage from "./pages/AddTestPage";
import APropos from "./pages/APropos";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

export const auth = {
  token:
    "",
};

function getRouter(authContext: typeof auth) {
  return createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      errorElement: <ErrorBoundary />,
      children: [
        { index: true, element: <APropos /> },
        
        { path: "tests", element: <TestsList auth={authContext} /> },
        { path: "tests/add", element: <AddTestPage auth={authContext} /> },
        { path: "tests/:id", element: <TestDetail auth={authContext} /> },
        { path: "tests/result", element: <TestResult auth={authContext} /> },
        { path: "models", element: <ModelsList auth={authContext} /> },
        { path: "models/add", element: <AddModelPage auth={authContext} /> },
        { path: "models/:id", element: <ModelDetail auth={authContext} /> },
        { path: "models/result", element: <ModelResult auth={authContext} /> },
      ],
    },
  ]);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={getRouter(auth)} />
  </StrictMode>
);


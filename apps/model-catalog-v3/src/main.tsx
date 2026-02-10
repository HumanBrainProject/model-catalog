import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Root from "./routes/root";
import Home from "./routes/home";
import ModelList from "./routes/model-list";
import { getModelLoader } from "./datastore";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

function getRouter() {
  return createBrowserRouter([
    {
      path: "/",
      Component: Root,
      errorElement: <ErrorBoundary />,
      children: [
        {
          index: true,
          Component: Home,
        },
        {
          path: "models",
          Component: ModelList,
          loader: getModelLoader(),
          errorElement: <ErrorBoundary />,
        },
      ],
    },
  ]);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={getRouter()} />
  </StrictMode>,
);

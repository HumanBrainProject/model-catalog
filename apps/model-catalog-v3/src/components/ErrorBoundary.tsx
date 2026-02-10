import { useRouteError, isRouteErrorResponse } from 'react-router';
import { EdsFooter } from "@ebrains/react";

import PageHeader from "./PageHeader";

function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = "unknown error";
  if (isRouteErrorResponse(error)) {
    errorMessage = error.statusText;
  }

  return (
    <>
      <PageHeader />

      <main className="container mt-32">
        <div className="grid grid-layout grid-cols-4 gap-x-16 mt-32">
          <div className="f-heading-02 grid-col-span-4">
            <h1>Error</h1>
          </div>
        </div>
        <div className="grid grid-layout grid-cols-1 gap-x-16 mt-32">
          <p className="f-body-01">
            {errorMessage}
          </p>

        </div>
      </main>

      <EdsFooter />
      </>
  );
}

export default ErrorBoundary;
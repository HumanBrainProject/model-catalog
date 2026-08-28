import { useRouteError } from "react-router-dom";

export default function ErrorBoundary() {
  const error: any = useRouteError();
  return (
    <div className="ebrains-container" style={{ color: "red" }}>
      <h1>Application Error</h1>
      <p>{error?.statusText || error?.message || "An unexpected error occurred."}</p>
    </div>
  );
}

// src/pages/APropos.tsx
export default function APropos() {
  return (
    <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm space-y-4">
      <h1 className="text-2xl font-bold text-[#1b2a4a]">À Propos - EBRAINS Validation Service</h1>
      <p className="text-gray-600">
        This platform facilitates computational brain model validation and execution tracking against standardized scientific test suites.
      </p>
    </div>
  );
}

// src/pages/ModelDetail.tsx
export default function ModelDetail({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Model Detail Screen</div>;
}

// src/pages/ModelResult.tsx
export default function ModelResult({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Model Result Screen</div>;
}

// src/pages/ModelsListSearch.tsx
export default function ModelsListSearch({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Search Models View</div>;
}

// src/pages/TestsList.tsx
export default function TestsList({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Tests Catalog View</div>;
}

// src/pages/TestsListSearch.tsx
export default function TestsListSearch({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Search Tests View</div>;
}

// src/pages/TestDetail.tsx
export default function TestDetail({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Test Detail View</div>;
}

// src/pages/TestResult.tsx
export default function TestResult({ auth }: { auth: any }) {
  return <div className="bg-white p-6 rounded-lg border">Test Result View</div>;
}

// src/components/ErrorBoundary.tsx
export default function ErrorBoundary() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl font-bold text-red-600">Something went wrong</h2>
      <p className="text-gray-500 mt-2">Failed to render the route.</p>
    </div>
  );
}

// src/datastore.ts
export const getModelLoader = async () => [];

import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import ModelTable from "../components/ModelTable";

function ModelList() {
  const { data } = useLoaderData();

  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <Await
          resolve={data}
          errorElement={<div>Could not load models</div>}
          children={(data) => <ModelTable models={data} />}
        />
      </Suspense>
    </main>
  );
}

export default ModelList;

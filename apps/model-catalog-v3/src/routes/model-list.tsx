import { Suspense } from "react";
import { Await, useLoaderData } from "react-router";

import { type ScientificModel } from "../types";

function ModelList() {
  const { data } = useLoaderData();

  return (
    <main>
      <Suspense fallback={<p>Loading...</p>}>
        <Await
          resolve={data}
          errorElement={<div>Could not load models</div>}
          children={(data) => (
            <div>
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Species</th>
                    <th>Brain region</th>
                    <th>Cell type</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((model: ScientificModel) => (
                    <tr key={model.id}>
                      <td>{model.name}</td>
                      <td>{model.species}</td>
                      <td>{model.brain_region}</td>
                      <td>{model.cell_type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        />
      </Suspense>
    </main>
  );
}

export default ModelList;

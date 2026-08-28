import { type ScientificModel } from "../types";

function ModelTable({ models }: { models: ScientificModel[] }) {
  return (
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
          {models.map((model: ScientificModel) => (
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
  );
}

export default ModelTable;

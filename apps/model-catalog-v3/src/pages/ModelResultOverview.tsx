import React, { useState } from "react";

// --- Types ---
interface ResultItem {
  id: string;
  score: number;
  timestamp: string | number;
  model_id: string;
  model_name: string;
  model_alias?: string;
  model_instance_id: string;
  model_version: string;
  test_id: string;
  test_name: string;
  test_alias?: string;
  test_instance_id: string;
  test_version: string;
  [key: string]: any;
}

interface ModelInstance {
  id: string;
  version: string;
  timestamp: string | number;
}

interface ModelJSON {
  instances: ModelInstance[];
}

interface ModelVersion {
  model_inst_id: string;
  model_version: string;
  timestamp: string | number;
}

interface ResultSubItem {
  result_id: string;
  score: number;
  timestamp: string | number;
  model_id: string;
  model_name: string;
  model_alias?: string;
  model_inst_id: string;
  model_version: string;
  result_json: ResultItem;
}

interface TestInstance {
  test_inst_id: string;
  test_version: string;
  timestamp?: string | number;
  results: Record<string, ResultSubItem[]>;
}

interface DictResultEntry {
  test_id: string;
  test_name: string;
  test_alias?: string;
  test_instances: Record<string, TestInstance>;
}

interface Props {
  modelJSON: ModelJSON;
  results?: ResultItem[];
  loadingResult?: boolean;
}

// --- Inlined Utility Functions ---
const roundFloat = (value: number, decimals: number = 2): string => {
  if (value === undefined || value === null || isNaN(value)) return "-";
  return Number(value).toFixed(decimals);
};

const formatTimeStampToCompact = (timestamp: string | number): string => {
  if (!timestamp) return "-";
  const date = new Date(timestamp);
  if (isNaN(date.getTime())) return String(timestamp);
  
  const pad = (n: number) => (n < 10 ? `0${n}` : n);
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  
  return `${year}-${month}-${day} ${hours}:${minutes}`;
};

const updateHash = (newHash: string): void => {
  if (typeof window !== "undefined") {
    window.location.hash = newHash;
  }
};

// --- EBRAINS Inspired Theme Constants ---
const EBRAINS_THEME = {
  tableDarkHeader: "bg-[#002b49] text-white", // EBRAINS dark navy
  tableHeader: "bg-[#00426b] text-white",     // EBRAINS secondary header
  tableDataHeader: "bg-[#e8ecef] text-[#212529]",
  darkBackground: "#002b49",
};

// --- Inlined Fallback Components ---
const LoadingIndicator: React.FC = () => (
  <div className="flex items-center justify-center p-8">
    <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    <span className="ml-3 text-slate-600 font-medium">Loading validation results...</span>
  </div>
);

interface ResultDetailProps {
  open: boolean;
  result: ResultItem | null;
  onClose: (hash?: string) => void;
  onUpdate: (result: ResultItem) => void;
  sourceHash: string;
}

const ResultDetail: React.FC<ResultDetailProps> = ({ open, result, onClose }) => {
  if (!open || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden m-4">
        <div className="px-6 py-4 bg-[#002b49] text-white flex justify-between items-center">
          <h3 className="text-lg font-bold">Result Details</h3>
          <button
            onClick={() => onClose()}
            className="text-white hover:text-slate-300 font-semibold text-xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-3">
          <div>
            <span className="font-semibold text-slate-700">Test: </span>
            {result.test_alias || result.test_name} ({result.test_version})
          </div>
          <div>
            <span className="font-semibold text-slate-700">Model Version: </span>
            {result.model_version}
          </div>
          <div>
            <span className="font-semibold text-slate-700">Score: </span>
            <span className="font-mono bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              {roundFloat(result.score, 2)}
            </span>
          </div>
          <div>
            <span className="font-semibold text-slate-700">Timestamp: </span>
            {formatTimeStampToCompact(result.timestamp)}
          </div>
          <div className="mt-4">
            <span className="font-semibold text-slate-700 block mb-1">Raw JSON:</span>
            <pre className="bg-slate-900 text-slate-100 p-3 rounded text-xs overflow-x-auto">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        </div>
        <div className="px-6 py-3 bg-slate-50 border-t border-slate-200 text-right">
          <button
            onClick={() => onClose()}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-800 text-white rounded text-sm transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Child Components ---
interface ResultPerInstanceComboMTProps {
  result_MTcombo?: ResultSubItem[];
  handleResultEntryClick: (result: ResultItem) => void;
}

const ResultPerInstanceComboMT: React.FC<ResultPerInstanceComboMTProps> = ({
  result_MTcombo = [],
  handleResultEntryClick,
}) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => setExpanded((prev) => !prev);

  return (
    <>
      {/* For number of results icon */}
      <td className="p-2 border-b border-slate-200 text-center align-middle">
        {result_MTcombo.length > 1 ? (
          <div
            onClick={toggleExpanded}
            className="inline-flex items-center justify-center cursor-pointer group"
          >
            <div
              className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-semibold shadow-xs group-hover:bg-emerald-700 transition-colors"
              title={`${result_MTcombo.length} results available`}
            >
              {result_MTcombo.length}
            </div>
          </div>
        ) : null}
      </td>

      {/* For score */}
      <td className="p-2 border-b border-slate-200 text-right align-middle">
        {result_MTcombo.map((result, ind) => {
          const isLatest = ind === 0;

          if (isLatest) {
            return (
              <div key={result.result_id} className="block text-center">
                <span
                  onClick={() => handleResultEntryClick(result.result_json)}
                  className="cursor-pointer hover:underline text-emerald-800 font-medium"
                >
                  {roundFloat(result.score, 2)}
                </span>
              </div>
            );
          }

          return (
            <div
              key={result.result_id}
              className={`text-center ${expanded ? "block" : "hidden"}`}
            >
              <span
                onClick={() => handleResultEntryClick(result.result_json)}
                className="cursor-pointer hover:underline text-emerald-800 font-medium"
              >
                {roundFloat(result.score, 2)}
              </span>
            </div>
          );
        })}
      </td>

      {/* For timestamp */}
      <td className="p-2 border-b border-slate-200 text-center align-middle">
        {result_MTcombo.map((result, ind) => {
          const isLatest = ind === 0;

          if (isLatest) {
            return (
              <div key={result.result_id} className="block text-center text-slate-600 text-sm">
                {formatTimeStampToCompact(result.timestamp)}
              </div>
            );
          }

          return (
            <div
              key={result.result_id}
              className={`text-center text-slate-600 text-sm ${expanded ? "block" : "hidden"}`}
            >
              {formatTimeStampToCompact(result.timestamp)}
            </div>
          );
        })}
      </td>
    </>
  );
};

interface ResultEntryTestProps {
  result_entry: DictResultEntry;
  model_versions: ModelVersion[];
  handleResultEntryClick: (result: ResultItem) => void;
}

const ResultEntryTest: React.FC<ResultEntryTestProps> = ({
  result_entry,
  model_versions,
  handleResultEntryClick,
}) => {
  if (!result_entry) return null;

  const instanceKeys = Object.keys(result_entry.test_instances);

  return (
    <>
      {instanceKeys.map((test_inst_id, index_tt) => {
        const isFirstRow = index_tt === 0;
        const testInstance = result_entry.test_instances[test_inst_id];

        return (
          <tr
            key={test_inst_id}
            className="odd:bg-white even:bg-slate-100 hover:bg-slate-200/50 transition-colors"
          >
            {isFirstRow && (
              <td
                align="right"
                rowSpan={instanceKeys.length}
                className="p-3 font-bold align-middle border-b border-slate-300 bg-[#e8ecef] text-[#212529]"
              >
                {result_entry.test_alias || result_entry.test_name}
              </td>
            )}
            <td className="p-3 text-center font-bold align-middle border-b border-slate-300 bg-[#e8ecef] text-[#212529]">
              {testInstance.test_version}
            </td>
            {model_versions.map((model_version_entry) => (
              <ResultPerInstanceComboMT
                key={model_version_entry.model_inst_id}
                result_MTcombo={
                  testInstance.results[model_version_entry.model_inst_id]
                }
                handleResultEntryClick={handleResultEntryClick}
              />
            ))}
          </tr>
        );
      })}
    </>
  );
};

// --- Main Container Component ---
export default function ModelResultOverview({
  modelJSON,
  results,
  loadingResult,
}: Props) {
  const [resultDetailOpen, setResultDetailOpen] = useState(false);
  const [currentResult, setCurrentResult] = useState<ResultItem | null>(null);

  const getModelVersions = (): ModelVersion[] => {
    const list_model_versions: ModelVersion[] = [];
    if (modelJSON?.instances) {
      modelJSON.instances.forEach((model_inst) => {
        list_model_versions.push({
          model_inst_id: model_inst.id,
          model_version: model_inst.version,
          timestamp: model_inst.timestamp,
        });
      });
    }
    return list_model_versions;
  };

  const groupResults = (
    list_model_versions: ModelVersion[],
    resultsList: ResultItem[]
  ): Record<string, DictResultEntry> => {
    let dict_results: Record<string, DictResultEntry> = {};

    list_model_versions.sort((a, b) => {
      if (a.timestamp < b.timestamp) return -1;
      if (a.timestamp > b.timestamp) return 1;
      return 0;
    });

    resultsList.forEach((result) => {
      if (!(result.test_id in dict_results)) {
        dict_results[result.test_id] = {
          test_id: result.test_id,
          test_name: result.test_name,
          test_alias: result.test_alias,
          test_instances: {},
        };
      }

      if (
        !(
          result.test_instance_id in
          dict_results[result.test_id]["test_instances"]
        )
      ) {
        dict_results[result.test_id]["test_instances"][
          result.test_instance_id
        ] = {
          test_inst_id: result.test_instance_id,
          test_version: result.test_version,
          results: {},
        };
      }

      if (
        !(
          result.model_instance_id in
          dict_results[result.test_id]["test_instances"][
            result.test_instance_id
          ]["results"]
        )
      ) {
        dict_results[result.test_id]["test_instances"][
          result.test_instance_id
        ]["results"][result.model_instance_id] = [];
      }

      dict_results[result.test_id]["test_instances"][
        result.test_instance_id
      ]["results"][result.model_instance_id].push({
        result_id: result.id,
        score: result.score,
        timestamp: result.timestamp,
        model_id: result.model_id,
        model_name: result.model_name,
        model_alias: result.model_alias,
        model_inst_id: result.model_instance_id,
        model_version: result.model_version,
        result_json: result,
      });
    });

    resultsList.forEach((result) => {
      list_model_versions.forEach((m_inst) => {
        if (
          !(
            m_inst["model_inst_id"] in
            dict_results[result.test_id]["test_instances"][
              result.test_instance_id
            ]["results"]
          )
        ) {
          dict_results[result.test_id]["test_instances"][
            result.test_instance_id
          ]["results"][m_inst["model_inst_id"]] = [];
        }
      });
    });

    const temp_sorted: Record<string, DictResultEntry> = {};
    Object.keys(dict_results)
      .sort((a, b) => {
        const t_a_display = dict_results[a].test_alias
          ? dict_results[a].test_alias
          : dict_results[a].test_name;
        const t_b_display = dict_results[b].test_alias
          ? dict_results[b].test_alias
          : dict_results[b].test_name;
        if ((t_a_display || "") < (t_b_display || "")) return -1;
        if ((t_a_display || "") > (t_b_display || "")) return 1;
        return 0;
      })
      .forEach((key) => {
        temp_sorted[key] = dict_results[key];
      });
    dict_results = temp_sorted;

    Object.keys(dict_results).forEach((test_id) => {
      const sortedInstances: Record<string, TestInstance> = {};
      Object.keys(dict_results[test_id]["test_instances"])
        .sort((a, b) => {
          const t_a_timestamp =
            dict_results[test_id]["test_instances"][a].timestamp || 0;
          const t_b_timestamp =
            dict_results[test_id]["test_instances"][b].timestamp || 0;
          if (t_a_timestamp < t_b_timestamp) return -1;
          if (t_a_timestamp > t_b_timestamp) return 1;
          return 0;
        })
        .forEach((key) => {
          sortedInstances[key] =
            dict_results[test_id]["test_instances"][key];
        });
      dict_results[test_id]["test_instances"] = sortedInstances;
    });

    Object.keys(dict_results).forEach((test_id) => {
      Object.keys(dict_results[test_id]["test_instances"]).forEach(
        (test_inst_id) => {
          Object.keys(
            dict_results[test_id]["test_instances"][test_inst_id]["results"]
          ).forEach((model_inst_id) => {
            dict_results[test_id]["test_instances"][test_inst_id][
              "results"
            ][model_inst_id].sort((a, b) => {
              if (a.timestamp < b.timestamp) return 1;
              if (a.timestamp > b.timestamp) return -1;
              return 0;
            });
          });
        }
      );
    });

    return dict_results;
  };

  const handleResultEntryClick = (result: ResultItem) => {
    setResultDetailOpen(true);
    setCurrentResult(result);
  };

  const handleResultDetailClose = (sourceHash?: string) => {
    setResultDetailOpen(false);
    setCurrentResult(null);
    updateHash(sourceHash || "");
  };

  const handleResultUpdate = (updatedResult: ResultItem) => {
    setCurrentResult(updatedResult);
  };

  if (loadingResult) {
    return <LoadingIndicator />;
  }

  const model_versions = getModelVersions();

  if (!results) {
    return (
      <div className="p-4 text-slate-700 font-semibold">
        Loading...
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="p-4 text-[#002b49] font-medium text-lg">
        No results have yet been registered for this model!
      </div>
    );
  }

  const results_grouped = groupResults(model_versions, results);

  return (
    <div className="w-full flex flex-col font-sans">
      <div className="px-4 py-2 my-2">
        <h2 className="text-lg font-bold text-[#002b49]">
          Summary of Validation Results
        </h2>
      </div>

      <div className="w-full overflow-x-auto shadow-sm rounded-t-2xl border border-slate-200 mt-2">
        <table className="w-auto min-w-full border-collapse border-none text-sm text-left">
          <thead>
            {/* Header Row 1 */}
            <tr>
              <th
                colSpan={2}
                rowSpan={2}
                className={`p-3 text-center align-middle font-semibold border-b border-slate-300 text-lg ${EBRAINS_THEME.tableDarkHeader}`}
              >
                Validation Test
              </th>
              <th
                colSpan={model_versions.length * 3}
                className={`p-3 text-center align-middle font-semibold border-b border-slate-300 text-lg ${EBRAINS_THEME.tableDarkHeader}`}
              >
                Model Version(s)
              </th>
            </tr>

            {/* Header Row 2 */}
            <tr>
              {model_versions.map((item) => (
                <th
                  key={item.model_inst_id}
                  colSpan={3}
                  className={`p-2 text-center font-semibold border-b border-slate-300 text-base ${EBRAINS_THEME.tableHeader}`}
                >
                  {item.model_version}
                </th>
              ))}
            </tr>

            {/* Header Row 3 */}
            <tr>
              <th className={`p-2 text-center w-[200px] max-w-[200px] font-medium border-b border-slate-300 text-base ${EBRAINS_THEME.tableHeader}`}>
                Test Name
              </th>
              <th className={`p-2 text-center w-[200px] max-w-[200px] font-medium border-b border-slate-300 text-base ${EBRAINS_THEME.tableHeader}`}>
                Test Version
              </th>
              {model_versions.map((item, index) => (
                <React.Fragment key={index}>
                  <th className={`p-2 w-[20px] max-w-[20px] border-b border-slate-300 ${EBRAINS_THEME.tableDataHeader}`}></th>
                  <th className={`p-2 text-right w-[75px] max-w-[75px] font-medium border-b border-slate-300 ${EBRAINS_THEME.tableDataHeader}`}>
                    Score
                  </th>
                  <th className={`p-2 text-center w-[200px] max-w-[200px] font-medium border-b border-slate-300 ${EBRAINS_THEME.tableDataHeader}`}>
                    Date (Time)
                  </th>
                </React.Fragment>
              ))}
            </tr>
          </thead>

          <tbody className="border-b-2 border-[#002b49]">
            {Object.keys(results_grouped).map((test_id) => (
              <ResultEntryTest
                key={test_id}
                result_entry={results_grouped[test_id]}
                model_versions={model_versions}
                handleResultEntryClick={handleResultEntryClick}
              />
            ))}
          </tbody>
        </table>
      </div>

      {currentResult && (
        <ResultDetail
          open={resultDetailOpen}
          result={currentResult}
          onClose={handleResultDetailClose}
          onUpdate={handleResultUpdate}
          sourceHash={window.location.hash.slice(1)}
        />
      )}
    </div>
  );
}

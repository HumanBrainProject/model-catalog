import { baseUrl } from "./globals";

function get_request_config() {
  return {};
}

export function getModelLoader() {
  return () => {
    const url = baseUrl + "/models/?size=10";
    const config = get_request_config();

    const data = fetch(url, config).then((response) => {
      if (response.status === 401) {
        throw new Error("Invalid token");
      }
      return response.json();
    });

    return { data };
  };
}

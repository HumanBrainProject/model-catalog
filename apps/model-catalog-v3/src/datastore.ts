import { baseUrl } from "./globals";

function get_request_config() {
  return {};
}

export function getModelLoader() {
  return async () => {
    const url = baseUrl + "/models/?size=10";
    const config = get_request_config();

    const response = await fetch(url, config);
    if (response.status === 401) {
      throw new Error("Invalid token");
    }
    const models = await response.json();
    console.log(models);

    return { data: models };
  };
}

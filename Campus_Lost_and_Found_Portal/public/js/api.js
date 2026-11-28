const API_URL = "/api";

export async function sendRequest(url, method = "GET", data = null) {
  const options = {
    method: method,
    headers: { "Content-Type": "application/json" },
    credentials: "same-origin"
  };

  if (data !== null) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(API_URL + url, options);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

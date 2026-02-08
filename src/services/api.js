const BASE_URL = "http://localhost:8084";

export const healthCheck = async () => {
  const response = await fetch(`${BASE_URL}/health`);
  return response.text();
};

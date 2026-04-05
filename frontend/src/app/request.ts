const BASE_URL = "http://localhost:3001";

export const request = async (url: string, options?: RequestInit) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request error");
  }

  return data;
};

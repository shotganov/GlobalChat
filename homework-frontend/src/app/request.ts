const BASE_URL = "http://localhost:3001"

export const request = async (url: string, options?: RequestInit) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    ...options,
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error("Error: " + data.message || "Request error")
  }

  return data
}

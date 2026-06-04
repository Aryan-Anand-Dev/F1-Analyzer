import API_BASE_URL from "./apiBase";

export async function getRaces(season) {
  const response = await fetch(
    `${API_BASE_URL}/api/races?season=${season}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch races");
  }

  return response.json();
}

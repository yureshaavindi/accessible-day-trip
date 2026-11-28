import { destinations } from './data';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  if (!response.ok) throw new Error(`API request failed (${response.status})`);
  return response.json();
}

export async function getDestinations() {
  if (import.meta.env.VITE_USE_MOCKS === 'false') return request('/destinations');
  // Development fallback only: replace with the API response when the backend is available.
  await new Promise((resolve) => setTimeout(resolve, 450));
  return destinations;
}

export async function getRecommendations(preferences) {
  if (import.meta.env.VITE_USE_MOCKS === 'false') {
    return request('/recommendations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(preferences) });
  }
  await new Promise((resolve) => setTimeout(resolve, 650));
  const weights = { nature: ['udawalawe', 'horton-plains'], culture: ['galle-fort', 'kandy-lake'], coast: ['negombo-lagoon', 'galle-fort'] };
  const preferred = weights[preferences.interest] || [];
  return [...destinations].sort((a, b) => (preferred.includes(b.id) ? 1 : 0) - (preferred.includes(a.id) ? 1 : 0)).slice(0, 3).map((destination, index) => ({ ...destination, score: 96 - index * 6 }));
}

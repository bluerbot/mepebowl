export const mepeModelDirectory = '/game/models/';
const mepeModelUrl = `${mepeModelDirectory}mepe-bowling.glb?v=d67dfb6919f1`;

export async function fetchMepeModel(priority = 'auto') {
  const response = await fetch(mepeModelUrl, { cache: 'force-cache', priority });
  if (!response.ok) {
    throw new Error(`Mepe model request failed (${response.status})`);
  }
  return response.arrayBuffer();
}

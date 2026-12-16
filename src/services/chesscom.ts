export type ChessComGame = {
  url: string;
  pgn: string;
  timeControl: string;
  endTime: number;
  rated: boolean;
  rules: string;
  white: { username: string; rating: number; result: string };
  black: { username: string; rating: number; result: string };
};

export async function fetchChessComGames(username: string, signal?: AbortSignal): Promise<ChessComGame[]> {
  const clean = encodeURIComponent(username.trim().toLowerCase());
  if (!clean) throw new Error('Enter a Chess.com username');

  const profile = await fetch(`https://api.chess.com/pub/player/${clean}`, { signal });
  if (!profile.ok) throw new Error(profile.status === 404 ? 'Chess.com player not found' : 'Chess.com is unavailable');
  const archivesResponse = await fetch(`https://api.chess.com/pub/player/${clean}/games/archives`, { signal });
  if (!archivesResponse.ok) throw new Error('Could not retrieve the published game archive list');
  const archives = await archivesResponse.json() as { archives?: string[] };
  if (!archives.archives?.length) return [];

  const responses = await Promise.all(archives.archives.map(async (archiveUrl) => {
    const response = await fetch(archiveUrl, { signal });
    if (!response.ok) throw new Error('Could not retrieve a month of published games');
    const body = await response.json();
    return (body.games ?? []) as ChessComGame[];
  }));

  return responses.flat().sort((a, b) => b.endTime - a.endTime);
}

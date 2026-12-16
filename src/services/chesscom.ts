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

  const now = new Date();
  const months = [
    [now.getUTCFullYear(), now.getUTCMonth() + 1],
  ];
  for (let i = 1; i < 3; i += 1) {
    const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
    months.push([date.getUTCFullYear(), date.getUTCMonth() + 1]);
  }

  const responses = await Promise.all(months.map(async ([year, month]) => {
    const monthValue = String(month).padStart(2, '0');
    const response = await fetch(`https://api.chess.com/pub/player/${clean}/games/${year}/${monthValue}`, { signal });
    if (response.status === 404) return [] as ChessComGame[];
    if (!response.ok) throw new Error('Could not retrieve the player game history');
    const body = await response.json();
    return (body.games ?? []) as ChessComGame[];
  }));

  return responses.flat().sort((a, b) => b.endTime - a.endTime);
}

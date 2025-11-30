export async function GET() {
  const leaderboard = [
    {
      rank: 1,
      model: {
        id: 1,
        name: "GPT-4 Turbo",
        provider: "OpenAI",
        rating: 1245,
        winRate: 72,
      },
      change: 2,
    },
    {
      rank: 2,
      model: {
        id: 2,
        name: "Claude 3.5 Sonnet",
        provider: "Anthropic",
        rating: 1180,
        winRate: 68,
      },
      change: -1,
    },
    {
      rank: 3,
      model: {
        id: 3,
        name: "Gemini Ultra",
        provider: "Google",
        rating: 1120,
        winRate: 65,
      },
      change: 0,
    },
    {
      rank: 4,
      model: {
        id: 4,
        name: "LLaMA 3 70B",
        provider: "Meta",
        rating: 1080,
        winRate: 62,
      },
      change: 1,
    },
  ];

  return new Response(JSON.stringify(leaderboard), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

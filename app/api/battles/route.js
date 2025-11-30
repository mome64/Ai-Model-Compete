export async function GET() {
  const battles = [
    {
      id: 1,
      model1: { id: 1, name: "GPT-4 Turbo" },
      model2: { id: 2, name: "Claude 3.5 Sonnet" },
      winner: { id: 1, name: "GPT-4 Turbo" },
      prompt: "Explain quantum computing in simple terms",
      scores: {
        model1: 8.7,
        model2: 8.2,
      },
      date: "2023-06-15T14:30:00Z",
    },
    {
      id: 2,
      model1: { id: 3, name: "Gemini Ultra" },
      model2: { id: 4, name: "LLaMA 3 70B" },
      winner: { id: 3, name: "Gemini Ultra" },
      prompt: "Write a poem about artificial intelligence",
      scores: {
        model1: 9.2,
        model2: 7.8,
      },
      date: "2023-06-14T10:15:00Z",
    },
    {
      id: 3,
      model1: { id: 1, name: "GPT-4 Turbo" },
      model2: { id: 3, name: "Gemini Ultra" },
      winner: { id: 1, name: "GPT-4 Turbo" },
      prompt: "Solve this optimization problem",
      scores: {
        model1: 8.9,
        model2: 8.1,
      },
      date: "2023-06-12T16:45:00Z",
    },
  ];

  return new Response(JSON.stringify(battles), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function POST(request) {
  const battle = await request.json();

  // In a real application, you would save this to a database
  // For now, we'll just return the same data with an ID
  const newBattle = {
    id: Date.now(),
    ...battle,
    date: new Date().toISOString(),
  };

  return new Response(JSON.stringify(newBattle), {
    status: 201,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function GET() {
  const models = [
    {
      id: 1,
      name: "GPT-4 Turbo",
      provider: "OpenAI",
      status: "ready",
      rating: 1245,
      winRate: 72,
      capabilities: [
        { type: "reasoning", name: "Logical Reasoning" },
        { type: "speed", name: "Fast Response" },
        { type: "multilingual", name: "Multilingual" },
      ],
      parameters: "1.76T",
      contextWindow: "128K",
      strengths: ["Creative writing", "Complex reasoning", "Code generation"],
    },
    {
      id: 2,
      name: "Claude 3.5 Sonnet",
      provider: "Anthropic",
      status: "ready",
      rating: 1180,
      winRate: 68,
      capabilities: [
        { type: "reasoning", name: "Analytical Thinking" },
        { type: "safety", name: "Constitutional AI" },
        { type: "transparency", name: "Chain of Thought" },
      ],
      parameters: "Unknown",
      contextWindow: "200K",
      strengths: ["Ethical reasoning", "Document analysis", "Long context"],
    },
    {
      id: 3,
      name: "Gemini Ultra",
      provider: "Google",
      status: "ready",
      rating: 1120,
      winRate: 65,
      capabilities: [
        { type: "reasoning", name: "Multimodal Reasoning" },
        { type: "speed", name: "Parallel Processing" },
        { type: "multilingual", name: "100+ Languages" },
      ],
      parameters: "Unknown",
      contextWindow: "32K",
      strengths: [
        "Multimodal tasks",
        "Code debugging",
        "Mathematical reasoning",
      ],
    },
    {
      id: 4,
      name: "LLaMA 3 70B",
      provider: "Meta",
      status: "ready",
      rating: 1080,
      winRate: 62,
      capabilities: [
        { type: "reasoning", name: "Open Source" },
        { type: "privacy", name: "Local Deployment" },
        { type: "transparency", name: "Auditable" },
      ],
      parameters: "70B",
      contextWindow: "8K",
      strengths: ["Open source", "Customizable", "Research applications"],
    },
  ];

  return new Response(JSON.stringify(models), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

export async function GET() {
  const prompts = [
    {
      id: 1,
      title: "Creative Story Generator",
      category: "creative",
      difficulty: "Medium",
      description:
        "Generate a science fiction story about time travel with unexpected twists.",
      tags: ["storytelling", "sci-fi", "creativity"],
      estimatedTime: "2 min",
    },
    {
      id: 2,
      title: "Python Algorithm Challenge",
      category: "coding",
      difficulty: "Hard",
      description:
        "Write a Python function to solve the traveling salesman problem using dynamic programming.",
      tags: ["algorithm", "optimization", "python"],
      estimatedTime: "5 min",
    },
    {
      id: 3,
      title: "Business Report Analysis",
      category: "analysis",
      difficulty: "Medium",
      description:
        "Analyze quarterly sales data and provide actionable insights for growth.",
      tags: ["business", "analytics", "strategy"],
      estimatedTime: "3 min",
    },
    {
      id: 4,
      title: "Poetry Composition",
      category: "creative",
      difficulty: "Easy",
      description:
        "Write a sonnet about artificial intelligence and human consciousness.",
      tags: ["poetry", "literature", "philosophy"],
      estimatedTime: "2 min",
    },
    {
      id: 5,
      title: "JavaScript Debugging",
      category: "coding",
      difficulty: "Medium",
      description:
        "Identify and fix the bug in this React component that causes infinite re-renders.",
      tags: ["debugging", "react", "javascript"],
      estimatedTime: "4 min",
    },
    {
      id: 6,
      title: "Historical Event Analysis",
      category: "analysis",
      difficulty: "Hard",
      description:
        "Compare the causes and effects of the Industrial Revolution in Europe and America.",
      tags: ["history", "comparison", "research"],
      estimatedTime: "6 min",
    },
    {
      id: 7,
      title: "Technical Documentation",
      category: "writing",
      difficulty: "Medium",
      description:
        "Create API documentation for a machine learning model deployment service.",
      tags: ["documentation", "technical", "API"],
      estimatedTime: "4 min",
    },
    {
      id: 8,
      title: "Calculus Problem Solver",
      category: "math",
      difficulty: "Hard",
      description:
        "Solve this multivariable calculus optimization problem with constraints.",
      tags: ["calculus", "mathematics", "optimization"],
      estimatedTime: "5 min",
    },
  ];

  return new Response(JSON.stringify(prompts), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

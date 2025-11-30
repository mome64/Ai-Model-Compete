const mongoose = require("mongoose");
require("dotenv").config();

// Import models
const Model = require("../server/models/Model");
const Prompt = require("../server/models/Prompt");

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI);

const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", async () => {
  console.log("Connected to MongoDB");

  try {
    // Clear existing data
    await Model.deleteMany({});
    await Prompt.deleteMany({});

    console.log("Cleared existing data");

    // Insert sample models
    const sampleModels = [
      {
        name: "GPT-4 Turbo",
        provider: "OpenAI",
        endpoint: "https://api.openai.com/v1/chat/completions",
      },
      {
        name: "Claude 3.5 Sonnet",
        provider: "Anthropic",
        endpoint: "https://api.anthropic.com/v1/messages",
      },
      {
        name: "Gemini Ultra",
        provider: "Google",
        endpoint:
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-ultra:generateContent",
      },
    ];

    // Note: In a real implementation, you would need to add actual API keys
    // For security reasons, we're not including them in this sample script
    for (const modelData of sampleModels) {
      const model = new Model(modelData);
      // In a real implementation, you would encrypt the API key:
      // model.encryptApiKey('YOUR_ACTUAL_API_KEY_HERE');
      // For this sample, we'll just set dummy values:
      model.encryptApiKey("sample-api-key-" + modelData.provider.toLowerCase());
      await model.save();
    }

    console.log("Inserted sample models");

    // Insert sample prompts
    const samplePrompts = [
      {
        text: "Explain the concept of quantum computing in simple terms.",
        category: "Science",
      },
      {
        text: "Write a short story about a robot learning to love.",
        category: "Creative Writing",
      },
      {
        text: "Analyze the impact of climate change on global economies.",
        category: "Analysis",
      },
    ];

    for (const promptData of samplePrompts) {
      const prompt = new Prompt(promptData);
      await prompt.save();
    }

    console.log("Inserted sample prompts");
    console.log("Database initialization complete!");

    // Close connection
    mongoose.connection.close();
  } catch (error) {
    console.error("Error initializing database:", error);
    mongoose.connection.close();
  }
});

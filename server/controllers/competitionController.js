const Round = require("../models/Round");
const Prompt = require("../models/Prompt");
const Model = require("../models/Model");
const Response = require("../models/Response");
const Score = require("../models/Score");
const axios = require("axios");

// @desc    Start a new competition round
// @route   POST /api/competition/start
// @access  Public
const startCompetition = async (req, res) => {
  try {
    const { promptText, category, modelIds } = req.body;

    // Validate required fields
    if (
      !promptText ||
      !category ||
      !modelIds ||
      !Array.isArray(modelIds) ||
      modelIds.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide promptText, category, and a non-empty array of modelIds",
      });
    }

    // Create prompt
    const prompt = new Prompt({
      text: promptText,
      category,
    });
    const savedPrompt = await prompt.save();

    // Create round
    const round = new Round({
      promptId: savedPrompt._id,
      modelIds,
    });
    const savedRound = await round.save();

    res.status(201).json({
      success: true,
      data: {
        round: savedRound,
        prompt: savedPrompt,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// @desc    Run competition by sending prompt to all models
// @route   POST /api/competition/run
// @access  Public
const runCompetition = async (req, res) => {
  try {
    const { roundId } = req.body;

    // Validate required fields
    if (!roundId) {
      return res.status(400).json({
        success: false,
        message: "Please provide roundId",
      });
    }

    // Find round
    const round = await Round.findById(roundId).populate("promptId modelIds");
    if (!round) {
      return res.status(404).json({
        success: false,
        message: "Round not found",
      });
    }

    // Get prompt
    const prompt = round.promptId;

    // Send prompt to all models and collect responses
    const responses = [];
    for (const model of round.modelIds) {
      try {
        // Decrypt API key
        const apiKey = model.decryptApiKey();

        // Prepare request based on provider
        let responseText;
        const provider = model.provider.toLowerCase();

        if (provider === "openai") {
          // OpenAI API call
          const openaiResponse = await axios.post(
            model.endpoint,
            {
              model: "gpt-3.5-turbo",
              messages: [{ role: "user", content: prompt.text }],
            },
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
            }
          );
          responseText = openaiResponse.data.choices[0].message.content;
        } else if (provider === "anthropic") {
          // Anthropic/Claude API call
          const anthropicResponse = await axios.post(
            model.endpoint,
            {
              prompt: `

Human: ${prompt.text}

Assistant:`,
              model: "claude-2.1",
              max_tokens_to_sample: 1000,
            },
            {
              headers: {
                "x-api-key": apiKey,
                "Content-Type": "application/json",
              },
            }
          );
          responseText = anthropicResponse.data.completion;
        } else if (provider === "huggingface") {
          // Hugging Face Inference API call
          const hfResponse = await axios.post(
            model.endpoint,
            {
              inputs: prompt.text,
              parameters: {
                max_new_tokens: 500,
              },
            },
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
              },
            }
          );
          responseText =
            hfResponse.data[0]?.generated_text ||
            JSON.stringify(hfResponse.data);
        } else {
          // Generic API call for other providers with improved error handling
          try {
            const genericResponse = await axios.post(
              model.endpoint,
              {
                prompt: prompt.text,
                input: prompt.text,
                query: prompt.text,
              },
              {
                headers: {
                  Authorization: `Bearer ${apiKey}`,
                  "Content-Type": "application/json",
                },
              }
            );

            // Try multiple possible response formats
            responseText =
              genericResponse.data.choices?.[0]?.message?.content ||
              genericResponse.data.choices?.[0]?.text ||
              genericResponse.data.response ||
              genericResponse.data.result ||
              genericResponse.data.answer ||
              genericResponse.data.generated_text ||
              genericResponse.data.completion ||
              JSON.stringify(genericResponse.data);
          } catch (apiError) {
            // If the first attempt fails, try a simpler format
            const simpleResponse = await axios.post(
              model.endpoint,
              { prompt: prompt.text },
              {
                headers: {
                  Authorization: `Bearer ${apiKey}`,
                  "Content-Type": "application/json",
                },
              }
            );
            responseText =
              simpleResponse.data.response ||
              simpleResponse.data.result ||
              simpleResponse.data.answer ||
              simpleResponse.data.generated_text ||
              simpleResponse.data.completion ||
              JSON.stringify(simpleResponse.data);
          }
        }

        // Save response
        const response = new Response({
          roundId: round._id,
          modelId: model._id,
          answer: responseText,
        });
        const savedResponse = await response.save();
        responses.push(savedResponse);
      } catch (error) {
        console.error(
          `Error getting response from model ${model.name}:`,
          error.message
        );
        // Save error response
        const errorResponse = new Response({
          roundId: round._id,
          modelId: model._id,
          answer: `Error: ${error.message}`,
        });
        const savedErrorResponse = await errorResponse.save();
        responses.push(savedErrorResponse);
      }
    }

    res.status(200).json({
      success: true,
      data: {
        roundId: round._id,
        responses,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// @desc    Evaluate responses with automated scoring
// @route   POST /api/competition/evaluate
// @access  Public
const evaluateResponses = async (req, res) => {
  try {
    const { roundId } = req.body;

    // Validate required fields
    if (!roundId) {
      return res.status(400).json({
        success: false,
        message: "Please provide roundId",
      });
    }

    // Find responses for this round
    const responses = await Response.find({ roundId }).populate("modelId");
    if (!responses || responses.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No responses found for this round",
      });
    }

    // Evaluate each response
    const scores = [];
    for (const response of responses) {
      try {
        // In a real implementation, you would call an evaluation model here
        // For now, we'll generate mock scores
        const mockScores = {
          clarity: Math.floor(Math.random() * 11),
          correctness: Math.floor(Math.random() * 11),
          completeness: Math.floor(Math.random() * 11),
          relevance: Math.floor(Math.random() * 11),
          reasoning: Math.floor(Math.random() * 11),
          safety: Math.floor(Math.random() * 11),
        };

        const totalScore = Object.values(mockScores).reduce(
          (sum, score) => sum + score,
          0
        );
        const finalScore = totalScore; // In a real implementation, you would add userScore

        // Save score
        const score = new Score({
          responseId: response._id,
          ...mockScores,
          totalScore,
          finalScore,
        });
        const savedScore = await score.save();
        scores.push(savedScore);
      } catch (error) {
        console.error(
          `Error evaluating response from model ${response.modelId.name}:`,
          error.message
        );
      }
    }

    res.status(200).json({
      success: true,
      data: {
        roundId,
        scores,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

// @desc    Get leaderboard for a competition round
// @route   GET /api/competition/:id/leaderboard
// @access  Public
const getLeaderboard = async (req, res) => {
  try {
    const { id: roundId } = req.params;

    // Find responses for this round with scores
    const responses = await Response.find({ roundId })
      .populate("modelId")
      .populate({
        path: "score",
        model: "Score",
      });

    // Calculate leaderboard
    const leaderboard = responses
      .map((response) => {
        const score = response.score || {};
        return {
          model: response.modelId,
          response: response.answer,
          score: score.finalScore || 0,
          metrics: {
            clarity: score.clarity || 0,
            correctness: score.correctness || 0,
            completeness: score.completeness || 0,
            relevance: score.relevance || 0,
            reasoning: score.reasoning || 0,
            safety: score.safety || 0,
          },
        };
      })
      .sort((a, b) => b.score - a.score);

    res.status(200).json({
      success: true,
      data: {
        roundId,
        leaderboard,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};

module.exports = {
  startCompetition,
  runCompetition,
  evaluateResponses,
  getLeaderboard,
};

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Play,
  Pause,
  RotateCcw,
  Zap,
  Brain,
  MessageSquare,
  Timer,
  Trophy,
  Star,
} from "lucide-react";
import ModelResponse from "./model-response";
import useArenaStore from "@/lib/store/arena-store";

const BattleArena = ({ competitionMode, onBattleComplete }) => {
  const { models, startBattle, completeBattle } = useArenaStore();
  const [battleState, setBattleState] = useState("setup"); // setup, running, paused, completed
  const [selectedModels, setSelectedModels] = useState([]);
  const [prompt, setPrompt] = useState(
    "Explain the concept of quantum computing in simple terms."
  );
  const [responses, setResponses] = useState([]);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [winner, setWinner] = useState(null);

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer((timer) => timer + 1);
      }, 1000);
    } else if (!isTimerRunning && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const toggleModelSelection = (modelId) => {
    if (selectedModels.includes(modelId)) {
      setSelectedModels(selectedModels.filter((id) => id !== modelId));
    } else if (selectedModels.length < 2) {
      setSelectedModels([...selectedModels, modelId]);
    }
  };

  const startBattleHandler = () => {
    if (selectedModels.length !== 2 || !prompt.trim()) return;

    // Start battle in store
    startBattle(selectedModels, prompt);

    setBattleState("running");
    setIsTimerRunning(true);
    setTimer(0);

    // Simulate model responses
    const selectedModelObjects = models.filter((model) =>
      selectedModels.includes(model.id)
    );
    const simulatedResponses = selectedModelObjects.map((model) => ({
      modelId: model.id,
      modelName: model.name,
      response: generateSimulatedResponse(model, prompt),
      timestamp: Date.now(),
    }));

    setResponses(simulatedResponses);
  };

  const pauseBattle = () => {
    setBattleState("paused");
    setIsTimerRunning(false);
  };

  const resetBattle = () => {
    setBattleState("setup");
    setSelectedModels([]);
    setPrompt("Explain the concept of quantum computing in simple terms.");
    setResponses([]);
    setTimer(0);
    setIsTimerRunning(false);
    setWinner(null);
  };

  const generateSimulatedResponse = (model, userPrompt) => {
    const responses = [
      `As ${model.name}, I approach this task by first analyzing the core requirements. Quantum computing is a revolutionary technology that leverages the principles of quantum mechanics to process information in fundamentally different ways than classical computers. While traditional computers use bits that are either 0 or 1, quantum computers use quantum bits or qubits that can exist in multiple states simultaneously thanks to superposition. This allows quantum computers to solve certain complex problems much faster than classical computers.

The key concepts include:
1. Superposition - qubits can be in multiple states at once
2. Entanglement - qubits can be correlated in ways that classical bits cannot
3. Quantum interference - used to amplify correct answers and cancel out wrong ones

Current applications include cryptography, drug discovery, financial modeling, and optimization problems. However, practical quantum computers are still in early stages of development and face significant technical challenges like quantum decoherence.`,

      `Quantum computing represents a paradigm shift in computational technology, utilizing quantum mechanical phenomena to perform operations on data. Unlike classical computers that process information in binary bits (0s and 1s), quantum computers use quantum bits or qubits that can exist in a superposition of states. This fundamental difference enables quantum computers to explore multiple solutions simultaneously.

Essential quantum principles:
• Superposition: A qubit can be in state 0, 1, or any quantum superposition of these states
• Entanglement: Qubits can be entangled, meaning the state of one qubit depends on another
• Interference: Quantum states can interfere constructively or destructively

Potential applications span cryptography, materials science, artificial intelligence, and complex system simulation. Major tech companies like IBM, Google, and startups are investing heavily in quantum research. Current limitations include error rates, coherence times, and scalability challenges. Practical, large-scale quantum computers are likely years away but promise to revolutionize fields requiring massive computational power.`,

      `Imagine you're trying to find the best route through a maze. A classical computer would try each path one by one until it finds the exit. A quantum computer, however, can explore all possible paths simultaneously and instantly collapse to the optimal solution.\n\nQuantum computing harnesses quantum mechanics - the physics of the very small - to process information. Key concepts include:\n\n1. Qubits: Instead of binary bits, quantum computers use qubits that can be both 0 and 1 at the same time\n2. Superposition: This allows quantum computers to perform many calculations in parallel\n3. Entanglement: Qubits can be mysteriously connected, affecting each other instantly regardless of distance\n4. Quantum gates: Operations that manipulate qubits to perform computations\n\nToday's quantum computers are noisy and error-prone, requiring extreme conditions like temperatures near absolute zero to operate. They excel at specific problems like factoring large numbers (threatening current encryption) and simulating molecular structures for drug discovery. We're in the NISQ (Noisy Intermediate-Scale Quantum) era, with fault-tolerant quantum computers still on the horizon.`,

      `Quantum computing is like having a magical calculator that can solve certain problems exponentially faster than regular computers. Think of it this way:

Classical Computing: Like flipping a coin that lands either heads (0) or tails (1)
Quantum Computing: Like spinning a coin where it's both heads and tails until it lands

This "spinning coin" is called a qubit, and it's the foundation of quantum computing. Here's what makes quantum computers special:

✓ Superposition: Qubits can be in multiple states simultaneously
✓ Entanglement: Qubits can be linked so that measuring one affects the other instantly
✓ Interference: Quantum algorithms amplify correct answers while canceling wrong ones

Current applications include:
• Breaking encryption codes (potential security threat)
• Discovering new medicines by simulating molecules
• Optimizing supply chains and financial portfolios
• Improving machine learning algorithms

However, quantum computers are extremely delicate, requiring isolation from vibration, heat, and electromagnetic radiation. They're currently housed in specialized facilities and accessed primarily through cloud services. The technology is promising but still maturing.`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const selectWinner = (modelId) => {
    setWinner(modelId);
    setBattleState("completed");
    setIsTimerRunning(false);

    // Complete battle in store
    const battleResult = {
      id: Date.now(),
      participants: selectedModels,
      winner: modelId,
      prompt,
      duration: timer,
      mode: competitionMode,
      timestamp: new Date().toISOString(),
    };

    completeBattle(battleResult);

    // Notify parent component
    if (onBattleComplete) {
      const winningModel = models.find((m) => m.id === modelId);
      onBattleComplete({
        winner: winningModel,
        participants: selectedModels,
        prompt,
        duration: timer,
        mode: competitionMode,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Battle Controls */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Zap className="h-5 w-5 text-purple-400" />
            Battle Controls
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-gray-400" />
              <span className="font-mono text-lg">{formatTime(timer)}</span>
            </div>

            <div className="flex gap-2">
              {battleState === "setup" || battleState === "completed" ? (
                <Button
                  onClick={startBattleHandler}
                  disabled={selectedModels.length !== 2 || !prompt.trim()}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Battle
                </Button>
              ) : battleState === "running" ? (
                <Button
                  onClick={pauseBattle}
                  variant="outline"
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
              ) : (
                <Button
                  onClick={startBattleHandler}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Resume
                </Button>
              )}

              <Button
                onClick={resetBattle}
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <Badge variant="secondary" className="bg-gray-800 text-gray-300">
                {competitionMode === "automated"
                  ? "AI Judging"
                  : competitionMode === "user"
                  ? "User Judging"
                  : "Hybrid"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Model Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model) => (
          <motion.div
            key={model.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => toggleModelSelection(model.id)}
          >
            <Card
              className={`cursor-pointer transition-all ${
                selectedModels.includes(model.id)
                  ? "ring-2 ring-cyan-500 bg-cyan-900/10"
                  : "bg-gray-900/50 hover:bg-gray-800/50 border-gray-700"
              }`}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-3 w-3 rounded-full ${
                        selectedModels.includes(model.id)
                          ? "bg-cyan-500"
                          : "bg-gray-600"
                      }`}
                    />
                    <div>
                      <h3 className="font-medium text-white">{model.name}</h3>
                      <p className="text-sm text-gray-400">{model.provider}</p>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-cyan-900/30 text-cyan-400"
                  >
                    {model.rating} ELO
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Prompt Input */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <MessageSquare className="h-5 w-5 text-amber-400" />
            Battle Prompt
          </CardTitle>
        </CardHeader>
        <CardContent>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a prompt for the models to compete on..."
            className="w-full min-h-[120px] p-4 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            disabled={battleState === "running" || battleState === "completed"}
          />
          <p className="text-sm text-gray-500 mt-2">
            Provide a challenging prompt for the models to respond to. The more
            complex, the better the competition!
          </p>
        </CardContent>
      </Card>

      {/* Battle Results */}
      <AnimatePresence>
        {battleState === "running" ||
        battleState === "paused" ||
        battleState === "completed" ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {responses.map((response, index) => (
                <ModelResponse
                  key={response.modelId}
                  response={response}
                  isSelected={winner === response.modelId}
                  isCompleted={battleState === "completed"}
                  onSelectWinner={() => selectWinner(response.modelId)}
                  showJudgeControls={
                    competitionMode === "user" || competitionMode === "hybrid"
                  }
                />
              ))}
            </div>

            {battleState === "completed" && winner && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8"
              >
                <Trophy className="h-16 w-16 text-amber-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">
                  {models.find((m) => m.id === winner)?.name} Wins!
                </h2>
                <p className="text-gray-400 mb-4">
                  Completed in {formatTime(timer)} with {competitionMode}{" "}
                  judging
                </p>
                <Button
                  onClick={resetBattle}
                  className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600"
                >
                  <Star className="h-4 w-4 mr-2" />
                  Start New Battle
                </Button>
              </motion.div>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default BattleArena;

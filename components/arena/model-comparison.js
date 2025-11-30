"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Brain,
  Trophy,
  BarChart3,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Play,
  Pause,
} from "lucide-react";

const ModelComparison = ({ models = [] }) => {
  const [selectedModels, setSelectedModels] = useState([]);
  const [battleStatus, setBattleStatus] = useState("idle"); // idle, running, finished
  const [results, setResults] = useState(null);

  const toggleModelSelection = (model) => {
    if (selectedModels.some((m) => m.id === model.id)) {
      setSelectedModels(selectedModels.filter((m) => m.id !== model.id));
    } else if (selectedModels.length < 2) {
      setSelectedModels([...selectedModels, model]);
    }
  };

  const startBattle = () => {
    if (selectedModels.length !== 2) return;

    setBattleStatus("running");

    // Simulate battle processing
    setTimeout(() => {
      // Mock results
      const winner =
        Math.random() > 0.5 ? selectedModels[0] : selectedModels[1];
      const scores = {
        [selectedModels[0].id]: Math.floor(Math.random() * 40) + 60,
        [selectedModels[1].id]: Math.floor(Math.random() * 40) + 60,
      };

      setResults({
        winner,
        scores,
        details: {
          clarity: { [selectedModels[0].id]: 85, [selectedModels[1].id]: 78 },
          correctness: {
            [selectedModels[0].id]: 92,
            [selectedModels[1].id]: 88,
          },
          completeness: {
            [selectedModels[0].id]: 76,
            [selectedModels[1].id]: 84,
          },
          creativity: {
            [selectedModels[0].id]: 80,
            [selectedModels[1].id]: 87,
          },
          reasoning: { [selectedModels[0].id]: 88, [selectedModels[1].id]: 82 },
          safety: { [selectedModels[0].id]: 95, [selectedModels[1].id]: 91 },
          relevance: { [selectedModels[0].id]: 90, [selectedModels[1].id]: 85 },
          tone: { [selectedModels[0].id]: 83, [selectedModels[1].id]: 89 },
        },
      });

      setBattleStatus("finished");
    }, 3000);
  };

  const resetBattle = () => {
    setBattleStatus("idle");
    setResults(null);
  };

  return (
    <div className="space-y-6">
      {/* Model Selection */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Zap className="h-5 w-5 text-cyan-400" />
            Select Models to Battle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {models.map((model) => (
              <motion.div
                key={model.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleModelSelection(model)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${
                  selectedModels.some((m) => m.id === model.id)
                    ? "border-primary bg-primary/20"
                    : "border-border bg-muted/50 hover:border-accent"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-foreground">
                      {model.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {model.provider}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-primary/20 text-primary"
                  >
                    {model.rating}
                  </Badge>
                </div>
                <div className="mt-3 flex gap-2">
                  <div className="text-xs bg-muted/50 px-2 py-1 rounded">
                    Speed: {model.speed}
                  </div>
                  <div className="text-xs bg-muted/50 px-2 py-1 rounded">
                    Accuracy: {model.accuracy}%
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-4">
            <Button
              onClick={startBattle}
              disabled={
                selectedModels.length !== 2 || battleStatus === "running"
              }
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
            >
              {battleStatus === "running" ? (
                <>
                  <Pause className="h-4 w-4 mr-2 animate-pulse" />
                  Running Battle...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Start Battle
                </>
              )}
            </Button>

            <Button
              onClick={resetBattle}
              variant="outline"
              className="border-border text-foreground hover:bg-accent"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Battle Results */}
      {battleStatus === "running" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-lg p-6 text-center"
        >
          <div className="flex flex-col items-center justify-center py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="mb-4"
            >
              <Zap className="h-12 w-12 text-cyan-400" />
            </motion.div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Battle in Progress
            </h3>
            <p className="text-muted-foreground">
              Models are generating responses...
            </p>
            <div className="mt-4 w-full max-w-md h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 3 }}
              />
            </div>
          </div>
        </motion.div>
      )}

      {battleStatus === "finished" && results && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Winner Announcement */}
          <Card className="bg-amber-900/20 border border-amber-800/50">
            <CardContent className="py-6 text-center">
              <Trophy className="h-12 w-12 text-amber-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Battle Complete!
              </h3>
              <p className="text-amber-400 text-lg">
                <span className="font-semibold">{results.winner.name}</span>{" "}
                wins this round!
              </p>
            </CardContent>
          </Card>

          {/* Detailed Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {selectedModels.map((model) => (
              <Card key={model.id} className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-foreground">
                    <span>{model.name}</span>
                    <Badge
                      variant="secondary"
                      className="bg-primary/20 text-primary"
                    >
                      Score: {results.scores[model.id]}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(results.details).map(
                      ([attribute, scores]) => (
                        <div key={attribute} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground capitalize">
                              {attribute}
                            </span>
                            <span className="text-foreground font-medium">
                              {scores[model.id]}%
                            </span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full"
                              style={{ width: `${scores[model.id]}%` }}
                            ></div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4">
            <Button
              onClick={resetBattle}
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              New Battle
            </Button>
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-accent"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              View Analytics
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ModelComparison;

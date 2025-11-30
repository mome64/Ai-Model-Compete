"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  History,
  Trophy,
  Users,
  Zap,
  Calendar,
  Clock,
  Filter,
  Eye,
} from "lucide-react";

const MatchHistory = () => {
  const [filter, setFilter] = useState("all");

  const matchHistory = [
    {
      id: 1,
      date: "2023-06-15",
      time: "14:30",
      mode: "automated",
      models: ["GPT-4 Turbo", "Claude 3.5 Sonnet"],
      winner: "GPT-4 Turbo",
      prompt: "Explain quantum computing in simple terms",
      duration: "2m 15s",
      score: 8.7,
    },
    {
      id: 2,
      date: "2023-06-14",
      time: "10:15",
      mode: "user",
      models: ["Gemini Ultra", "LLaMA 3 70B"],
      winner: "Gemini Ultra",
      prompt: "Write a poem about artificial intelligence",
      duration: "1m 45s",
      score: 9.2,
    },
    {
      id: 3,
      date: "2023-06-12",
      time: "16:45",
      mode: "hybrid",
      models: ["GPT-4 Turbo", "Gemini Ultra"],
      winner: "GPT-4 Turbo",
      prompt: "Solve this optimization problem",
      duration: "3m 30s",
      score: 7.9,
    },
    {
      id: 4,
      date: "2023-06-10",
      time: "09:20",
      mode: "automated",
      models: ["Claude 3.5 Sonnet", "LLaMA 3 70B"],
      winner: "Claude 3.5 Sonnet",
      prompt: "Analyze the impact of climate change",
      duration: "4m 10s",
      score: 8.5,
    },
    {
      id: 5,
      date: "2023-06-08",
      time: "13:55",
      mode: "user",
      models: ["GPT-4 Turbo", "LLaMA 3 70B"],
      winner: "GPT-4 Turbo",
      prompt: "Debug this React component",
      duration: "2m 50s",
      score: 9.0,
    },
  ];

  const filteredMatches =
    filter === "all"
      ? matchHistory
      : matchHistory.filter((match) => match.mode === filter);

  const getModeBadge = (mode) => {
    switch (mode) {
      case "automated":
        return (
          <Badge className="bg-cyan-900/30 text-cyan-400">AI Judged</Badge>
        );
      case "user":
        return (
          <Badge className="bg-purple-900/30 text-purple-400">
            User Judged
          </Badge>
        );
      case "hybrid":
        return <Badge className="bg-amber-900/30 text-amber-400">Hybrid</Badge>;
      default:
        return <Badge className="bg-gray-900/30 text-gray-400">Unknown</Badge>;
    }
  };

  const getWinnerBadge = (winner, model) => {
    if (winner === model) {
      return (
        <Badge className="bg-green-900/30 text-green-400 flex items-center gap-1">
          <Trophy className="h-3 w-3" />
          Winner
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="bg-gray-900/30 text-gray-400">
        Participant
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Match History</h2>
          <p className="text-muted-foreground">
            Review past battles and results
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
          className={
            filter === "all"
              ? "bg-primary hover:bg-primary/90"
              : "border-border text-foreground hover:bg-accent"
          }
        >
          All Matches
        </Button>
        <Button
          variant={filter === "automated" ? "default" : "outline"}
          onClick={() => setFilter("automated")}
          className={
            filter === "automated"
              ? "bg-primary hover:bg-primary/90"
              : "border-border text-foreground hover:bg-accent"
          }
        >
          AI Judged
        </Button>
        <Button
          variant={filter === "user" ? "default" : "outline"}
          onClick={() => setFilter("user")}
          className={
            filter === "user"
              ? "bg-purple-600 hover:bg-purple-700"
              : "border-border text-foreground hover:bg-accent"
          }
        >
          User Judged
        </Button>
        <Button
          variant={filter === "hybrid" ? "default" : "outline"}
          onClick={() => setFilter("hybrid")}
          className={
            filter === "hybrid"
              ? "bg-amber-600 hover:bg-amber-700"
              : "border-border text-foreground hover:bg-accent"
          }
        >
          Hybrid
        </Button>
      </div>

      {/* Match History List */}
      <div className="space-y-4">
        {filteredMatches.map((match, index) => (
          <motion.div
            key={match.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="bg-card border-border">
              <CardContent className="p-0">
                <div className="p-4 border-b border-border">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-muted">
                        <Calendar className="h-5 w-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">
                          {match.date}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {match.time}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {getModeBadge(match.mode)}
                      <Badge className="bg-muted text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {match.duration}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="mb-4">
                    <h4 className="font-medium text-foreground mb-2">
                      "{match.prompt}"
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap className="h-4 w-4" />
                      <span>Final Score: {match.score}/10</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-4">
                    {match.models.map((model, modelIndex) => (
                      <div key={modelIndex} className="flex items-center gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-foreground">{model}</span>
                          {getWinnerBadge(match.winner, model)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <Button
                      variant="outline"
                      className="border-border text-foreground hover:bg-accent"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredMatches.length === 0 && (
        <div className="text-center py-12">
          <History className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-medium text-foreground mb-2">
            No matches found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default MatchHistory;

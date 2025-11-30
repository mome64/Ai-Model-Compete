"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trophy, Zap, Crown, Play, Pause, RotateCcw } from "lucide-react";

const TournamentBracket = () => {
  const [tournamentStage, setTournamentStage] = useState("quarterfinals"); // quarterfinals, semifinals, finals

  // Sample models for the tournament
  const models = [
    { id: 1, name: "GPT-4 Turbo", provider: "OpenAI", rating: 1245 },
    { id: 2, name: "Claude 3.5 Sonnet", provider: "Anthropic", rating: 1180 },
    { id: 3, name: "Gemini Ultra", provider: "Google", rating: 1120 },
    { id: 4, name: "LLaMA 3 70B", provider: "Meta", rating: 1080 },
    { id: 5, name: "PaLM 2", provider: "Google", rating: 1050 },
    { id: 6, name: "Claude 3 Opus", provider: "Anthropic", rating: 1150 },
    { id: 7, name: "GPT-3.5 Turbo", provider: "OpenAI", rating: 980 },
    { id: 8, name: "Mistral Large", provider: "Mistral AI", rating: 1020 },
  ];

  // Tournament bracket structure
  const bracketData = {
    quarterfinals: [
      {
        id: 1,
        match: "QF1",
        model1: models[0],
        model2: models[7],
        winner: null,
        status: "completed",
      },
      {
        id: 2,
        match: "QF2",
        model1: models[1],
        model2: models[6],
        winner: null,
        status: "completed",
      },
      {
        id: 3,
        match: "QF3",
        model1: models[2],
        model2: models[5],
        winner: null,
        status: "completed",
      },
      {
        id: 4,
        match: "QF4",
        model1: models[3],
        model2: models[4],
        winner: null,
        status: "scheduled",
      },
    ],
    semifinals: [
      {
        id: 5,
        match: "SF1",
        model1: null,
        model2: null,
        winner: null,
        status: "pending",
      },
      {
        id: 6,
        match: "SF2",
        model1: null,
        model2: null,
        winner: null,
        status: "pending",
      },
    ],
    finals: [
      {
        id: 7,
        match: "Final",
        model1: null,
        model2: null,
        winner: null,
        status: "pending",
      },
    ],
  };

  const getMatchStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "border-green-500/50";
      case "in-progress":
        return "border-amber-500/50";
      case "scheduled":
        return "border-gray-700";
      default:
        return "border-gray-700";
    }
  };

  const handleStartMatch = (matchId) => {
    console.log(`Starting match ${matchId}`);
  };

  const renderMatch = (match) => (
    <motion.div
      key={match.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-4"
    >
      <Card
        className={`bg-gradient-to-br from-gray-900 to-black border ${getMatchStatusColor(
          match.status
        )}`}
      >
        <CardContent className="p-4">
          <div className="flex justify-between items-center mb-3">
            <Badge variant="secondary" className="bg-gray-800 text-gray-300">
              {match.match}
            </Badge>
            <Badge
              variant="secondary"
              className={
                match.status === "completed"
                  ? "bg-green-900/30 text-green-400"
                  : match.status === "in-progress"
                  ? "bg-amber-900/30 text-amber-400"
                  : "bg-gray-900/30 text-gray-400"
              }
            >
              {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
            </Badge>
          </div>

          <div className="space-y-3">
            {/* Model 1 */}
            <div className="flex items-center justify-between p-2 rounded bg-gray-800/30">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-cyan-500"></div>
                <span className="text-white">
                  {match.model1?.name || "TBD"}
                </span>
              </div>
              {match.winner?.id === match.model1?.id && (
                <Crown className="h-4 w-4 text-amber-400" />
              )}
            </div>

            {/* VS Divider */}
            <div className="flex items-center justify-center">
              <div className="h-px flex-1 bg-gray-700"></div>
              <span className="px-2 text-gray-500 text-sm">VS</span>
              <div className="h-px flex-1 bg-gray-700"></div>
            </div>

            {/* Model 2 */}
            <div className="flex items-center justify-between p-2 rounded bg-gray-800/30">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-purple-500"></div>
                <span className="text-white">
                  {match.model2?.name || "TBD"}
                </span>
              </div>
              {match.winner?.id === match.model2?.id && (
                <Crown className="h-4 w-4 text-amber-400" />
              )}
            </div>
          </div>

          {match.status !== "completed" && (
            <div className="mt-4 flex gap-2">
              <Button
                size="sm"
                className="flex-1 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600"
                onClick={() => handleStartMatch(match.id)}
              >
                <Play className="h-4 w-4 mr-1" />
                Start
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-gray-700 text-gray-300 hover:bg-gray-800"
              >
                <Pause className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Tournament Bracket</h2>
          <p className="text-gray-400">8-model elimination tournament</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={
              tournamentStage === "quarterfinals" ? "default" : "outline"
            }
            onClick={() => setTournamentStage("quarterfinals")}
            className={
              tournamentStage === "quarterfinals"
                ? "bg-cyan-600 hover:bg-cyan-700"
                : "border-gray-700 text-gray-300 hover:bg-gray-800"
            }
          >
            Quarterfinals
          </Button>
          <Button
            variant={tournamentStage === "semifinals" ? "default" : "outline"}
            onClick={() => setTournamentStage("semifinals")}
            className={
              tournamentStage === "semifinals"
                ? "bg-amber-600 hover:bg-amber-700"
                : "border-gray-700 text-gray-300 hover:bg-gray-800"
            }
          >
            Semifinals
          </Button>
          <Button
            variant={tournamentStage === "finals" ? "default" : "outline"}
            onClick={() => setTournamentStage("finals")}
            className={
              tournamentStage === "finals"
                ? "bg-purple-600 hover:bg-purple-700"
                : "border-gray-700 text-gray-300 hover:bg-gray-800"
            }
          >
            Finals
          </Button>
        </div>
      </div>

      {/* Bracket Visualization */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {tournamentStage === "quarterfinals" && (
          <>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5 text-cyan-400" />
                Quarterfinals
              </h3>
              {bracketData.quarterfinals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                Semifinals
              </h3>
              {bracketData.semifinals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Crown className="h-5 w-5 text-purple-400" />
                Finals
              </h3>
              {bracketData.finals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4">Champion</h3>
              <Card className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 h-full flex items-center justify-center">
                <CardContent className="p-6 text-center">
                  <Trophy className="h-12 w-12 text-amber-400 mx-auto mb-3" />
                  <p className="text-gray-500">TBD</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {tournamentStage === "semifinals" && (
          <>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                Semifinals
              </h3>
              {bracketData.semifinals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Crown className="h-5 w-5 text-purple-400" />
                Finals
              </h3>
              {bracketData.finals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4">Champion</h3>
              <Card className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 h-full flex items-center justify-center">
                <CardContent className="p-6 text-center">
                  <Trophy className="h-12 w-12 text-amber-400 mx-auto mb-3" />
                  <p className="text-gray-500">TBD</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {tournamentStage === "finals" && (
          <>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
                <Crown className="h-5 w-5 text-purple-400" />
                Finals
              </h3>
              {bracketData.finals.map(renderMatch)}
            </div>
            <div className="md:col-span-1">
              <h3 className="text-lg font-medium text-white mb-4">Champion</h3>
              <Card className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 h-full flex items-center justify-center">
                <CardContent className="p-6 text-center">
                  <Trophy className="h-12 w-12 text-amber-400 mx-auto mb-3" />
                  <p className="text-gray-500">TBD</p>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>

      {/* Tournament Info */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-900/30">
                <Zap className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Total Matches</p>
                <p className="text-white text-xl font-bold">7</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-900/30">
                <Trophy className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Participants</p>
                <p className="text-white text-xl font-bold">8</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-900/30">
                <Crown className="h-6 w-6 text-purple-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Current Stage</p>
                <p className="text-white text-xl font-bold capitalize">
                  {tournamentStage}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TournamentBracket;

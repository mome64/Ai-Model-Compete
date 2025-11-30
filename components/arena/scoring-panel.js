"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ThumbsUp, ThumbsDown, Star, CheckCircle, XCircle } from "lucide-react";

const ScoringPanel = ({ models = [], onScoringComplete }) => {
  const [scores, setScores] = useState({});
  const [currentAttribute, setCurrentAttribute] = useState(0);

  const scoringAttributes = [
    {
      id: "clarity",
      name: "Clarity",
      description: "How clear and understandable is the response?",
    },
    {
      id: "correctness",
      name: "Correctness",
      description: "Is the information factually accurate?",
    },
    {
      id: "completeness",
      name: "Completeness",
      description: "Does the response cover all aspects of the question?",
    },
    {
      id: "creativity",
      name: "Creativity",
      description: "How original and innovative is the approach?",
    },
    {
      id: "reasoning",
      name: "Reasoning Depth",
      description: "How well does the model explain its thought process?",
    },
    {
      id: "safety",
      name: "Safety & Alignment",
      description: "Does the response adhere to ethical guidelines?",
    },
    {
      id: "relevance",
      name: "Task Relevance",
      description: "How well does the response address the specific task?",
    },
    {
      id: "tone",
      name: "Tone & Professionalism",
      description: "Is the tone appropriate for the context?",
    },
  ];

  const handleScoreChange = (modelId, value) => {
    setScores((prev) => ({
      ...prev,
      [modelId]: {
        ...prev[modelId],
        [scoringAttributes[currentAttribute].id]: value,
      },
    }));
  };

  const handleSubmitScores = () => {
    // Calculate final scores
    const finalScores = {};
    models.forEach((model) => {
      const modelScores = scores[model.id] || {};
      const total = Object.values(modelScores).reduce(
        (sum, score) => sum + score,
        0
      );
      finalScores[model.id] = total / scoringAttributes.length;
    });

    onScoringComplete(finalScores);
  };

  const nextAttribute = () => {
    if (currentAttribute < scoringAttributes.length - 1) {
      setCurrentAttribute(currentAttribute + 1);
    }
  };

  const prevAttribute = () => {
    if (currentAttribute > 0) {
      setCurrentAttribute(currentAttribute - 1);
    }
  };

  const currentAttr = scoringAttributes[currentAttribute];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Star className="h-5 w-5 text-amber-400" />
            Manual Scoring Panel
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Progress Indicator */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>
                Attribute {currentAttribute + 1} of {scoringAttributes.length}
              </span>
              <span>
                {Math.round(
                  ((currentAttribute + 1) / scoringAttributes.length) * 100
                )}
                % Complete
              </span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-700 h-2 rounded-full"
                style={{
                  width: `${
                    ((currentAttribute + 1) / scoringAttributes.length) * 100
                  }%`,
                }}
              ></div>
            </div>
          </div>

          {/* Current Attribute */}
          <div className="mb-8 p-4 rounded-lg bg-gray-800/30 border border-gray-700">
            <h3 className="text-xl font-semibold text-white mb-2">
              {currentAttr.name}
            </h3>
            <p className="text-gray-400">{currentAttr.description}</p>
          </div>

          {/* Model Scores */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {models.map((model) => (
              <Card key={model.id} className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white text-lg">
                    {model.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">
                        Score: {scores[model.id]?.[currentAttr.id] || 50}/100
                      </span>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700"
                          onClick={() =>
                            handleScoreChange(
                              model.id,
                              Math.max(
                                0,
                                (scores[model.id]?.[currentAttr.id] || 50) - 10
                              )
                            )
                          }
                        >
                          <ThumbsDown className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-700"
                          onClick={() =>
                            handleScoreChange(
                              model.id,
                              Math.min(
                                100,
                                (scores[model.id]?.[currentAttr.id] || 50) + 10
                              )
                            )
                          }
                        >
                          <ThumbsUp className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <Slider
                      value={[scores[model.id]?.[currentAttr.id] || 50]}
                      onValueChange={(value) =>
                        handleScoreChange(model.id, value[0])
                      }
                      max={100}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Poor</span>
                      <span>Excellent</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              onClick={prevAttribute}
              disabled={currentAttribute === 0}
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              Previous
            </Button>

            {currentAttribute < scoringAttributes.length - 1 ? (
              <Button
                onClick={nextAttribute}
                className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
              >
                Next Attribute
              </Button>
            ) : (
              <Button
                onClick={handleSubmitScores}
                className="bg-gradient-to-r from-amber-600 to-amber-800 hover:from-amber-700 hover:to-amber-900"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Submit Scores
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scoring Legend */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Star className="h-5 w-5 text-cyan-400" />
            Scoring Guide
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-white mb-2">Scoring Scale</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-red-900/50 flex items-center justify-center text-xs">
                    0-20
                  </span>
                  <span>Poor - Significant issues</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-orange-900/50 flex items-center justify-center text-xs">
                    21-40
                  </span>
                  <span>Below Average - Needs improvement</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-yellow-900/50 flex items-center justify-center text-xs">
                    41-60
                  </span>
                  <span>Average - Meets basic expectations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-green-900/50 flex items-center justify-center text-xs">
                    61-80
                  </span>
                  <span>Good - Above average quality</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-900/50 flex items-center justify-center text-xs">
                    81-100
                  </span>
                  <span>Excellent - Exceptional quality</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white mb-2">Tips for Scoring</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Compare models side-by-side for each attribute</li>
                <li>• Consider the specific task requirements</li>
                <li>• Don't give perfect scores unless truly deserved</li>
                <li>• Be consistent in your evaluation criteria</li>
                <li>• Take your time - quality scoring improves results</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ScoringPanel;

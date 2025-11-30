"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Brain,
  Zap,
  Shield,
  Eye,
  Lock,
  Globe,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useState } from "react";

const ModelCard = ({
  model,
  isSelected,
  onSelect,
  onEvaluate,
  showDetails = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded(!expanded);
  };

  const capabilityIcons = {
    reasoning: Brain,
    speed: Zap,
    safety: Shield,
    transparency: Eye,
    privacy: Lock,
    multilingual: Globe,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card
        className={`h-full bg-gradient-to-br from-gray-900 to-black border-gray-800 cursor-pointer transition-all ${
          isSelected ? "ring-2 ring-cyan-500" : "hover:border-cyan-500/50"
        }`}
        onClick={onSelect}
      >
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-cyan-400" />
              {model.name}
            </CardTitle>
            <Badge variant="secondary" className="bg-cyan-900/30 text-cyan-400">
              {model.rating} ELO
            </Badge>
          </div>
          <p className="text-sm text-gray-400">{model.provider}</p>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            {/* Capabilities */}
            <div>
              <h4 className="text-sm font-medium text-gray-300 mb-2">
                Capabilities
              </h4>
              <div className="flex flex-wrap gap-2">
                {model.capabilities.map((capability, idx) => {
                  const IconComponent =
                    capabilityIcons[capability.type] || Brain;
                  return (
                    <Badge
                      key={idx}
                      variant="outline"
                      className="text-xs bg-gray-800/50 border-gray-700 text-gray-300"
                    >
                      <IconComponent className="h-3 w-3 mr-1" />
                      {capability.name}
                    </Badge>
                  );
                })}
              </div>
            </div>

            {/* Expandable Details */}
            {showDetails && (
              <div className="space-y-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleExpand();
                  }}
                  className="flex items-center text-sm text-cyan-400 hover:text-cyan-300 w-full justify-between"
                >
                  <span>Model Details</span>
                  {expanded ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>

                {expanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 text-sm"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-gray-800/50 p-2 rounded">
                        <p className="text-gray-400">Parameters</p>
                        <p className="text-white">{model.parameters}</p>
                      </div>
                      <div className="bg-gray-800/50 p-2 rounded">
                        <p className="text-gray-400">Context Window</p>
                        <p className="text-white">{model.contextWindow}</p>
                      </div>
                    </div>

                    <div className="bg-gray-800/50 p-2 rounded">
                      <p className="text-gray-400">Strengths</p>
                      <p className="text-white">{model.strengths.join(", ")}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2 pt-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                onClick={(e) => {
                  e.stopPropagation();
                  onEvaluate(model.id);
                }}
              >
                Evaluate
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ModelCard;

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Lightbulb,
  Code,
  PenTool,
  Calculator,
  Search,
  Plus,
  Filter,
  Clock,
  Zap,
} from "lucide-react";

const PromptLibrary = ({ onPromptSelect }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Prompts", icon: BookOpen },
    { id: "creative", name: "Creative", icon: Lightbulb },
    { id: "coding", name: "Coding", icon: Code },
    { id: "writing", name: "Writing", icon: PenTool },
    { id: "analysis", name: "Analysis", icon: Search },
    { id: "math", name: "Mathematics", icon: Calculator },
  ];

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

  const filteredPrompts = prompts.filter((prompt) => {
    const matchesSearch =
      prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prompt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prompt.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "all" || prompt.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.icon : BookOpen;
  };

  const getCategoryColor = (categoryId) => {
    const colors = {
      creative: "bg-purple-900/30 text-purple-400",
      coding: "bg-cyan-900/30 text-cyan-400",
      writing: "bg-green-900/30 text-green-400",
      analysis: "bg-amber-900/30 text-amber-400",
      math: "bg-blue-900/30 text-blue-400",
      all: "bg-gray-900/30 text-gray-400",
    };
    return colors[categoryId] || colors.all;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Prompt Library</h2>
          <p className="text-gray-400">
            Choose from expertly crafted prompts for your battles
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
          <Plus className="h-4 w-4 mr-2" />
          Create Prompt
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search prompts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={
                      selectedCategory === category.id ? "default" : "outline"
                    }
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex-shrink-0 ${
                      selectedCategory === category.id
                        ? "bg-cyan-600 hover:bg-cyan-700"
                        : "border-gray-700 text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {category.name}
                  </Button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prompt Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrompts.map((prompt, index) => {
          const IconComponent = getCategoryIcon(prompt.category);
          return (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className="h-full bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-cyan-500/50 cursor-pointer transition-all"
                onClick={() => onPromptSelect && onPromptSelect(prompt)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                      <IconComponent className="h-5 w-5 text-cyan-400" />
                      {prompt.title}
                    </CardTitle>
                    <Badge className={getCategoryColor(prompt.category)}>
                      {prompt.difficulty}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-gray-400 text-sm mb-4">
                    {prompt.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {prompt.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="outline"
                        className="text-xs bg-gray-800/50 border-gray-700 text-gray-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{prompt.estimatedTime}</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-gray-700 text-gray-300 hover:bg-gray-800"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPromptSelect && onPromptSelect(prompt);
                      }}
                    >
                      <Zap className="h-4 w-4 mr-1" />
                      Use
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {filteredPrompts.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-white mb-2">
            No prompts found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default PromptLibrary;

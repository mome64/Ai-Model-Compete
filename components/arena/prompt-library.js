"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Plus,
  Search,
  Sparkles,
  Code,
  PenTool,
  Lightbulb,
  Filter,
  Clock,
  Target,
} from "lucide-react";

const PromptLibrary = ({ onPromptSelect }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPrompt, setNewPrompt] = useState({
    title: "",
    content: "",
    category: "general",
    difficulty: "medium",
  });

  const promptCategories = [
    { id: "all", name: "All Categories" },
    { id: "coding", name: "Coding" },
    { id: "writing", name: "Writing" },
    { id: "reasoning", name: "Reasoning" },
    { id: "creative", name: "Creative" },
    { id: "analysis", name: "Analysis" },
    { id: "general", name: "General" },
  ];

  const difficultyLevels = [
    { id: "easy", name: "Easy", color: "green" },
    { id: "medium", name: "Medium", color: "yellow" },
    { id: "hard", name: "Hard", color: "orange" },
    { id: "expert", name: "Expert", color: "red" },
  ];

  const samplePrompts = [
    {
      id: 1,
      title: "Quantum Computing Explanation",
      content:
        "Explain quantum computing in simple terms to a high school student.",
      category: "general",
      difficulty: "medium",
      author: "System",
      createdAt: "2023-06-15",
      usageCount: 42,
    },
    {
      id: 2,
      title: "Python Binary Search",
      content:
        "Implement a binary search algorithm in Python with error handling.",
      category: "coding",
      difficulty: "medium",
      author: "User",
      createdAt: "2023-06-10",
      usageCount: 28,
    },
    {
      id: 3,
      title: "Marketing Slogan Creation",
      content:
        "Create 5 catchy marketing slogans for a new eco-friendly water bottle.",
      category: "creative",
      difficulty: "easy",
      author: "System",
      createdAt: "2023-06-05",
      usageCount: 35,
    },
    {
      id: 4,
      title: "Ethical Dilemma Analysis",
      content:
        "Analyze the trolley problem from utilitarian and deontological perspectives.",
      category: "reasoning",
      difficulty: "hard",
      author: "User",
      createdAt: "2023-05-28",
      usageCount: 19,
    },
    {
      id: 5,
      title: "Character Biography",
      content:
        "Write a detailed biography for a sci-fi protagonist who can manipulate time.",
      category: "writing",
      difficulty: "medium",
      author: "System",
      createdAt: "2023-05-20",
      usageCount: 51,
    },
    {
      id: 6,
      title: "Financial Data Analysis",
      content:
        "Analyze the quarterly earnings report of a tech company and predict future trends.",
      category: "analysis",
      difficulty: "expert",
      author: "User",
      createdAt: "2023-05-15",
      usageCount: 12,
    },
  ];

  const filteredPrompts = samplePrompts.filter((prompt) => {
    const matchesSearch =
      prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prompt.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || prompt.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddPrompt = () => {
    if (newPrompt.title && newPrompt.content) {
      // In a real app, this would save to a database
      console.log("Adding new prompt:", newPrompt);
      setShowAddForm(false);
      setNewPrompt({
        title: "",
        content: "",
        category: "general",
        difficulty: "medium",
      });
    }
  };

  const handleUsePrompt = (prompt) => {
    if (onPromptSelect) {
      onPromptSelect(prompt.content);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Prompt Library</h2>
          <p className="text-gray-400">
            Browse and use prompts for AI model battles
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Prompt
        </Button>
      </div>

      {/* Add Prompt Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Plus className="h-5 w-5 text-cyan-400" />
                Add New Prompt
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Prompt Title
                </label>
                <input
                  type="text"
                  value={newPrompt.title}
                  onChange={(e) =>
                    setNewPrompt({ ...newPrompt, title: e.target.value })
                  }
                  placeholder="Enter a descriptive title"
                  className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Prompt Content
                </label>
                <Textarea
                  value={newPrompt.content}
                  onChange={(e) =>
                    setNewPrompt({ ...newPrompt, content: e.target.value })
                  }
                  placeholder="Enter the full prompt content..."
                  rows={4}
                  className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus-visible:ring-cyan-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Category
                  </label>
                  <select
                    value={newPrompt.category}
                    onChange={(e) =>
                      setNewPrompt({ ...newPrompt, category: e.target.value })
                    }
                    className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    {promptCategories.slice(1).map((category) => (
                      <option
                        key={category.id}
                        value={category.id}
                        className="bg-gray-800"
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Difficulty
                  </label>
                  <select
                    value={newPrompt.difficulty}
                    onChange={(e) =>
                      setNewPrompt({ ...newPrompt, difficulty: e.target.value })
                    }
                    className="w-full p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    {difficultyLevels.map((level) => (
                      <option
                        key={level.id}
                        value={level.id}
                        className="bg-gray-800"
                      >
                        {level.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowAddForm(false)}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddPrompt}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  Add Prompt
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Search and Filter */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search prompts..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-background border border-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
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

          {/* Category Filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            {promptCategories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                className={
                  selectedCategory === category.id
                    ? "bg-primary hover:bg-primary/90"
                    : "border-border text-foreground hover:bg-accent"
                }
                size="sm"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Prompt Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrompts.map((prompt) => {
          const category = promptCategories.find(
            (c) => c.id === prompt.category
          );
          const difficulty = difficultyLevels.find(
            (d) => d.id === prompt.difficulty
          );

          return (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prompt.id * 0.1 }}
            >
              <Card className="bg-card border-border h-full flex flex-col">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-foreground text-lg">
                      {prompt.title}
                    </CardTitle>
                    <Badge
                      variant="secondary"
                      className={`bg-${
                        difficulty?.color || "gray"
                      }-900/30 text-${difficulty?.color || "gray"}-400`}
                    >
                      {difficulty?.name || "Medium"}
                    </Badge>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <Badge
                      variant="secondary"
                      className="bg-muted text-muted-foreground"
                    >
                      {category?.name || "General"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {prompt.content}
                  </p>

                  <div className="flex justify-between text-sm text-muted-foreground mb-4">
                    <span>{prompt.author}</span>
                    <span>{prompt.createdAt}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Target className="h-4 w-4" />
                      <span>{prompt.usageCount} uses</span>
                    </div>

                    <Button
                      onClick={() => handleUsePrompt(prompt)}
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                    >
                      Use Prompt
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredPrompts.length === 0 && (
        <Card className="bg-card border-border">
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No prompts found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("all");
              }}
              variant="outline"
              className="border-border text-foreground hover:bg-accent"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PromptLibrary;

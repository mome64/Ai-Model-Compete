'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Search, 
  Filter,
  Plus,
  Brain,
  Zap,
  Shield
} from 'lucide-react';
import ModelCard from '@/components/arena/model-card';

const ModelsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Sample models data
  const models = [
    { 
      id: 1, 
      name: 'GPT-4 Turbo', 
      provider: 'OpenAI', 
      status: 'ready', 
      rating: 1245,
      winRate: 72,
      category: 'commercial',
      capabilities: [
        { type: 'reasoning', name: 'Logical Reasoning' },
        { type: 'speed', name: 'Fast Response' },
        { type: 'multilingual', name: 'Multilingual' }
      ],
      parameters: '1.76T',
      contextWindow: '128K',
      strengths: ['Creative writing', 'Complex reasoning', 'Code generation']
    },
    { 
      id: 2, 
      name: 'Claude 3.5 Sonnet', 
      provider: 'Anthropic', 
      status: 'ready', 
      rating: 1180,
      winRate: 68,
      category: 'commercial',
      capabilities: [
        { type: 'reasoning', name: 'Analytical Thinking' },
        { type: 'safety', name: 'Constitutional AI' },
        { type: 'transparency', name: 'Chain of Thought' }
      ],
      parameters: 'Unknown',
      contextWindow: '200K',
      strengths: ['Ethical reasoning', 'Document analysis', 'Long context']
    },
    { 
      id: 3, 
      name: 'Gemini Ultra', 
      provider: 'Google', 
      status: 'ready', 
      rating: 1120,
      winRate: 65,
      category: 'commercial',
      capabilities: [
        { type: 'reasoning', name: 'Multimodal Reasoning' },
        { type: 'speed', name: 'Parallel Processing' },
        { type: 'multilingual', name: '100+ Languages' }
      ],
      parameters: 'Unknown',
      contextWindow: '32K',
      strengths: ['Multimodal tasks', 'Code debugging', 'Mathematical reasoning']
    },
    { 
      id: 4, 
      name: 'LLaMA 3 70B', 
      provider: 'Meta', 
      status: 'ready', 
      rating: 1080,
      winRate: 62,
      category: 'open-source',
      capabilities: [
        { type: 'reasoning', name: 'Open Source' },
        { type: 'privacy', name: 'Local Deployment' },
        { type: 'transparency', name: 'Auditable' }
      ],
      parameters: '70B',
      contextWindow: '8K',
      strengths: ['Open source', 'Customizable', 'Research applications']
    },
    { 
      id: 5, 
      name: 'PaLM 2', 
      provider: 'Google', 
      status: 'ready', 
      rating: 1020,
      winRate: 58,
      category: 'commercial',
      capabilities: [
        { type: 'reasoning', name: 'Language Understanding' },
        { type: 'multilingual', name: 'Multilingual' },
        { type: 'speed', name: 'Efficient Processing' }
      ],
      parameters: 'Unknown',
      contextWindow: '32K',
      strengths: ['Natural language', 'Translation', 'Summarization']
    },
    { 
      id: 6, 
      name: 'Mixtral 8x7B', 
      provider: 'Mistral AI', 
      status: 'ready', 
      rating: 980,
      winRate: 55,
      category: 'open-source',
      capabilities: [
        { type: 'reasoning', name: 'Sparse Mixture' },
        { type: 'speed', name: 'Parallel Processing' },
        { type: 'multilingual', name: 'Multilingual' }
      ],
      parameters: '47B',
      contextWindow: '32K',
      strengths: ['Code generation', 'Multilingual', 'Efficiency']
    },
  ];

  const filteredModels = models.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          model.provider.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || model.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', name: 'All Models' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'open-source', name: 'Open Source' },
    { id: 'experimental', name: 'Experimental' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Users className="h-8 w-8 text-cyan-400" />
            AI Models
          </h1>
          <p className="text-gray-400 mt-2">
            Browse and evaluate available AI models
          </p>
        </div>
        <Button className="bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600">
          <Plus className="h-4 w-4 mr-2" />
          Add Model
        </Button>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search models..."
                className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "secondary" : "outline"}
                  className={
                    selectedCategory === category.id
                      ? "bg-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40"
                      : "border-gray-700 text-gray-300 hover:bg-gray-800"
                  }
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Models Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredModels.map((model) => (
          <ModelCard
            key={model.id}
            model={model}
            showDetails={true}
            onSelect={() => console.log('Selected model:', model.name)}
            onEvaluate={() => console.log('Evaluating model:', model.name)}
          />
        ))}
      </div>

      {/* Stats */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Model Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-cyan-900/30 flex items-center justify-center mr-3">
                  <Brain className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">24</p>
                  <p className="text-gray-400 text-sm">Total Models</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center mr-3">
                  <Zap className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">18</p>
                  <p className="text-gray-400 text-sm">Active Models</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center mr-3">
                  <Shield className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">6</p>
                  <p className="text-gray-400 text-sm">Open Source</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-amber-900/30 flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">1,248</p>
                  <p className="text-gray-400 text-sm">Battles Completed</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ModelsPage;
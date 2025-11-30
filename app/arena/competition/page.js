"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Plus, 
  Settings, 
  Trophy, 
  BarChart3,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useCompetition } from '@/hooks/useCompetition';
import toast from 'react-hot-toast';

const CompetitionDashboard = () => {
  const { 
    models, 
    loading, 
    fetchModels, 
    startCompetition: startComp, 
    runCompetition, 
    evaluateResponses, 
    getLeaderboard 
  } = useCompetition();
  
  const [prompt, setPrompt] = useState('');
  const [category, setCategory] = useState('general');
  const [selectedModels, setSelectedModels] = useState([]);
  const [competitionStep, setCompetitionStep] = useState('setup'); // setup, running, evaluating, results
  const [roundId, setRoundId] = useState(null);
  const [responses, setResponses] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  // Fetch models on component mount
  useEffect(() => {
    fetchModels();
  }, []);

  const handleModelSelect = (modelId) => {
    setSelectedModels(prev => 
      prev.includes(modelId) 
        ? prev.filter(id => id !== modelId) 
        : [...prev, modelId]
    );
  };

  const handleStartCompetition = async () => {
    if (!prompt.trim() || selectedModels.length === 0) {
      toast.error('Please enter a prompt and select at least one model');
      return;
    }

    try {
      setCompetitionStep('running');
      toast.loading('Starting competition...');
      
      // Start competition
      const competitionResponse = await startComp({
        promptText: prompt,
        category,
        modelIds: selectedModels
      });

      const roundId = competitionResponse.round._id;
      setRoundId(roundId);

      // Run competition
      const runResponse = await runCompetition({ roundId });
      setResponses(runResponse.responses);
      
      // Move to evaluation step
      setCompetitionStep('evaluating');
      
      // Evaluate responses
      const evalResponse = await evaluateResponses({ roundId });
      
      // Get leaderboard
      const leaderboardResponse = await getLeaderboard(roundId);
      setLeaderboard(leaderboardResponse.leaderboard);
      
      setCompetitionStep('results');
      toast.success('Competition completed successfully!');
    } catch (error) {
      toast.error('Competition failed: ' + error.message);
      setCompetitionStep('setup');
      console.error('Error running competition:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-500 bg-clip-text text-transparent">
            Model Competition
          </h1>
          <p className="text-gray-400 mt-2">
            Compare AI models by having them answer the same prompt
          </p>
        </div>
      </div>

      {competitionStep === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Prompt Configuration */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Settings className="h-5 w-5 text-cyan-400" />
                  Competition Setup
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="prompt" className="text-gray-300">Prompt</Label>
                  <Textarea
                    id="prompt"
                    placeholder="Enter the prompt for all models to answer..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="category" className="text-gray-300">Category</Label>
                  <Input
                    id="category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Model Selection */}
            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Plus className="h-5 w-5 text-amber-400" />
                  Select Models
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {models.map((model) => (
                    <div
                      key={model._id}
                      onClick={() => handleModelSelect(model._id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        selectedModels.includes(model._id)
                          ? 'border-cyan-500 bg-cyan-500/10'
                          : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-white">{model.name}</h3>
                          <p className="text-sm text-gray-400">{model.provider}</p>
                        </div>
                        {selectedModels.includes(model._id) && (
                          <CheckCircle className="h-5 w-5 text-cyan-500" />
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        <Badge variant="secondary" className="bg-purple-900/30 text-purple-400">
                          {model.provider}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Panel */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Play className="h-5 w-5 text-green-400" />
                  Run Competition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                  <h3 className="font-medium text-white">Selected Models</h3>
                  <p className="text-sm text-gray-400 mt-1">
                    {selectedModels.length} model(s) will compete
                  </p>
                </div>
                
                <Button
                  onClick={handleStartCompetition}
                  disabled={selectedModels.length === 0 || !prompt.trim()}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Competition
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <BarChart3 className="h-5 w-5 text-amber-400" />
                  Competition Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-gray-400">
                <p>
                  <span className="text-cyan-400">•</span> Models will receive the same prompt
                </p>
                <p>
                  <span className="text-cyan-400">•</span> Responses are automatically evaluated
                </p>
                <p>
                  <span className="text-cyan-400">•</span> Results are ranked by performance
                </p>
                <p>
                  <span className="text-cyan-400">•</span> Export results as JSON or CSV
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {competitionStep === 'running' && (
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
              Running Competition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-cyan-500 mb-4" />
              <p className="text-gray-400 text-center">
                Sending prompt to {selectedModels.length} models...
              </p>
              <p className="text-gray-500 text-sm mt-2">
                This may take a few moments
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {competitionStep === 'evaluating' && (
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
              Evaluating Responses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-amber-500 mb-4" />
              <p className="text-gray-400 text-center">
                Analyzing model responses...
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Computing scores and rankings
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {competitionStep === 'results' && (
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Trophy className="h-5 w-5 text-amber-400" />
                Competition Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((entry, index) => (
                  <div 
                    key={entry.model._id} 
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`flex items-center justify-center h-8 w-8 rounded-full ${
                        index === 0 ? 'bg-amber-900/30 text-amber-400' :
                        index === 1 ? 'bg-gray-700 text-gray-300' :
                        index === 2 ? 'bg-amber-900/50 text-amber-600' :
                        'bg-cyan-900/30 text-cyan-400'
                      }`}>
                        #{index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-white">{entry.model.name}</h3>
                        <p className="text-sm text-gray-400">{entry.model.provider}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Score</div>
                        <div className="font-medium text-white">{entry.score.toFixed(1)}</div>
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="border-gray-700 text-gray-300 hover:bg-gray-800"
                      >
                        View Response
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <div className="flex justify-center">
            <Button 
              onClick={() => {
                setCompetitionStep('setup');
                setPrompt('');
                setSelectedModels([]);
                setRoundId(null);
                setResponses([]);
                setLeaderboard([]);
              }}
              className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
            >
              Run Another Competition
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompetitionDashboard;
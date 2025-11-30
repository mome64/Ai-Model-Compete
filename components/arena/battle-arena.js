'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Zap, 
  Brain,
  MessageSquare,
  Timer,
  Trophy,
  Star
} from 'lucide-react';
import ModelResponse from './model-response';
import ScoringPanel from './scoring-panel';

const BattleArena = ({ models, competitionMode, onBattleComplete }) => {
  const [battleState, setBattleState] = useState('setup'); // setup, running, paused, completed
  const [selectedModels, setSelectedModels] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [responses, setResponses] = useState([]);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [showScoring, setShowScoring] = useState(false);
  const [finalScores, setFinalScores] = useState({});

  // Timer effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);
    } else if (!isTimerRunning && timer !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleModelSelection = (modelId) => {
    if (selectedModels.includes(modelId)) {
      setSelectedModels(selectedModels.filter(id => id !== modelId));
    } else if (selectedModels.length < 2) {
      setSelectedModels([...selectedModels, modelId]);
    }
  };

  const startBattle = () => {
    if (selectedModels.length !== 2 || !prompt.trim()) return;
    
    setBattleState('running');
    setIsTimerRunning(true);
    setTimer(0);
    
    // Simulate model responses
    const selectedModelObjects = models.filter(model => selectedModels.includes(model.id));
    const simulatedResponses = selectedModelObjects.map(model => ({
      modelId: model.id,
      modelName: model.name,
      response: generateSimulatedResponse(model, prompt),
      timestamp: Date.now()
    }));
    
    setResponses(simulatedResponses);
  };

  const pauseBattle = () => {
    setBattleState('paused');
    setIsTimerRunning(false);
  };

  const resetBattle = () => {
    setBattleState('setup');
    setSelectedModels([]);
    setPrompt('');
    setResponses([]);
    setTimer(0);
    setIsTimerRunning(false);
    setWinner(null);
  };

  const generateSimulatedResponse = (model, userPrompt) => {
    const responses = [
      `As ${model.name}, I approach this task by first analyzing the core requirements. ${userPrompt} requires a multi-faceted solution that considers both efficiency and accuracy. My response would involve breaking down the problem into smaller components and addressing each systematically.`,
      `Based on my training, I can provide a comprehensive answer to "${userPrompt}". The key aspects to consider are context awareness, logical reasoning, and creative problem-solving. Here's my detailed approach...`,
      `This is an interesting challenge. ${model.name} specializes in this domain by leveraging advanced pattern recognition and contextual understanding. My solution framework involves three key steps: analysis, synthesis, and optimization.`,
      `Regarding "${userPrompt}", I would employ a combination of deductive reasoning and empirical knowledge. The most effective approach would be to first establish the foundational principles and then build upon them with specific examples.`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const selectWinner = (modelId) => {
    setWinner(modelId);
    setBattleState('completed');
    setIsTimerRunning(false);
    
    // Notify parent component
    if (onBattleComplete) {
      const winningModel = models.find(model => model.id === modelId);
      onBattleComplete({
        winner: winningModel,
        participants: selectedModels,
        prompt,
        duration: timer,
        mode: competitionMode
      });
    }
  };

  const handleScoringComplete = (scores) => {
    setFinalScores(scores);
    setShowScoring(false);
    
    // Determine winner based on scores
    const winnerId = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    selectWinner(parseInt(winnerId));
  };

  const startManualScoring = () => {
    setShowScoring(true);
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
              {battleState === 'setup' || battleState === 'completed' ? (
                <Button 
                  onClick={startBattle}
                  disabled={selectedModels.length !== 2 || !prompt.trim()}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Battle
                </Button>
              ) : battleState === 'running' ? (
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
                  onClick={startBattle}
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
                {competitionMode === 'automated' ? 'AI Judging' : 
                 competitionMode === 'user' ? 'User Judging' : 'Hybrid'}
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
                  ? 'ring-2 ring-cyan-500 bg-cyan-900/10' 
                  : 'bg-gray-900/50 hover:bg-gray-800/50 border-gray-700'
              }`}
            >
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${
                      selectedModels.includes(model.id) ? 'bg-cyan-500' : 'bg-gray-600'
                    }`} />
                    <div>
                      <h3 className="font-medium text-white">{model.name}</h3>
                      <p className="text-sm text-gray-400">{model.provider}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-cyan-900/30 text-cyan-400">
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
            disabled={battleState === 'running' || battleState === 'completed'}
          />
          <p className="text-sm text-gray-500 mt-2">
            Provide a challenging prompt for the models to respond to. The more complex, the better the competition!
          </p>
        </CardContent>
      </Card>

      {/* Battle Results */}
      <AnimatePresence>
        {battleState === 'running' || battleState === 'paused' || battleState === 'completed' ? (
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
                  isCompleted={battleState === 'completed'}
                  onSelectWinner={() => selectWinner(response.modelId)}
                  showJudgeControls={competitionMode === 'user' || competitionMode === 'hybrid'}
                />
              ))}
            </div>

            {showScoring ? (
              <ScoringPanel 
                models={models.filter(model => selectedModels.includes(model.id))}
                onScoringComplete={handleScoringComplete}
              />
            ) : battleState === 'completed' && winner ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8"
              >
                <Trophy className="h-16 w-16 text-amber-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-white mb-2">
                  {models.find(m => m.id === winner)?.name} Wins!
                </h2>
                <p className="text-gray-400 mb-4">
                  Completed in {formatTime(timer)} with {competitionMode} judging
                </p>
                <Button 
                  onClick={resetBattle}
                  className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600"
                >
                  <Star className="h-4 w-4 mr-2" />
                  Start New Battle
                </Button>
              </motion.div>
            ) : (competitionMode === 'user' || competitionMode === 'hybrid') && responses.length > 0 && battleState === 'running' ? (
              <div className="text-center py-4">
                <Button 
                  onClick={startManualScoring}
                  className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                >
                  <Star className="h-4 w-4 mr-2" />
                  Start Manual Scoring
                </Button>
              </div>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
};

export default BattleArena;
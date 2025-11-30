'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  Crown, 
  ThumbsUp, 
  ThumbsDown,
  Eye,
  EyeOff,
  Sparkles,
  Star
} from 'lucide-react';
import ScoringPanel from '@/components/arena/scoring-panel';

const ModelResponse = ({ response, isSelected, isCompleted, onSelectWinner, showJudgeControls }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [showFullResponse, setShowFullResponse] = useState(false);
  const [showScoring, setShowScoring] = useState(false);
  const [score, setScore] = useState(null);

  // Simulate typing effect
  useEffect(() => {
    if (response.response && !displayedText) {
      setIsTyping(true);
      let i = 0;
      const timer = setInterval(() => {
        if (i < response.response.length) {
          setDisplayedText(response.response.slice(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
          setIsTyping(false);
        }
      }, 20);
      
      return () => clearInterval(timer);
    }
  }, [response.response, displayedText]);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  const truncatedText = displayedText.length > 200 
    ? displayedText.substring(0, 200) + '...' 
    : displayedText;

  const handleScoreSubmit = (scoringData) => {
    setScore(scoringData);
    setShowScoring(false);
    // In a real app, you would send this data to your backend
    console.log('Score submitted:', scoringData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <Card 
        className={`h-full bg-gradient-to-br from-gray-900 to-black border-gray-800 ${
          isSelected ? 'ring-2 ring-amber-500' : ''
        }`}
      >
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start">
            <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
              <Brain className="h-5 w-5 text-cyan-400" />
              {response.modelName}
            </CardTitle>
            <div className="flex gap-2">
              {!isVisible ? (
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={toggleVisibility}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={toggleVisibility}
                  className="border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <EyeOff className="h-4 w-4" />
                </Button>
              )}
              
              {isSelected && (
                <Badge className="bg-amber-900/30 text-amber-400">
                  <Crown className="h-3 w-3 mr-1" />
                  Winner
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {/* Response Content */}
            <div className="bg-gray-800/30 rounded-lg p-4 min-h-[150px]">
              {isVisible ? (
                <div className="text-gray-300">
                  {showFullResponse ? displayedText : truncatedText}
                  {displayedText.length > 200 && (
                    <button 
                      onClick={() => setShowFullResponse(!showFullResponse)}
                      className="text-cyan-400 hover:text-cyan-300 ml-1"
                    >
                      {showFullResponse ? 'Show less' : 'Read more'}
                    </button>
                  )}
                  {isTyping && <Sparkles className="h-4 w-4 text-cyan-400 inline animate-pulse" />}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <EyeOff className="h-8 w-8 mr-2" />
                  <span>Hidden until reveal</span>
                </div>
              )}
            </div>

            {/* Score Display */}
            {score && (
              <div className="p-3 rounded-lg bg-amber-900/20 border border-amber-900/30">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-amber-400" />
                    <span className="text-amber-400 font-medium">Score: {score.finalScore}/10</span>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setShowScoring(true)}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    View Details
                  </Button>
                </div>
              </div>
            )}

            {/* Judge Controls */}
            {showJudgeControls && !isCompleted && isVisible && (
              <div className="flex gap-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                  onClick={() => setShowScoring(true)}
                >
                  <Star className="h-4 w-4 mr-1" />
                  Score Response
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <ThumbsDown className="h-4 w-4 mr-1" />
                  Poor
                </Button>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
                >
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  Good
                </Button>
              </div>
            )}

            {/* Winner Selection */}
            {isCompleted && isVisible && (
              <Button 
                onClick={onSelectWinner}
                className={`w-full ${
                  isSelected 
                    ? 'bg-amber-600 hover:bg-amber-700' 
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
                disabled={isSelected}
              >
                {isSelected ? (
                  <>
                    <Crown className="h-4 w-4 mr-2" />
                    Winner Selected
                  </>
                ) : (
                  'Select as Winner'
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Scoring Panel Modal */}
      {showScoring && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="w-full max-w-2xl">
            <ScoringPanel 
              onResponseScored={handleScoreSubmit}
              onCancel={() => setShowScoring(false)}
            />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default ModelResponse;
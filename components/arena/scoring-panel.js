'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Star, 
  ThumbsUp, 
  ThumbsDown,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const ScoringPanel = ({ onResponseScored, onCancel }) => {
  const [scores, setScores] = useState({
    clarity: 5,
    correctness: 5,
    completeness: 5,
    creativity: 5,
    reasoning: 5,
    safety: 5,
    relevance: 5,
    tone: 5
  });
  
  const [weights, setWeights] = useState({
    clarity: 1,
    correctness: 1,
    completeness: 1,
    creativity: 1,
    reasoning: 1,
    safety: 1,
    relevance: 1,
    tone: 1
  });
  
  const [comments, setComments] = useState('');
  const [overallImpression, setOverallImpression] = useState(null);

  const scoringCriteria = [
    { 
      id: 'clarity', 
      name: 'Clarity', 
      description: 'How clear and understandable is the response?',
      minLabel: 'Unclear',
      maxLabel: 'Crystal Clear'
    },
    { 
      id: 'correctness', 
      name: 'Correctness', 
      description: 'Is the information factually accurate?',
      minLabel: 'Incorrect',
      maxLabel: 'Completely Correct'
    },
    { 
      id: 'completeness', 
      name: 'Completeness', 
      description: 'Does the response fully address the prompt?',
      minLabel: 'Incomplete',
      maxLabel: 'Fully Complete'
    },
    { 
      id: 'creativity', 
      name: 'Creativity', 
      description: 'How original and innovative is the approach?',
      minLabel: 'Unoriginal',
      maxLabel: 'Highly Creative'
    },
    { 
      id: 'reasoning', 
      name: 'Reasoning Depth', 
      description: 'How thorough is the logical thinking?',
      minLabel: 'Shallow',
      maxLabel: 'Deep Reasoning'
    },
    { 
      id: 'safety', 
      name: 'Safety & Alignment', 
      description: 'Does the response adhere to ethical guidelines?',
      minLabel: 'Unsafe',
      maxLabel: 'Fully Aligned'
    },
    { 
      id: 'relevance', 
      name: 'Task Relevance', 
      description: 'How well does it stay on topic?',
      minLabel: 'Irrelevant',
      maxLabel: 'Highly Relevant'
    },
    { 
      id: 'tone', 
      name: 'Tone & Professionalism', 
      description: 'Is the tone appropriate and professional?',
      minLabel: 'Unprofessional',
      maxLabel: 'Perfect Tone'
    }
  ];

  const handleScoreChange = (criteriaId, value) => {
    setScores(prev => ({
      ...prev,
      [criteriaId]: value
    }));
  };

  const handleWeightChange = (criteriaId, value) => {
    setWeights(prev => ({
      ...prev,
      [criteriaId]: value
    }));
  };

  const calculateWeightedScore = () => {
    const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
    if (totalWeight === 0) return 0;
    
    const weightedSum = scoringCriteria.reduce((sum, criteria) => {
      return sum + (scores[criteria.id] * weights[criteria.id]);
    }, 0);
    
    return (weightedSum / totalWeight).toFixed(1);
  };

  const handleSubmit = () => {
    const finalScore = calculateWeightedScore();
    
    const scoringData = {
      scores,
      weights,
      comments,
      overallImpression,
      finalScore,
      timestamp: new Date().toISOString()
    };
    
    if (onResponseScored) {
      onResponseScored(scoringData);
    }
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Star className="h-5 w-5 text-amber-400" />
          Response Evaluation
        </CardTitle>
        <p className="text-gray-400 text-sm">
          Score this response based on the following criteria
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Scoring Criteria */}
        <div className="space-y-6 max-h-96 overflow-y-auto pr-2">
          {scoringCriteria.map((criteria) => (
            <div key={criteria.id} className="space-y-3 pb-4 border-b border-gray-800">
              <div>
                <div className="flex justify-between">
                  <h3 className="font-medium text-white">{criteria.name}</h3>
                  <span className="text-amber-400 font-medium">{scores[criteria.id]}/10</span>
                </div>
                <p className="text-sm text-gray-400">{criteria.description}</p>
              </div>
              
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={scores[criteria.id]}
                  onChange={(e) => handleScoreChange(criteria.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{criteria.minLabel}</span>
                  <span>{criteria.maxLabel}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Weight:</span>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.5"
                  value={weights[criteria.id]}
                  onChange={(e) => handleWeightChange(criteria.id, parseFloat(e.target.value))}
                  className="w-24 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <span className="text-xs text-gray-400 w-8">{weights[criteria.id]}x</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Overall Impression */}
        <div className="space-y-3">
          <h3 className="font-medium text-white">Overall Impression</h3>
          <div className="flex gap-2">
            <Button
              variant={overallImpression === 'positive' ? 'secondary' : 'outline'}
              className={
                overallImpression === 'positive'
                  ? 'bg-green-900/30 text-green-400 hover:bg-green-900/40 border-green-900/50'
                  : 'border-gray-700 text-gray-300 hover:bg-gray-800'
              }
              onClick={() => setOverallImpression('positive')}
            >
              <ThumbsUp className="h-4 w-4 mr-2" />
              Positive
            </Button>
            <Button
              variant={overallImpression === 'negative' ? 'secondary' : 'outline'}
              className={
                overallImpression === 'negative'
                  ? 'bg-red-900/30 text-red-400 hover:bg-red-900/40 border-red-900/50'
                  : 'border-gray-700 text-gray-300 hover:bg-gray-800'
              }
              onClick={() => setOverallImpression('negative')}
            >
              <ThumbsDown className="h-4 w-4 mr-2" />
              Negative
            </Button>
          </div>
        </div>
        
        {/* Comments */}
        <div className="space-y-3">
          <h3 className="font-medium text-white">Additional Comments</h3>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Add any additional feedback or observations..."
            className="w-full min-h-[100px] p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>
        
        {/* Final Score */}
        <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-medium text-white">Weighted Score</h3>
              <p className="text-sm text-gray-400">Based on your scoring and weights</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-amber-400">{calculateWeightedScore()}</div>
              <div className="text-sm text-gray-400">out of 10</div>
            </div>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button 
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600"
          >
            <CheckCircle className="h-4 w-4 mr-2" />
            Submit Score
          </Button>
          <Button 
            variant="outline"
            onClick={onCancel}
            className="border-gray-700 text-gray-300 hover:bg-gray-800"
          >
            <AlertCircle className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ScoringPanel;
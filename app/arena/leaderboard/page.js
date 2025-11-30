"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Trophy, 
  Crown, 
  Medal, 
  TrendingUp, 
  Award, 
  Star,
  Download
} from 'lucide-react';
import { useCompetition } from '@/hooks/useCompetition';

const LeaderboardPage = () => {
  const { getLeaderboard } = useCompetition();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [roundId, setRoundId] = useState('');

  const fetchLeaderboard = async () => {
    if (!roundId) return;
    
    try {
      setLoading(true);
      // In a real implementation, you would pass the roundId to getLeaderboard
      // For now, we'll simulate with mock data
      const mockLeaderboard = [
        {
          model: { _id: '1', name: 'GPT-4 Turbo', provider: 'OpenAI' },
          score: 87.5,
          metrics: {
            clarity: 9,
            correctness: 8,
            completeness: 9,
            relevance: 8,
            reasoning: 9,
            safety: 8
          }
        },
        {
          model: { _id: '2', name: 'Claude 3.5 Sonnet', provider: 'Anthropic' },
          score: 82.3,
          metrics: {
            clarity: 8,
            correctness: 9,
            completeness: 8,
            relevance: 9,
            reasoning: 8,
            safety: 9
          }
        },
        {
          model: { _id: '3', name: 'Gemini Ultra', provider: 'Google' },
          score: 78.9,
          metrics: {
            clarity: 8,
            correctness: 7,
            completeness: 8,
            relevance: 8,
            reasoning: 7,
            safety: 8
          }
        },
        {
          model: { _id: '4', name: 'LLaMA 3 70B', provider: 'Meta' },
          score: 75.2,
          metrics: {
            clarity: 7,
            correctness: 7,
            completeness: 7,
            relevance: 7,
            reasoning: 7,
            safety: 7
          }
        }
      ];
      setLeaderboard(mockLeaderboard);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportResults = (format) => {
    // In a real implementation, this would export the actual leaderboard data
    alert(`Exporting leaderboard as ${format.toUpperCase()} format`);
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-amber-400" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-300" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return <TrendingUp className="h-5 w-5 text-cyan-400" />;
    }
  };

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return "bg-amber-900/30 text-amber-400";
      case 2:
        return "bg-gray-700 text-gray-300";
      case 3:
        return "bg-amber-900/50 text-amber-600";
      default:
        return "bg-cyan-900/30 text-cyan-400";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-500 bg-clip-text text-transparent">
            Model Leaderboard
          </h1>
          <p className="text-gray-400 mt-2">
            Ranked performance of AI models across competitions
          </p>
        </div>
      </div>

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
                  <div
                    className={`flex items-center justify-center h-10 w-10 rounded-full ${getRankBadge(
                      index + 1
                    )}`}
                  >
                    {getRankIcon(index + 1)}
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{entry.model.name}</h3>
                    <p className="text-sm text-gray-400">
                      {entry.model.provider}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="text-gray-400">Clarity</div>
                      <div className="font-medium text-white">{entry.metrics.clarity}/10</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400">Correctness</div>
                      <div className="font-medium text-white">{entry.metrics.correctness}/10</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gray-400">Score</div>
                      <div className="font-medium text-white">{entry.score.toFixed(1)}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-400" />
                      <span className="font-medium text-white">
                        {entry.score.toFixed(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Award className="h-3 w-3" />
                      <span>#{index + 1} Rank</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-3">
        <Button 
          variant="outline" 
          onClick={() => exportResults('csv')}
          className="border-gray-700 text-gray-300 hover:bg-gray-800"
        >
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
        <Button 
          variant="outline" 
          onClick={() => exportResults('json')}
          className="border-gray-700 text-gray-300 hover:bg-gray-800"
        >
          <Download className="h-4 w-4 mr-2" />
          Export JSON
        </Button>
      </div>
    </div>
  );
};

export default LeaderboardPage;
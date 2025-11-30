'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  Crown, 
  Medal,
  TrendingUp
} from 'lucide-react';

const LeaderboardPage = () => {
  const models = [
    { id: 1, name: 'GPT-4 Turbo', provider: 'OpenAI', rating: 1245, winRate: 72 },
    { id: 2, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', rating: 1180, winRate: 68 },
    { id: 3, name: 'Gemini Ultra', provider: 'Google', rating: 1120, winRate: 65 },
    { id: 4, name: 'LLaMA 3 70B', provider: 'Meta', rating: 1080, winRate: 62 },
    { id: 5, name: 'PaLM 2', provider: 'Google', rating: 1050, winRate: 60 },
  ];

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2: return <Medal className="h-5 w-5 text-gray-400" />;
      case 3: return <Medal className="h-5 w-5 text-amber-600" />;
      default: return <TrendingUp className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Model Leaderboard</h1>
        <p className="text-gray-400">Global rankings based on battle performance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Rankings
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {models.map((model, index) => (
              <div key={model.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-gray-200">
                    {getRankIcon(index + 1)}
                  </div>
                  <div>
                    <h3 className="font-medium">{model.name}</h3>
                    <p className="text-sm text-gray-500">{model.provider}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-medium">{model.rating} ELO</div>
                    <div className="text-sm text-gray-500">{model.winRate}% win rate</div>
                  </div>
                  
                  <Badge variant={index < 3 ? "default" : "secondary"}>
                    #{index + 1}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LeaderboardPage;
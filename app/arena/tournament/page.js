'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Trophy, 
  Zap, 
  Crown,
  Play,
  Pause
} from 'lucide-react';

const TournamentPage = () => {
  const models = [
    { id: 1, name: 'GPT-4 Turbo', provider: 'OpenAI' },
    { id: 2, name: 'Claude 3.5 Sonnet', provider: 'Anthropic' },
    { id: 3, name: 'Gemini Ultra', provider: 'Google' },
    { id: 4, name: 'LLaMA 3 70B', provider: 'Meta' },
    { id: 5, name: 'PaLM 2', provider: 'Google' },
    { id: 6, name: 'Claude 3 Opus', provider: 'Anthropic' },
    { id: 7, name: 'GPT-3.5 Turbo', provider: 'OpenAI' },
    { id: 8, name: 'Mistral Large', provider: 'Mistral AI' }
  ];

  const matches = [
    { id: 1, round: 'Quarterfinals', model1: 'GPT-4 Turbo', model2: 'Mistral Large', status: 'completed', winner: 'GPT-4 Turbo' },
    { id: 2, round: 'Quarterfinals', model1: 'Claude 3.5 Sonnet', model2: 'GPT-3.5 Turbo', status: 'completed', winner: 'Claude 3.5 Sonnet' },
    { id: 3, round: 'Quarterfinals', model1: 'Gemini Ultra', model2: 'Claude 3 Opus', status: 'scheduled', winner: null },
    { id: 4, round: 'Quarterfinals', model1: 'LLaMA 3 70B', model2: 'PaLM 2', status: 'scheduled', winner: null },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Tournament Bracket</h1>
        <p className="text-gray-400">8-model elimination tournament</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quarterfinals
          </h2>
          {matches.map((match) => (
            <Card key={match.id} className="mb-4">
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>{match.model1}</span>
                    {match.winner === match.model1 && <Crown className="h-4 w-4 text-yellow-500" />}
                  </div>
                  <div className="h-px bg-gray-200"></div>
                  <div className="flex justify-between">
                    <span>{match.model2}</span>
                    {match.winner === match.model2 && <Crown className="h-4 w-4 text-yellow-500" />}
                  </div>
                </div>
                
                <div className="mt-4 flex gap-2">
                  <Button size="sm" className="flex-1">
                    <Play className="h-4 w-4 mr-1" />
                    Start
                  </Button>
                  <Button size="sm" variant="outline">
                    <Pause className="h-4 w-4" />
                  </Button>
                </div>
                
                <Badge className="mt-3" variant={
                  match.status === 'completed' ? 'default' : 'secondary'
                }>
                  {match.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Semifinals
          </h2>
          <Card className="mb-4">
            <CardContent className="p-4 text-center text-gray-500">
              TBD
            </CardContent>
          </Card>
          <Card className="mb-4">
            <CardContent className="p-4 text-center text-gray-500">
              TBD
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Crown className="h-5 w-5" />
            Finals
          </h2>
          <Card className="mb-4">
            <CardContent className="p-4 text-center text-gray-500">
              TBD
            </CardContent>
          </Card>
        </div>
        
        <div className="md:col-span-1">
          <h2 className="text-xl font-semibold mb-4">Champion</h2>
          <Card>
            <CardContent className="p-6 text-center text-gray-500">
              TBD
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TournamentPage;
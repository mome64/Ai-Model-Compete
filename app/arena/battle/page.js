'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  Target,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

const BattlePage = () => {
  const [competitionMode, setCompetitionMode] = useState('automated');
  const [models] = useState([
    { id: 1, name: 'GPT-4 Turbo', provider: 'OpenAI', rating: 1245 },
    { id: 2, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', rating: 1180 },
    { id: 3, name: 'Gemini Ultra', provider: 'Google', rating: 1120 },
    { id: 4, name: 'LLaMA 3 70B', provider: 'Meta', rating: 1080 },
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Battle Arena</h1>
        <p className="text-gray-400">Create and run AI model battles</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Battle Controls</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button>
              <Play className="h-4 w-4 mr-2" />
              Start Battle
            </Button>
            <Button variant="outline">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
            <Button variant="outline">
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((model) => (
          <Card key={model.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium">{model.name}</h3>
                  <p className="text-sm text-gray-500">{model.provider}</p>
                </div>
                <Badge>{model.rating} ELO</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Competition Modes</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={competitionMode} onValueChange={setCompetitionMode}>
            <TabsList>
              <TabsTrigger value="automated">Automated Judging</TabsTrigger>
              <TabsTrigger value="user">User Judging</TabsTrigger>
              <TabsTrigger value="hybrid">Hybrid Judging</TabsTrigger>
            </TabsList>
            <div className="mt-4">
              {competitionMode === 'automated' && (
                <div className="p-4 rounded-lg bg-gray-100">
                  <h3 className="font-medium mb-2">Automated Judging</h3>
                  <p className="text-gray-600">
                    AI models compete automatically with scores determined by our internal evaluator.
                  </p>
                </div>
              )}
              {competitionMode === 'user' && (
                <div className="p-4 rounded-lg bg-gray-100">
                  <h3 className="font-medium mb-2">User Judging</h3>
                  <p className="text-gray-600">
                    You judge the outputs manually using our intuitive scoring interface.
                  </p>
                </div>
              )}
              {competitionMode === 'hybrid' && (
                <div className="p-4 rounded-lg bg-gray-100">
                  <h3 className="font-medium mb-2">Hybrid Judging</h3>
                  <p className="text-gray-600">
                    Combination of AI scoring with bonus points from user evaluations.
                  </p>
                </div>
              )}
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default BattlePage;
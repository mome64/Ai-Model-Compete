'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  Target, 
  Play, 
  Users, 
  Bot
} from 'lucide-react';
import BattleArena from '@/components/arena/battle-arena';
import useArenaStore from '@/lib/store/arena-store';

const BattlePage = () => {
  const { models } = useArenaStore();
  const [competitionMode, setCompetitionMode] = useState('automated');

  const handleBattleComplete = (result) => {
    // Handle battle completion
    console.log('Battle completed:', result);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Zap className="h-8 w-8 text-cyan-400" />
            Model Battle Arena
          </h1>
          <p className="text-gray-400 mt-2">
            Select models and compete in head-to-head battles
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
          <Play className="h-4 w-4 mr-2" />
          Quick Battle
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Battle Configuration */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Target className="h-5 w-5 text-amber-400" />
                Battle Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={competitionMode} onValueChange={setCompetitionMode}>
                <TabsList className="grid grid-cols-3 bg-gray-800/50">
                  <TabsTrigger value="automated" className="data-[state=active]:bg-cyan-900/30 data-[state=active]:text-cyan-400">
                    <Bot className="h-4 w-4 mr-2" />
                    Auto
                  </TabsTrigger>
                  <TabsTrigger value="user" className="data-[state=active]:bg-purple-900/30 data-[state=active]:text-purple-400">
                    <Users className="h-4 w-4 mr-2" />
                    User
                  </TabsTrigger>
                  <TabsTrigger value="hybrid" className="data-[state=active]:bg-amber-900/30 data-[state=active]:text-amber-400">
                    Hybrid
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="automated" className="mt-4">
                  <p className="text-gray-400 text-sm">
                    AI models compete automatically with scores determined by our internal evaluator.
                  </p>
                </TabsContent>
                <TabsContent value="user" className="mt-4">
                  <p className="text-gray-400 text-sm">
                    You judge the outputs manually using our intuitive scoring interface.
                  </p>
                </TabsContent>
                <TabsContent value="hybrid" className="mt-4">
                  <p className="text-gray-400 text-sm">
                    Combination of AI scoring with bonus points from user evaluations.
                  </p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Battle Types */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Battle Types</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                <span>1v1 Head-to-Head</span>
                <Zap className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                <span>Multi-model Round</span>
                <Target className="h-4 w-4" />
              </Button>
              <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                <span>Tournament Bracket</span>
                <Target className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Battle Arena */}
        <div className="lg:col-span-2">
          <BattleArena 
            competitionMode={competitionMode}
            onBattleComplete={handleBattleComplete}
          />
        </div>
      </div>
    </div>
  );
};

export default BattlePage;
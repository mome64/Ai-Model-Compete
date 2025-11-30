"use client";

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Trophy, 
  BarChart3, 
  Users, 
  Play, 
  Target,
  Calendar,
  Library,
  Settings
} from 'lucide-react';
import Leaderboard from '@/components/arena/leaderboard';

const ArenaDashboard = () => {
  // Sample models data
  const models = [
    { 
      id: 1, 
      name: 'GPT-4 Turbo', 
      provider: 'OpenAI', 
      status: 'ready', 
      rating: 1245,
      winRate: 72,
      capabilities: [
        { type: 'reasoning', name: 'Logical Reasoning' },
        { type: 'speed', name: 'Fast Response' },
        { type: 'multilingual', name: 'Multilingual' }
      ]
    },
    { 
      id: 2, 
      name: 'Claude 3.5 Sonnet', 
      provider: 'Anthropic', 
      status: 'ready', 
      rating: 1180,
      winRate: 68,
      capabilities: [
        { type: 'reasoning', name: 'Analytical Thinking' },
        { type: 'safety', name: 'Constitutional AI' },
        { type: 'transparency', name: 'Chain of Thought' }
      ]
    },
    { 
      id: 3, 
      name: 'Gemini Ultra', 
      provider: 'Google', 
      status: 'ready', 
      rating: 1120,
      winRate: 65,
      capabilities: [
        { type: 'reasoning', name: 'Multimodal Reasoning' },
        { type: 'speed', name: 'Parallel Processing' },
        { type: 'multilingual', name: '100+ Languages' }
      ]
    },
    { 
      id: 4, 
      name: 'LLaMA 3 70B', 
      provider: 'Meta', 
      status: 'ready', 
      rating: 1080,
      winRate: 62,
      capabilities: [
        { type: 'reasoning', name: 'Open Source' },
        { type: 'privacy', name: 'Local Deployment' },
        { type: 'transparency', name: 'Auditable' }
      ]
    },
  ];

  const stats = [
    { name: 'Total Battles', value: '1,248', change: '+12%', icon: Zap },
    { name: 'Active Models', value: '24', change: '+3', icon: Users },
    { name: 'Avg. Rating', value: '1,116', change: '+2.4%', icon: Trophy },
    { name: 'Win Rate', value: '68%', change: '+3.2%', icon: Target },
  ];

  const recentBattles = [
    { id: 1, model1: 'GPT-4 Turbo', model2: 'Claude 3.5', winner: 'GPT-4 Turbo', time: '2 hours ago' },
    { id: 2, model1: 'Gemini Ultra', model2: 'LLaMA 3 70B', winner: 'Gemini Ultra', time: '5 hours ago' },
    { id: 3, model1: 'PaLM 2', model2: 'Mixtral 8x7B', winner: 'Draw', time: '1 day ago' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-500 bg-clip-text text-transparent">
            AI Model Arena
          </h1>
          <p className="text-gray-400 mt-2">
            Where AI models compete for supremacy
          </p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
          <Play className="h-4 w-4 mr-2" />
          New Battle
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-gray-400">{stat.name}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-cyan-400" />
                  </div>
                </div>
                <p className="text-sm text-green-400 mt-3">{stat.change} from last period</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/arena/battle">
                <Button className="w-full justify-between bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
                  <span>Start New Battle</span>
                  <Zap className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/arena/models">
                <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                  <span>Browse Models</span>
                  <Users className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/arena/leaderboard">
                <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                  <span>View Leaderboard</span>
                  <Trophy className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/arena/analytics">
                <Button variant="outline" className="w-full justify-between border-gray-700 text-gray-300 hover:bg-gray-800">
                  <span>Analytics</span>
                  <BarChart3 className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Upcoming Tournaments */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Calendar className="h-5 w-5 text-amber-400" />
                Upcoming Tournaments
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                <div className="flex justify-between">
                  <h3 className="font-medium text-white">Reasoning Championship</h3>
                  <Badge variant="secondary" className="bg-cyan-900/30 text-cyan-400">
                    Starting Soon
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 mt-2">8 models competing in complex reasoning tasks</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                <div className="flex justify-between">
                  <h3 className="font-medium text-white">Open Source Showdown</h3>
                  <Badge variant="secondary" className="bg-amber-900/30 text-amber-400">
                    Next Week
                  </Badge>
                </div>
                <p className="text-sm text-gray-400 mt-2">Battle of the best open-source models</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leaderboard */}
        <div className="lg:col-span-2">
          <Leaderboard models={models} />
        </div>
      </div>

      {/* Recent Battles */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Target className="h-5 w-5 text-purple-400" />
            Recent Battles
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentBattles.map((battle) => (
              <div key={battle.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700">
                <div>
                  <h3 className="font-medium text-white">{battle.model1} vs {battle.model2}</h3>
                  <p className="text-sm text-gray-400">{battle.time}</p>
                </div>
                <Badge 
                  variant="secondary" 
                  className={
                    battle.winner === 'Draw' 
                      ? 'bg-amber-900/30 text-amber-400' 
                      : 'bg-green-900/30 text-green-400'
                  }
                >
                  {battle.winner}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ArenaDashboard;

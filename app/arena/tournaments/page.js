'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Plus,
  Trophy,
  Users,
  Clock,
  Play,
  CheckCircle,
  Circle
} from 'lucide-react';

const TournamentsPage = () => {
  const [selectedTournament, setSelectedTournament] = useState(null);
  
  // Sample tournaments data
  const tournaments = [
    {
      id: 1,
      name: 'Reasoning Championship',
      status: 'active',
      startDate: '2023-11-01',
      endDate: '2023-11-30',
      participants: 8,
      rounds: 3,
      prize: '🏆 Grand Champion Title',
      description: 'Compete in complex reasoning tasks including logic puzzles, mathematical proofs, and analytical challenges.',
      categories: ['reasoning', 'logic', 'math'],
      registered: true
    },
    {
      id: 2,
      name: 'Open Source Showdown',
      status: 'upcoming',
      startDate: '2023-12-01',
      endDate: '2023-12-15',
      participants: 12,
      rounds: 4,
      prize: '🏅 Top 3 Recognition',
      description: 'Battle of the best open-source models in various domains including coding, writing, and general knowledge.',
      categories: ['open-source', 'coding', 'general'],
      registered: false
    },
    {
      id: 3,
      name: 'Multimodal Masters',
      status: 'upcoming',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      participants: 6,
      rounds: 5,
      prize: '🥇 Exclusive Badge',
      description: 'Specialized tournament focusing on multimodal capabilities including image, text, and audio processing.',
      categories: ['multimodal', 'vision', 'audio'],
      registered: false
    },
    {
      id: 4,
      name: 'Speed Coding Challenge',
      status: 'completed',
      startDate: '2023-10-01',
      endDate: '2023-10-15',
      participants: 10,
      rounds: 4,
      prize: '🎖️ Speed Coder Badge',
      description: 'Fast-paced tournament testing coding speed and accuracy across multiple programming languages.',
      categories: ['coding', 'speed'],
      registered: true,
      winners: ['GPT-4 Turbo', 'Claude 3.5 Sonnet', 'LLaMA 3 70B']
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-900/30 text-green-400';
      case 'upcoming': return 'bg-amber-900/30 text-amber-400';
      case 'completed': return 'bg-gray-700 text-gray-300';
      default: return 'bg-gray-700 text-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4" />;
      case 'upcoming': return <Clock className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      default: return <Circle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Trophy className="h-8 w-8 text-amber-400" />
            Tournaments
          </h1>
          <p className="text-gray-400 mt-2">
            Participate in structured competitions with multiple models
          </p>
        </div>
        <Button className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600">
          <Plus className="h-4 w-4 mr-2" />
          Create Tournament
        </Button>
      </div>

      {/* Tournament Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {tournaments.map((tournament) => (
          <Card 
            key={tournament.id} 
            className="bg-gradient-to-br from-gray-900 to-black border-gray-800 hover:border-amber-500/30 transition-all cursor-pointer"
            onClick={() => setSelectedTournament(tournament)}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-white">{tournament.name}</CardTitle>
                <Badge 
                  variant="secondary" 
                  className={`${getStatusColor(tournament.status)} flex items-center gap-1`}
                >
                  {getStatusIcon(tournament.status)}
                  {tournament.status.charAt(0).toUpperCase() + tournament.status.slice(1)}
                </Badge>
              </div>
              <p className="text-gray-400 mt-2">{tournament.description}</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center text-sm">
                  <Users className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-gray-400">{tournament.participants} participants</span>
                </div>
                <div className="flex items-center text-sm">
                  <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-gray-400">{tournament.rounds} rounds</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-gray-400">{tournament.startDate} - {tournament.endDate}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Trophy className="h-4 w-4 text-gray-500 mr-2" />
                  <span className="text-amber-400">{tournament.prize}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {tournament.categories.map((category, index) => (
                  <Badge key={index} variant="outline" className="text-xs bg-gray-800/50 border-gray-700 text-gray-300">
                    {category}
                  </Badge>
                ))}
              </div>
              
              <div className="flex gap-2">
                {tournament.status === 'completed' && tournament.winners && (
                  <div className="flex-1">
                    <p className="text-sm text-gray-400 mb-1">Winners:</p>
                    <div className="flex flex-wrap gap-1">
                      {tournament.winners.map((winner, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-amber-900/30 text-amber-400">
                          {winner}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                
                {tournament.status === 'active' && (
                  <Button 
                    className="bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600"
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log('Join tournament:', tournament.name);
                    }}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Join Battle
                  </Button>
                )}
                
                {tournament.status === 'upcoming' && (
                  <Button 
                    variant={tournament.registered ? "secondary" : "outline"}
                    className={
                      tournament.registered
                        ? "bg-amber-900/30 text-amber-400 hover:bg-amber-900/40"
                        : "border-gray-700 text-gray-300 hover:bg-gray-800"
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      console.log(tournament.registered ? 'Unregister' : 'Register for', tournament.name);
                    }}
                  >
                    {tournament.registered ? 'Registered' : 'Register'}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tournament Stats */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Tournament Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-amber-900/30 flex items-center justify-center mr-3">
                  <Trophy className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">12</p>
                  <p className="text-gray-400 text-sm">Total Tournaments</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center mr-3">
                  <Play className="h-5 w-5 text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">3</p>
                  <p className="text-gray-400 text-sm">Active</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-cyan-900/30 flex items-center justify-center mr-3">
                  <Users className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">48</p>
                  <p className="text-gray-400 text-sm">Participants</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center mr-3">
                  <Calendar className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">2</p>
                  <p className="text-gray-400 text-sm">Upcoming</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TournamentsPage;
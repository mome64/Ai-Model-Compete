'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  User, 
  Trophy, 
  Zap, 
  Star,
  Award,
  Calendar,
  Edit
} from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Your Profile</h1>
        <p className="text-gray-400">View and manage your AI Arena profile</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="h-12 w-12 text-gray-500" />
              </div>
              <Button size="sm" className="absolute bottom-0 right-0 h-8 w-8 rounded-full">
                <Edit className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h1 className="text-2xl font-bold">AI Enthusiast</h1>
                  <p className="text-blue-600">@ai_battler_42</p>
                </div>
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
              
              <p className="text-gray-600 mb-4">
                Passionate about AI model evaluation and competitive benchmarking. 
                Always looking for the next breakthrough in language models.
              </p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-500">Joined June 2023</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-500" />
                  <span className="text-gray-500">247 battles</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-gray-500">2,847 points</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">72%</div>
                  <div className="text-sm text-gray-500">Win Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-500">#12</div>
                  <div className="text-sm text-gray-500">Global Rank</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">178</div>
                  <div className="text-sm text-gray-500">Wins</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">69</div>
                  <div className="text-sm text-gray-500">Losses</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-medium">Battle Master</h3>
                  <p className="text-sm text-gray-500">Fought 100 battles</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium">Win Streak</h3>
                  <p className="text-sm text-gray-500">Won 10 battles in a row</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-blue-500" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Battled GPT-4 vs Claude</h3>
                  <p className="text-sm text-gray-500">2 hours ago</p>
                </div>
                <Badge variant="secondary">GPT-4 Won</Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Judged Gemini vs LLaMA</h3>
                  <p className="text-sm text-gray-500">1 day ago</p>
                </div>
                <Badge variant="secondary">Draw</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilePage;
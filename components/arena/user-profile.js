"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Trophy,
  Zap,
  Star,
  Award,
  Calendar,
  Edit,
  Save,
  Camera,
} from "lucide-react";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "AI Enthusiast",
    username: "ai_battler_42",
    bio: "Passionate about AI model evaluation and competitive benchmarking. Always looking for the next breakthrough in language models.",
    location: "San Francisco, CA",
    joinDate: "2023-06-15",
    battlesFought: 247,
    wins: 178,
    winRate: 72,
    rank: 12,
    totalPoints: 2847,
  });

  const achievements = [
    {
      id: 1,
      name: "First Battle",
      description: "Completed your first model battle",
      earned: true,
    },
    {
      id: 2,
      name: "Battle Master",
      description: "Fought 100 battles",
      earned: true,
    },
    {
      id: 3,
      name: "Win Streak",
      description: "Won 10 battles in a row",
      earned: true,
    },
    { id: 4, name: "Judge", description: "Judged 50 battles", earned: true },
    {
      id: 5,
      name: "Tournament Champion",
      description: "Won a tournament",
      earned: false,
    },
    {
      id: 6,
      name: "Model Expert",
      description: "Evaluated 50 different models",
      earned: true,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Battled GPT-4 vs Claude",
      result: "GPT-4 Won",
      date: "2 hours ago",
    },
    {
      id: 2,
      action: "Judged Gemini vs LLaMA",
      result: "Draw",
      date: "1 day ago",
    },
    {
      id: 3,
      action: "Joined tournament",
      result: "Quarterfinals",
      date: "2 days ago",
    },
    {
      id: 4,
      action: "Created prompt",
      result: "Creative Story Generator",
      date: "3 days ago",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    console.log("Profile saved:", profile);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">Your Profile</h2>
        <p className="text-muted-foreground">
          View and manage your AI Arena profile
        </p>
      </div>

      {/* Profile Card */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              {isEditing && (
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-muted border-2 border-border p-0"
                >
                  <Camera className="h-4 w-4 text-muted-foreground" />
                </Button>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="text-2xl font-bold bg-background border border-input rounded px-2 py-1 text-foreground"
                    />
                  ) : (
                    <h1 className="text-2xl font-bold text-foreground">
                      {profile.name}
                    </h1>
                  )}
                  <p className="text-cyan-400">@{profile.username}</p>
                </div>

                <div className="flex gap-2">
                  {isEditing ? (
                    <Button
                      onClick={handleSave}
                      className="bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="outline"
                      className="border-border text-foreground hover:bg-accent"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  )}
                </div>
              </div>

              {isEditing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                  className="w-full bg-background border border-input rounded px-2 py-1 text-foreground mb-4"
                  rows={3}
                />
              ) : (
                <p className="text-muted-foreground mb-4">{profile.bio}</p>
              )}

              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Joined {profile.joinDate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-amber-400" />
                  <span className="text-muted-foreground">
                    {profile.battlesFought} battles
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-muted-foreground">
                    {profile.totalPoints} points
                  </span>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-muted/30 rounded-lg p-4 border border-border">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">
                    {profile.winRate}%
                  </div>
                  <div className="text-sm text-muted-foreground">Win Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-400">
                    #{profile.rank}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Global Rank
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {profile.wins}
                  </div>
                  <div className="text-sm text-muted-foreground">Wins</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {profile.battlesFought - profile.wins}
                  </div>
                  <div className="text-sm text-muted-foreground">Losses</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Award className="h-5 w-5 text-amber-400" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-lg border ${
                  achievement.earned
                    ? "bg-amber-900/20 border-amber-500/30"
                    : "bg-muted/30 border-border"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      achievement.earned
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3
                      className={`font-medium ${
                        achievement.earned
                          ? "text-amber-400"
                          : "text-muted-foreground"
                      }`}
                    >
                      {achievement.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-foreground">
            <Zap className="h-5 w-5 text-cyan-400" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border"
              >
                <div>
                  <h3 className="font-medium text-foreground">
                    {activity.action}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {activity.date}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    activity.result === "GPT-4 Won"
                      ? "bg-green-900/30 text-green-400"
                      : activity.result === "Draw"
                      ? "bg-amber-900/30 text-amber-400"
                      : "bg-muted/30 text-muted-foreground"
                  }
                >
                  {activity.result}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;

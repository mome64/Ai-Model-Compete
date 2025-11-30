"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Crown, Medal, TrendingUp, Award, Star } from "lucide-react";

const Leaderboard = ({ models }) => {
  // Sort models by rating (descending)
  const sortedModels = [...models].sort((a, b) => b.rating - a.rating);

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
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <Trophy className="h-5 w-5 text-amber-400" />
          Model Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedModels.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border hover:bg-accent transition-all"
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
                  <h3 className="font-medium text-foreground">{model.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {model.provider}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400" />
                    <span className="font-medium text-foreground">
                      {model.rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Award className="h-3 w-3" />
                    <span>{model.winRate}% win rate</span>
                  </div>
                </div>

                <Badge variant="secondary" className={getRankBadge(index + 1)}>
                  #{index + 1}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Models</span>
            <span className="text-foreground font-medium">{models.length}</span>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span className="text-muted-foreground">Last Updated</span>
            <span className="text-foreground font-medium">Just now</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Leaderboard;

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Trophy,
  Brain,
  Users,
  BarChart3,
  Play,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-500 bg-clip-text text-transparent">
              AI Model Arena
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
              The ultimate platform for competitive AI model evaluation. Battle
              models head-to-head and discover the best performers.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/arena">
                <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 px-8 py-3 text-lg">
                  <Play className="h-5 w-5 mr-2" />
                  Enter Arena
                </Button>
              </Link>
              <Link href="/arena/battle">
                <Button
                  variant="outline"
                  className="border-gray-700 text-gray-300 hover:bg-gray-800 px-8 py-3 text-lg"
                >
                  <Zap className="h-5 w-5 mr-2" />
                  Quick Battle
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">
              Powerful Evaluation Platform
            </h2>
            <p className="mt-4 text-xl text-gray-400">
              Everything you need to compare and evaluate AI models
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-cyan-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-cyan-900/30 flex items-center justify-center">
                <Zap className="h-6 w-6 text-cyan-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Head-to-Head Battles
              </h3>
              <p className="mt-2 text-gray-400">
                Compare models directly with our battle arena. See how they
                perform against each other in real-time.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-amber-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-amber-900/30 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-amber-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Global Leaderboard
              </h3>
              <p className="mt-2 text-gray-400">
                Track model performance with our real-time ranking system. See
                which models are dominating.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-purple-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-purple-900/30 flex items-center justify-center">
                <Brain className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Advanced Analytics
              </h3>
              <p className="mt-2 text-gray-400">
                Deep dive into model performance with detailed analytics and
                visualization tools.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-green-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-green-900/30 flex items-center justify-center">
                <Users className="h-6 w-6 text-green-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Community Driven
              </h3>
              <p className="mt-2 text-gray-400">
                Join thousands of evaluators and contribute to the global AI
                model ranking system.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-blue-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-blue-900/30 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-blue-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Custom Tournaments
              </h3>
              <p className="mt-2 text-gray-400">
                Create your own tournaments and challenges with custom prompts
                and evaluation criteria.
              </p>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-black rounded-xl border border-gray-800 p-6 hover:border-pink-500/50 transition-all">
              <div className="h-12 w-12 rounded-lg bg-pink-900/30 flex items-center justify-center">
                <Play className="h-6 w-6 text-pink-400" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">
                Multiple Judging Modes
              </h3>
              <p className="mt-2 text-gray-400">
                Choose between automated AI judging, manual user evaluation, or
                hybrid scoring systems.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl border border-gray-800 p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Ready to evaluate the best AI models?
              </h2>
              <p className="mt-4 text-xl text-gray-400">
                Join our community of AI enthusiasts and help shape the future
                of artificial intelligence.
              </p>
              <div className="mt-8">
                <Link href="/arena">
                  <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600 px-8 py-3 text-lg">
                    Get Started Now
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

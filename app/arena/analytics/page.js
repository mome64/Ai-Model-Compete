'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Filter, 
  Calendar,
  Download,
  TrendingUp,
  PieChart,
  LineChart
} from 'lucide-react';
import PerformanceChart from '@/components/arena/performance-chart';

const AnalyticsPage = () => {
  const [timeFilter, setTimeFilter] = useState('30d');
  
  // Sample data
  const models = [
    { id: 1, name: 'GPT-4 Turbo', provider: 'OpenAI', rating: 1245, winRate: 72 },
    { id: 2, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', rating: 1180, winRate: 68 },
    { id: 3, name: 'Gemini Ultra', provider: 'Google', rating: 1120, winRate: 65 },
    { id: 4, name: 'LLaMA 3 70B', provider: 'Meta', rating: 1080, winRate: 62 },
  ];

  const timeFilters = [
    { id: '7d', name: '7 Days' },
    { id: '30d', name: '30 Days' },
    { id: '90d', name: '90 Days' },
    { id: '1y', name: '1 Year' }
  ];

  // Mock data for charts
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'GPT-4 Turbo',
        data: [1200, 1210, 1225, 1245, 1250, 1260],
        borderColor: 'rgba(96, 165, 250, 1)',
        backgroundColor: 'rgba(96, 165, 250, 0.5)',
      },
      {
        label: 'Claude 3.5 Sonnet',
        data: [1150, 1160, 1170, 1180, 1185, 1190],
        borderColor: 'rgba(139, 92, 246, 1)',
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
      },
      {
        label: 'Gemini Ultra',
        data: [1100, 1110, 1120, 1120, 1125, 1130],
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
      },
      {
        label: 'LLaMA 3 70B',
        data: [1050, 1060, 1070, 1080, 1085, 1090],
        borderColor: 'rgba(245, 158, 11, 1)',
        backgroundColor: 'rgba(245, 158, 11, 0.5)',
      },
    ],
  };

  const categoryData = {
    labels: ['Reasoning', 'Language', 'Coding', 'Multimodal'],
    datasets: [
      {
        label: 'Performance Score',
        data: [85, 92, 78, 70],
        backgroundColor: [
          'rgba(96, 165, 250, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
        ],
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-purple-400" />
            Analytics Dashboard
          </h1>
          <p className="text-gray-400 mt-2">
            Insights and performance metrics for AI models
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800">
            <Calendar className="h-4 w-4 mr-2" />
            Last 30 Days
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400">Total Battles</p>
                <p className="text-2xl font-bold text-white mt-1">1,248</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-cyan-900/30 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-cyan-400" />
              </div>
            </div>
            <p className="text-sm text-green-400 mt-3">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400">Active Models</p>
                <p className="text-2xl font-bold text-white mt-1">24</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center">
                <PieChart className="h-5 w-5 text-purple-400" />
              </div>
            </div>
            <p className="text-sm text-green-400 mt-3">+3 new models</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400">Avg. Response Time</p>
                <p className="text-2xl font-bold text-white mt-1">1.2s</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-amber-900/30 flex items-center justify-center">
                <LineChart className="h-5 w-5 text-amber-400" />
              </div>
            </div>
            <p className="text-sm text-red-400 mt-3">+0.1s slower</p>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400">User Satisfaction</p>
                <p className="text-2xl font-bold text-white mt-1">4.8/5</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-green-400" />
              </div>
            </div>
            <p className="text-sm text-green-400 mt-3">+0.2 from last month</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Model Performance Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceChart 
              type="line" 
              data={performanceData} 
              title="ELO Rating Trends" 
            />
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Category Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <PerformanceChart 
              type="bar" 
              data={categoryData} 
              title="Average Performance by Category" 
            />
          </CardContent>
        </Card>
      </div>

      {/* Model Rankings Table */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="text-white">Model Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 text-gray-400 font-normal">Model</th>
                  <th className="text-left py-3 text-gray-400 font-normal">Provider</th>
                  <th className="text-left py-3 text-gray-400 font-normal">Rating</th>
                  <th className="text-left py-3 text-gray-400 font-normal">Win Rate</th>
                  <th className="text-left py-3 text-gray-400 font-normal">Trend</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, index) => (
                  <tr key={model.id} className="border-b border-gray-800/50 last:border-0">
                    <td className="py-4">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-gray-800 flex items-center justify-center mr-3">
                          <span className="text-gray-400 text-sm">#{index + 1}</span>
                        </div>
                        <span className="text-white">{model.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-gray-400">{model.provider}</td>
                    <td className="py-4">
                      <span className="text-white font-medium">{model.rating}</span>
                    </td>
                    <td className="py-4">
                      <Badge variant="secondary" className="bg-cyan-900/30 text-cyan-400">
                        {model.winRate}%
                      </Badge>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center text-green-400">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        <span>+{Math.floor(Math.random() * 5) + 1}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsPage;
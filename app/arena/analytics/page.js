'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Star, 
  Target,
  TrendingUp
} from 'lucide-react';

const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Analytics</h1>
        <p className="text-gray-400">Detailed insights into model performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-100 rounded-lg">
              <p className="text-gray-500">Performance chart visualization</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Recent Battles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">GPT-4 vs Claude</h3>
                  <p className="text-sm text-gray-500">Reasoning Challenge - 2 hours ago</p>
                </div>
                <Badge variant="secondary">GPT-4 Won</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Gemini vs LLaMA</h3>
                  <p className="text-sm text-gray-500">Creative Writing - 1 day ago</p>
                </div>
                <Badge variant="secondary">Draw</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Claude vs LLaMA</h3>
                  <p className="text-sm text-gray-500">Code Generation - 2 days ago</p>
                </div>
                <Badge variant="secondary">Claude Won</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Category Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gray-100">
              <h3 className="font-medium mb-2">Reasoning</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">GPT-4 Turbo</span>
                  <span className="font-medium">92%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Claude 3.5</span>
                  <span className="font-medium">88%</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-lg bg-gray-100">
              <h3 className="font-medium mb-2">Creativity</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Gemini Ultra</span>
                  <span className="font-medium">94%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GPT-4 Turbo</span>
                  <span className="font-medium">91%</span>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-lg bg-gray-100">
              <h3 className="font-medium mb-2">Efficiency</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">LLaMA 3 70B</span>
                  <span className="font-medium">89%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GPT-4 Turbo</span>
                  <span className="font-medium">87%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsPage;
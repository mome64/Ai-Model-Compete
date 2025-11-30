'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Lightbulb, 
  Code, 
  PenTool, 
  Calculator,
  Search,
  Plus
} from 'lucide-react';

const PromptsPage = () => {
  const prompts = [
    {
      id: 1,
      title: 'Creative Story Generator',
      category: 'Creative',
      difficulty: 'Medium',
      description: 'Generate a science fiction story about time travel with unexpected twists.',
      tags: ['storytelling', 'sci-fi', 'creativity'],
    },
    {
      id: 2,
      title: 'Python Algorithm Challenge',
      category: 'Coding',
      difficulty: 'Hard',
      description: 'Write a Python function to solve the traveling salesman problem using dynamic programming.',
      tags: ['algorithm', 'optimization', 'python'],
    },
    {
      id: 3,
      title: 'Business Report Analysis',
      category: 'Analysis',
      difficulty: 'Medium',
      description: 'Analyze quarterly sales data and provide actionable insights for growth.',
      tags: ['business', 'analytics', 'strategy'],
    },
    {
      id: 4,
      title: 'Poetry Composition',
      category: 'Creative',
      difficulty: 'Easy',
      description: 'Write a sonnet about artificial intelligence and human consciousness.',
      tags: ['poetry', 'literature', 'philosophy'],
    },
  ];

  const categories = [
    { name: 'All', icon: BookOpen },
    { name: 'Creative', icon: Lightbulb },
    { name: 'Coding', icon: Code },
    { name: 'Writing', icon: PenTool },
    { name: 'Analysis', icon: Search },
    { name: 'Mathematics', icon: Calculator }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Prompt Library</h1>
          <p className="text-gray-400">Browse and use expertly crafted prompts</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Prompt
        </Button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <Button 
              key={index} 
              variant="outline" 
              className="flex-shrink-0"
            >
              <IconComponent className="h-4 w-4 mr-2" />
              {category.name}
            </Button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.map((prompt) => (
          <Card key={prompt.id}>
            <CardHeader>
              <CardTitle>{prompt.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{prompt.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {prompt.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">{tag}</Badge>
                ))}
              </div>
              
              <div className="flex justify-between items-center">
                <Badge>{prompt.difficulty}</Badge>
                <Button variant="outline" size="sm">Use</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PromptsPage;
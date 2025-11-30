"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Database,
  Key,
  Server,
  Building
} from 'lucide-react';
import { useCompetition } from '@/hooks/useCompetition';
import toast from 'react-hot-toast';

const ModelsPage = () => {
  const { addModel, fetchModels, models, loading } = useCompetition();
  const [formData, setFormData] = useState({
    name: '',
    provider: '',
    endpoint: '',
    apiKey: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.provider || !formData.endpoint || !formData.apiKey) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await addModel(formData);
      toast.success('Model added successfully!');
      setFormData({ name: '', provider: '', endpoint: '', apiKey: '' });
    } catch (error) {
      toast.error('Failed to add model: ' + error.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-amber-500 bg-clip-text text-transparent">
            AI Models
          </h1>
          <p className="text-gray-400 mt-2">
            Manage the AI models participating in competitions
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Model Form */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Plus className="h-5 w-5 text-cyan-400" />
                Add New Model
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-300">Model Name</Label>
                  <div className="relative">
                    <Database className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g., GPT-4 Turbo"
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider" className="text-gray-300">Provider</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="provider"
                      name="provider"
                      value={formData.provider}
                      onChange={handleChange}
                      placeholder="e.g., OpenAI"
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endpoint" className="text-gray-300">API Endpoint</Label>
                  <div className="relative">
                    <Server className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="endpoint"
                      name="endpoint"
                      value={formData.endpoint}
                      onChange={handleChange}
                      placeholder="e.g., https://api.openai.com/v1/chat/completions"
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="apiKey" className="text-gray-300">API Key</Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      id="apiKey"
                      name="apiKey"
                      type="password"
                      value={formData.apiKey}
                      onChange={handleChange}
                      placeholder="Enter your API key"
                      className="pl-10 bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-700 hover:to-cyan-600"
                  disabled={loading}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Model
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Models List */}
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Database className="h-5 w-5 text-amber-400" />
                Registered Models
              </CardTitle>
            </CardHeader>
            <CardContent>
              {models.length === 0 ? (
                <div className="text-center py-12">
                  <Database className="h-12 w-12 mx-auto text-gray-600" />
                  <h3 className="mt-4 text-lg font-medium text-gray-300">No models registered</h3>
                  <p className="mt-1 text-gray-500">
                    Add your first AI model to get started
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {models.map((model) => (
                    <div 
                      key={model._id} 
                      className="p-4 rounded-lg border border-gray-700 bg-gray-800/50"
                    >
                      <div className="flex justify-between">
                        <h3 className="font-medium text-white">{model.name}</h3>
                        <span className="text-xs px-2 py-1 rounded bg-cyan-900/30 text-cyan-400">
                          {model.provider}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mt-2 truncate">
                        {model.endpoint}
                      </p>
                      <div className="mt-3 flex justify-between items-center">
                        <span className="text-xs text-gray-500">
                          Added {new Date(model.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ModelsPage;
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, 
  Moon,
  Sun,
  Monitor,
  Bell,
  Shield,
  Database,
  Palette,
  Save,
  RotateCcw
} from 'lucide-react';

const SettingsPage = () => {
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [privacyMode, setPrivacyMode] = useState(false);
  
  const saveSettings = () => {
    // In a real app, this would save to a database or localStorage
    console.log('Settings saved');
  };

  const resetSettings = () => {
    setTheme('dark');
    setNotifications(true);
    setAutoSave(true);
    setPrivacyMode(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Settings className="h-8 w-8 text-cyan-400" />
          Settings
        </h1>
        <p className="text-gray-400 mt-2">
          Customize your AI Model Arena experience
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Menu */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="text-white">Settings Menu</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="secondary" className="w-full justify-start bg-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40">
                <Palette className="h-4 w-4 mr-2" />
                Appearance
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
                <Shield className="h-4 w-4 mr-2" />
                Privacy
              </Button>
              <Button variant="ghost" className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white">
                <Database className="h-4 w-4 mr-2" />
                Data Management
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Appearance Settings */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Palette className="h-5 w-5 text-cyan-400" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Theme</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Button
                    variant={theme === 'light' ? 'secondary' : 'outline'}
                    className={`flex flex-col h-24 items-center justify-center ${
                      theme === 'light' 
                        ? 'bg-cyan-900/30 text-cyan-400 border-cyan-400' 
                        : 'border-gray-700 text-gray-300'
                    }`}
                    onClick={() => setTheme('light')}
                  >
                    <Sun className="h-6 w-6 mb-2" />
                    Light
                  </Button>
                  <Button
                    variant={theme === 'dark' ? 'secondary' : 'outline'}
                    className={`flex flex-col h-24 items-center justify-center ${
                      theme === 'dark' 
                        ? 'bg-cyan-900/30 text-cyan-400 border-cyan-400' 
                        : 'border-gray-700 text-gray-300'
                    }`}
                    onClick={() => setTheme('dark')}
                  >
                    <Moon className="h-6 w-6 mb-2" />
                    Dark
                  </Button>
                  <Button
                    variant={theme === 'system' ? 'secondary' : 'outline'}
                    className={`flex flex-col h-24 items-center justify-center ${
                      theme === 'system' 
                        ? 'bg-cyan-900/30 text-cyan-400 border-cyan-400' 
                        : 'border-gray-700 text-gray-300'
                    }`}
                    onClick={() => setTheme('system')}
                  >
                    <Monitor className="h-6 w-6 mb-2" />
                    System
                  </Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-white mb-4">UI Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                    <div>
                      <h4 className="font-medium text-white">Auto-save battles</h4>
                      <p className="text-sm text-gray-400">Automatically save battle results</p>
                    </div>
                    <Button
                      variant={autoSave ? 'secondary' : 'outline'}
                      className={
                        autoSave
                          ? 'bg-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40'
                          : 'border-gray-700 text-gray-300 hover:bg-gray-800'
                      }
                      onClick={() => setAutoSave(!autoSave)}
                    >
                      {autoSave ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                    <div>
                      <h4 className="font-medium text-white">Privacy mode</h4>
                      <p className="text-sm text-gray-400">Hide model names until reveal</p>
                    </div>
                    <Button
                      variant={privacyMode ? 'secondary' : 'outline'}
                      className={
                        privacyMode
                          ? 'bg-cyan-900/30 text-cyan-400 hover:bg-cyan-900/40'
                          : 'border-gray-700 text-gray-300 hover:bg-gray-800'
                      }
                      onClick={() => setPrivacyMode(!privacyMode)}
                    >
                      {privacyMode ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-white">
                <Bell className="h-5 w-5 text-amber-400" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                  <div>
                    <h4 className="font-medium text-white">Battle notifications</h4>
                    <p className="text-sm text-gray-400">Receive updates on ongoing battles</p>
                  </div>
                  <Button
                    variant={notifications ? 'secondary' : 'outline'}
                    className={
                      notifications
                        ? 'bg-amber-900/30 text-amber-400 hover:bg-amber-900/40'
                        : 'border-gray-700 text-gray-300 hover:bg-gray-800'
                    }
                    onClick={() => setNotifications(!notifications)}
                  >
                    {notifications ? 'Enabled' : 'Disabled'}
                  </Button>
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
                  <div>
                    <h4 className="font-medium text-white">Leaderboard updates</h4>
                    <p className="text-sm text-gray-400">Notify when rankings change</p>
                  </div>
                  <Button
                    variant="outline"
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                    disabled
                  >
                    Coming soon
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button 
              onClick={saveSettings}
              className="bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Settings
            </Button>
            <Button 
              variant="outline"
              onClick={resetSettings}
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
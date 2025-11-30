'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Settings, 
  Palette, 
  Bell, 
  Shield, 
  User,
  Moon,
  Sun,
  Monitor,
  Save
} from 'lucide-react';

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-gray-400">Customize your AI Arena experience</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-2 border-blue-500">
              <CardContent className="p-4 text-center">
                <Sun className="h-8 w-8 mx-auto mb-2" />
                <h3 className="font-medium">Light</h3>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-gray-200">
              <CardContent className="p-4 text-center">
                <Moon className="h-8 w-8 mx-auto mb-2" />
                <h3 className="font-medium">Dark</h3>
              </CardContent>
            </Card>
            
            <Card className="border-2 border-gray-200">
              <CardContent className="p-4 text-center">
                <Monitor className="h-8 w-8 mx-auto mb-2" />
                <h3 className="font-medium">System</h3>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Email Notifications</h3>
                <p className="text-sm text-gray-500">Receive updates via email</p>
              </div>
              <Button variant="outline">On</Button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Push Notifications</h3>
                <p className="text-sm text-gray-500">Receive push notifications</p>
              </div>
              <Button variant="outline">Off</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Privacy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium">Public Profile</h3>
                <p className="text-sm text-gray-500">Make your profile visible to everyone</p>
              </div>
              <Button variant="outline">On</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;
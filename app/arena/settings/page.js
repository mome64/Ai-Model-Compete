"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/theme-context.jsx";
import {
  Settings,
  Palette,
  Bell,
  Shield,
  User,
  Moon,
  Sun,
  Monitor,
  Save,
} from "lucide-react";

const SettingsPage = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">
          Customize your AI Arena experience
        </p>
      </div>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card
              className={`cursor-pointer border-2 ${
                theme === "light" ? "border-blue-500" : "border-border"
              } bg-card hover:bg-accent`}
              onClick={() => setTheme("light")}
            >
              <CardContent className="p-4 text-center">
                <Sun className="h-8 w-8 mx-auto mb-2 text-amber-500" />
                <h3 className="font-medium">Light</h3>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer border-2 ${
                theme === "dark" ? "border-blue-500" : "border-border"
              } bg-card hover:bg-accent`}
              onClick={() => setTheme("dark")}
            >
              <CardContent className="p-4 text-center">
                <Moon className="h-8 w-8 mx-auto mb-2 text-indigo-500" />
                <h3 className="font-medium">Dark</h3>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer border-2 ${
                theme === "system" ? "border-blue-500" : "border-border"
              } bg-card hover:bg-accent`}
              onClick={() => setTheme("system")}
            >
              <CardContent className="p-4 text-center">
                <Monitor className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                <h3 className="font-medium">System</h3>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border">
              <div>
                <h3 className="font-medium">Email Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Receive updates via email
                </p>
              </div>
              <Button variant="outline">On</Button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border">
              <div>
                <h3 className="font-medium">Push Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Receive push notifications
                </p>
              </div>
              <Button variant="outline">Off</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card text-card-foreground border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Privacy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border">
              <div>
                <h3 className="font-medium">Public Profile</h3>
                <p className="text-sm text-muted-foreground">
                  Make your profile visible to everyone
                </p>
              </div>
              <Button variant="outline">On</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline">
          <Save className="h-4 w-4 mr-2" />
          Reset
        </Button>
        <Button>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default SettingsPage;

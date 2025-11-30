"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  RotateCcw,
} from "lucide-react";

const SettingsPanel = () => {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    battleResults: true,
    leaderboardChanges: true,
  });
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    battleHistory: "friends",
    showEmail: false,
  });

  const handleNotificationChange = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handlePrivacyChange = (key, value) => {
    setPrivacy((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = () => {
    console.log("Settings saved");
  };

  const handleReset = () => {
    setTheme("dark");
    setNotifications({
      email: true,
      push: false,
      battleResults: true,
      leaderboardChanges: true,
    });
    setPrivacy({
      publicProfile: true,
      battleHistory: "friends",
      showEmail: false,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-gray-400">Customize your AI Arena experience</p>
      </div>

      {/* Theme Settings */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Palette className="h-5 w-5 text-cyan-400" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-white mb-2">Theme</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer border-2 ${
                      theme === "light"
                        ? "border-cyan-500 bg-cyan-900/20"
                        : "border-gray-700 hover:border-gray-600"
                    }`}
                    onClick={() => setTheme("light")}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center">
                        <Sun className="h-8 w-8 text-amber-400 mb-2" />
                        <span className="text-white">Light</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer border-2 ${
                      theme === "dark"
                        ? "border-cyan-500 bg-cyan-900/20"
                        : "border-gray-700 hover:border-gray-600"
                    }`}
                    onClick={() => setTheme("dark")}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center">
                        <Moon className="h-8 w-8 text-indigo-400 mb-2" />
                        <span className="text-white">Dark</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card
                    className={`cursor-pointer border-2 ${
                      theme === "system"
                        ? "border-cyan-500 bg-cyan-900/20"
                        : "border-gray-700 hover:border-gray-600"
                    }`}
                    onClick={() => setTheme("system")}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center">
                        <Monitor className="h-8 w-8 text-purple-400 mb-2" />
                        <span className="text-white">System</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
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
                <h3 className="font-medium text-white">Email Notifications</h3>
                <p className="text-sm text-gray-400">
                  Receive updates via email
                </p>
              </div>
              <Button
                variant={notifications.email ? "default" : "outline"}
                onClick={() => handleNotificationChange("email")}
                className={
                  notifications.email
                    ? "bg-cyan-600 hover:bg-cyan-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {notifications.email ? "On" : "Off"}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <div>
                <h3 className="font-medium text-white">Push Notifications</h3>
                <p className="text-sm text-gray-400">
                  Receive push notifications
                </p>
              </div>
              <Button
                variant={notifications.push ? "default" : "outline"}
                onClick={() => handleNotificationChange("push")}
                className={
                  notifications.push
                    ? "bg-cyan-600 hover:bg-cyan-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {notifications.push ? "On" : "Off"}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <div>
                <h3 className="font-medium text-white">Battle Results</h3>
                <p className="text-sm text-gray-400">
                  Notify me about battle outcomes
                </p>
              </div>
              <Button
                variant={notifications.battleResults ? "default" : "outline"}
                onClick={() => handleNotificationChange("battleResults")}
                className={
                  notifications.battleResults
                    ? "bg-cyan-600 hover:bg-cyan-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {notifications.battleResults ? "On" : "Off"}
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <div>
                <h3 className="font-medium text-white">Leaderboard Changes</h3>
                <p className="text-sm text-gray-400">
                  Notify me about ranking updates
                </p>
              </div>
              <Button
                variant={
                  notifications.leaderboardChanges ? "default" : "outline"
                }
                onClick={() => handleNotificationChange("leaderboardChanges")}
                className={
                  notifications.leaderboardChanges
                    ? "bg-cyan-600 hover:bg-cyan-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {notifications.leaderboardChanges ? "On" : "Off"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Shield className="h-5 w-5 text-purple-400" />
            Privacy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <div>
                <h3 className="font-medium text-white">Public Profile</h3>
                <p className="text-sm text-gray-400">
                  Make your profile visible to everyone
                </p>
              </div>
              <Button
                variant={privacy.publicProfile ? "default" : "outline"}
                onClick={() =>
                  handlePrivacyChange("publicProfile", !privacy.publicProfile)
                }
                className={
                  privacy.publicProfile
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {privacy.publicProfile ? "On" : "Off"}
              </Button>
            </div>

            <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <h3 className="font-medium text-white mb-2">
                Battle History Visibility
              </h3>
              <p className="text-sm text-gray-400 mb-3">
                Who can see your battle history
              </p>

              <div className="space-y-2">
                <Button
                  variant={
                    privacy.battleHistory === "public" ? "default" : "outline"
                  }
                  onClick={() => handlePrivacyChange("battleHistory", "public")}
                  className={`w-full justify-start ${
                    privacy.battleHistory === "public"
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "border-gray-700 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  Public
                </Button>

                <Button
                  variant={
                    privacy.battleHistory === "friends" ? "default" : "outline"
                  }
                  onClick={() =>
                    handlePrivacyChange("battleHistory", "friends")
                  }
                  className={`w-full justify-start ${
                    privacy.battleHistory === "friends"
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "border-gray-700 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  Friends Only
                </Button>

                <Button
                  variant={
                    privacy.battleHistory === "private" ? "default" : "outline"
                  }
                  onClick={() =>
                    handlePrivacyChange("battleHistory", "private")
                  }
                  className={`w-full justify-start ${
                    privacy.battleHistory === "private"
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "border-gray-700 text-gray-300 hover:bg-gray-800"
                  }`}
                >
                  Private
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <div>
                <h3 className="font-medium text-white">Show Email</h3>
                <p className="text-sm text-gray-400">
                  Display your email publicly
                </p>
              </div>
              <Button
                variant={privacy.showEmail ? "default" : "outline"}
                onClick={() =>
                  handlePrivacyChange("showEmail", !privacy.showEmail)
                }
                className={
                  privacy.showEmail
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "border-gray-700 text-gray-300 hover:bg-gray-800"
                }
              >
                {privacy.showEmail ? "On" : "Off"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Settings */}
      <Card className="bg-gradient-to-br from-gray-900 to-black border-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <User className="h-5 w-5 text-green-400" />
            Account
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-gray-800/30 border border-gray-700">
              <h3 className="font-medium text-white mb-2">
                Profile Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-400">Username</label>
                  <p className="text-white">ai_battler_42</p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Member Since</label>
                  <p className="text-white">June 2023</p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">Email</label>
                  <p className="text-white">user@example.com</p>
                </div>
                <div>
                  <label className="text-sm text-gray-400">
                    Battles Fought
                  </label>
                  <p className="text-white">247</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button
          onClick={handleSave}
          className="flex-1 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600"
        >
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
        <Button
          onClick={handleReset}
          variant="outline"
          className="flex-1 border-gray-700 text-gray-300 hover:bg-gray-800"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>
    </div>
  );
};

export default SettingsPanel;

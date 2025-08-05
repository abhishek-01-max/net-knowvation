import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Settings() {
  const { user, updatePreferences } = useAuth();
  const { theme, setTheme } = useTheme();
  const [preferences, setPreferences] = useState(user?.preferences || {
    language: 'English',
    maturityRating: 'R',
    autoplay: true,
    subtitles: false,
    audioDescription: false,
    theme: 'dark',
    notifications: {
      email: true,
      push: true,
      newReleases: true,
      recommendations: true,
    }
  });

  const handlePreferenceChange = (key: string, value: any) => {
    const updatedPreferences = { ...preferences, [key]: value };
    setPreferences(updatedPreferences);
    updatePreferences({ [key]: value });
  };

  const handleNotificationChange = (key: string, value: boolean) => {
    const updatedNotifications = { ...preferences.notifications, [key]: value };
    const updatedPreferences = { ...preferences, notifications: updatedNotifications };
    setPreferences(updatedPreferences);
    updatePreferences({ notifications: updatedNotifications });
  };

  const handleThemeChange = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    handlePreferenceChange('theme', newTheme);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <div>
            <h1 className="text-foreground text-3xl font-bold">Account Settings</h1>
            <p className="text-muted-foreground mt-2">Manage your Netflix preferences and account details</p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Account Information */}
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <CardDescription>Your basic account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
                  <Input value={user?.name || ''} disabled className="bg-muted" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                  <Input value={user?.email || ''} disabled className="bg-muted" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Playback Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Playback Settings</CardTitle>
              <CardDescription>Control how content plays on your devices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Autoplay next episode</label>
                  <p className="text-sm text-muted-foreground">Automatically play the next episode in a series</p>
                </div>
                <Switch
                  checked={preferences.autoplay}
                  onCheckedChange={(checked) => handlePreferenceChange('autoplay', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Subtitles</label>
                  <p className="text-sm text-muted-foreground">Show subtitles by default</p>
                </div>
                <Switch
                  checked={preferences.subtitles}
                  onCheckedChange={(checked) => handlePreferenceChange('subtitles', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Audio description</label>
                  <p className="text-sm text-muted-foreground">Enable audio descriptions for accessibility</p>
                </div>
                <Switch
                  checked={preferences.audioDescription}
                  onCheckedChange={(checked) => handlePreferenceChange('audioDescription', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Content Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Content Preferences</CardTitle>
              <CardDescription>Customize your viewing experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Language</label>
                <Select 
                  value={preferences.language} 
                  onValueChange={(value) => handlePreferenceChange('language', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Spanish">Español</SelectItem>
                    <SelectItem value="French">Français</SelectItem>
                    <SelectItem value="German">Deutsch</SelectItem>
                    <SelectItem value="Italian">Italiano</SelectItem>
                    <SelectItem value="Portuguese">Português</SelectItem>
                    <SelectItem value="Japanese">日本語</SelectItem>
                    <SelectItem value="Korean">한국어</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Maturity Rating</label>
                <Select 
                  value={preferences.maturityRating} 
                  onValueChange={(value) => handlePreferenceChange('maturityRating', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="G">G - General Audiences</SelectItem>
                    <SelectItem value="PG">PG - Parental Guidance</SelectItem>
                    <SelectItem value="PG-13">PG-13 - Parents Strongly Cautioned</SelectItem>
                    <SelectItem value="R">R - Restricted</SelectItem>
                    <SelectItem value="TV-MA">TV-MA - Mature Audiences</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel of Netflix</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">Theme</label>
                <Select value={theme} onValueChange={handleThemeChange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="light">Light</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>Choose what notifications you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Email notifications</label>
                  <p className="text-sm text-muted-foreground">Receive updates via email</p>
                </div>
                <Switch
                  checked={preferences.notifications.email}
                  onCheckedChange={(checked) => handleNotificationChange('email', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Push notifications</label>
                  <p className="text-sm text-muted-foreground">Receive push notifications on your devices</p>
                </div>
                <Switch
                  checked={preferences.notifications.push}
                  onCheckedChange={(checked) => handleNotificationChange('push', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">New releases</label>
                  <p className="text-sm text-muted-foreground">Get notified about new movies and shows</p>
                </div>
                <Switch
                  checked={preferences.notifications.newReleases}
                  onCheckedChange={(checked) => handleNotificationChange('newReleases', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-foreground">Recommendations</label>
                  <p className="text-sm text-muted-foreground">Receive personalized recommendations</p>
                </div>
                <Switch
                  checked={preferences.notifications.recommendations}
                  onCheckedChange={(checked) => handleNotificationChange('recommendations', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-destructive">Account Actions</CardTitle>
              <CardDescription>Manage your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" className="w-full">
                  Download your information
                </Button>
                <Button variant="outline" className="w-full">
                  Deactivate account
                </Button>
                <Button variant="destructive" className="w-full">
                  Delete account
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

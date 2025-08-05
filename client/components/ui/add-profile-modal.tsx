import React, { useState } from 'react';
import { Button } from './button';
import { Input } from './input';
import { Switch } from './switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';
import { useAuth } from '@/contexts/AuthContext';

interface AddProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddProfileModal({ isOpen, onClose }: AddProfileModalProps) {
  const [profileName, setProfileName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [isKidsProfile, setIsKidsProfile] = useState(false);
  const [maturityRating, setMaturityRating] = useState('R');
  const { createProfile } = useAuth();

  // Netflix-style avatar options
  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&auto=format',
  ];

  React.useEffect(() => {
    if (isOpen && !selectedAvatar) {
      setSelectedAvatar(avatarOptions[0]);
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (isKidsProfile) {
      setMaturityRating('PG');
    } else {
      setMaturityRating('R');
    }
  }, [isKidsProfile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!profileName.trim()) {
      return;
    }

    createProfile({
      name: profileName.trim(),
      avatar: selectedAvatar,
      isKids: isKidsProfile,
      maturityRating: maturityRating,
    });

    // Reset form
    setProfileName('');
    setSelectedAvatar(avatarOptions[0]);
    setIsKidsProfile(false);
    setMaturityRating('R');
    
    onClose();
  };

  const handleClose = () => {
    // Reset form when closing
    setProfileName('');
    setSelectedAvatar(avatarOptions[0]);
    setIsKidsProfile(false);
    setMaturityRating('R');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground text-2xl font-bold">Add Profile</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Create a new profile for someone who watches Netflix.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Name */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Profile Name
            </label>
            <Input
              type="text"
              placeholder="Enter profile name"
              value={profileName}
              onChange={(e) => setProfileName(e.target.value)}
              className="w-full"
              maxLength={20}
              required
            />
          </div>

          {/* Avatar Selection */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              Choose Avatar
            </label>
            <div className="grid grid-cols-4 gap-3">
              {avatarOptions.map((avatar, index) => (
                <div
                  key={index}
                  className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all ${
                    selectedAvatar === avatar
                      ? 'border-netflix-red shadow-lg scale-105'
                      : 'border-border hover:border-gray-400'
                  }`}
                  onClick={() => setSelectedAvatar(avatar)}
                >
                  <img
                    src={avatar}
                    alt={`Avatar option ${index + 1}`}
                    className="w-full h-16 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Kids Profile Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-foreground">Kids Profile</label>
              <p className="text-sm text-muted-foreground">
                Only show content suitable for children
              </p>
            </div>
            <Switch
              checked={isKidsProfile}
              onCheckedChange={setIsKidsProfile}
            />
          </div>

          {/* Maturity Rating */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Maturity Rating
            </label>
            <Select value={maturityRating} onValueChange={setMaturityRating}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {isKidsProfile ? (
                  <>
                    <SelectItem value="G">G - General Audiences</SelectItem>
                    <SelectItem value="PG">PG - Parental Guidance</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="G">G - General Audiences</SelectItem>
                    <SelectItem value="PG">PG - Parental Guidance</SelectItem>
                    <SelectItem value="PG-13">PG-13 - Parents Strongly Cautioned</SelectItem>
                    <SelectItem value="R">R - Restricted</SelectItem>
                    <SelectItem value="TV-MA">TV-MA - Mature Audiences</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-netflix-red hover:bg-red-700 text-white"
              disabled={!profileName.trim()}
            >
              Create Profile
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

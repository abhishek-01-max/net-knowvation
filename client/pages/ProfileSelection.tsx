import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AddProfileModal } from '@/components/ui/add-profile-modal';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, Edit } from 'lucide-react';

export default function ProfileSelection() {
  const { profiles, switchProfile, logout, user } = useAuth();
  const [isManaging, setIsManaging] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const navigate = useNavigate();

  const handleProfileSelect = (profileId: string) => {
    if (isManaging) {
      // TODO: Open edit profile modal
      return;
    }

    switchProfile(profileId);
    navigate('/');
  };

  const handleAddProfile = () => {
    setShowAddModal(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-4xl w-full">
        <h1 className="text-foreground text-4xl md:text-5xl font-normal mb-8">
          Who's watching?
        </h1>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {profiles.map((profile) => (
            <div
              key={profile.id}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => handleProfileSelect(profile.id)}
            >
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg overflow-hidden border-2 border-transparent group-hover:border-primary transition-all duration-200">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Kids badge */}
                {profile.isKids && (
                  <div className="absolute -top-2 -right-2 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded-full">
                    KIDS
                  </div>
                )}

                {/* Edit overlay when managing */}
                {isManaging && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                    <Edit className="w-8 h-8 text-white" />
                  </div>
                )}
              </div>

              <h2 className="text-foreground text-lg md:text-xl font-normal mt-4 group-hover:text-muted-foreground transition-colors">
                {profile.name}
              </h2>
            </div>
          ))}

          {/* Add Profile */}
          {profiles.length < 5 && (
            <div
              className="flex flex-col items-center cursor-pointer group"
              onClick={handleAddProfile}
            >
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-lg border-2 border-muted flex items-center justify-center group-hover:border-primary transition-all duration-200 bg-muted">
                <Plus className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h2 className="text-muted-foreground text-lg md:text-xl font-normal mt-4 group-hover:text-foreground transition-colors">
                Add Profile
              </h2>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <Button
            variant="outline"
            onClick={() => setIsManaging(!isManaging)}
            className="px-8 py-2"
          >
            {isManaging ? 'Done' : 'Manage Profiles'}
          </Button>

          <div className="flex justify-center space-x-4">
            <Button
              variant="ghost"
              onClick={logout}
              className="text-muted-foreground hover:text-foreground"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* User Info */}
        <div className="mt-8 text-center">
          <p className="text-muted-foreground text-sm">
            Signed in as {user?.email}
          </p>
        </div>

        {/* Add Profile Modal */}
        <AddProfileModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
        />
      </div>
    </div>
  );
}

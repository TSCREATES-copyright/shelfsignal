import React, { useState } from "react";
import { useAppState } from "../../state/appStore";
import { Users, ChevronDown, Check, Lock } from "lucide-react";
import { useLicense } from "../../hooks/useLicense";
import { useToast } from "../../hooks/useToast";
import { PREMIUM_FEATURES, canAccessFeature } from "../../systems/premiumFlags";

export function ProfileSelector() {
  const { state, dispatch } = useAppState();
  const [isOpen, setIsOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newProfileName, setNewProfileName] = useState("");
  const { isPro } = useLicense();
  const toast = useToast();

  const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId);

  const handleSelect = (id: string) => {
    dispatch({ type: "SET_ACTIVE_PROFILE", id });
    setIsOpen(false);
  };

  const handleCreate = () => {
    if (newProfileName.trim()) {
      const newProfile = {
        id: Date.now().toString(),
        name: newProfileName.trim(),
        householdSize: 2,
        defaultCriticalCategories: ["groceries", "toiletries"],
        defaultThresholds: {},
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      dispatch({ type: "ADD_PROFILE", profile: newProfile });
      dispatch({ type: "SET_ACTIVE_PROFILE", id: newProfile.id });
      setNewProfileName("");
      setIsCreating(false);
      setIsOpen(false);
    }
  };

  const handleInitiateCreate = () => {
    if (!canAccessFeature(isPro, PREMIUM_FEATURES.UNLIMITED_PROFILES) && state.profiles.length >= 1) {
      toast.warning("Unlock Pro to create unlimited household profiles.");
      setIsOpen(false);
      return;
    }
    setIsCreating(true);
  };

  if (!activeProfile) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-md transition-colors"
      >
        <Users className="w-4 h-4 text-gray-500" />
        <span>{activeProfile.name}</span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => { setIsOpen(false); setIsCreating(false); }} />
          <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg border border-gray-100 z-20 py-1">
            <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Household Profiles
            </div>
            {state.profiles.map((profile) => (
              <button
                key={profile.id}
                onClick={() => handleSelect(profile.id)}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
              >
                <span>{profile.name}</span>
                {profile.id === state.activeProfileId && (
                  <Check className="w-4 h-4 text-teal-600" />
                )}
              </button>
            ))}
            <div className="border-t my-1"></div>
            
            {isCreating ? (
              <div className="px-4 py-2">
                <input
                  type="text"
                  value={newProfileName}
                  onChange={(e) => setNewProfileName(e.target.value)}
                  placeholder="Profile Name"
                  className="w-full text-sm border rounded px-2 py-1 mb-2 focus:outline-none focus:ring-1 focus:ring-teal-500"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCreate();
                    if (e.key === 'Escape') setIsCreating(false);
                  }}
                />
                <div className="flex justify-end space-x-2">
                  <button onClick={() => setIsCreating(false)} className="text-xs text-gray-500 hover:text-gray-700">Cancel</button>
                  <button onClick={handleCreate} className="text-xs text-teal-600 font-medium hover:text-teal-700">Save</button>
                </div>
              </div>
            ) : (
              <button
                onClick={handleInitiateCreate}
                className="w-full text-left px-4 py-2 text-sm text-teal-600 hover:bg-teal-50 font-medium flex items-center justify-between"
              >
                <span>+ Create New Profile</span>
                {!isPro && state.profiles.length >= 1 && <Lock className="w-3 h-3 text-teal-400" />}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

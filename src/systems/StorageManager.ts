import { InventoryItem } from "../types/inventory";
import { HouseholdProfile } from "../types/storage";

const INVENTORY_KEY = "shelfsignal_inventory";
const PROFILES_KEY = "shelfsignal_profiles";
const ACTIVE_PROFILE_KEY = "shelfsignal_active_profile";
const SETTINGS_KEY = "shelfsignal_settings";

export class StorageManager {
  static getInventory(): InventoryItem[] {
    const data = localStorage.getItem(INVENTORY_KEY);
    return data ? JSON.parse(data) : [];
  }

  static saveInventory(items: InventoryItem[]): void {
    localStorage.setItem(INVENTORY_KEY, JSON.stringify(items));
  }

  static getProfiles(): HouseholdProfile[] {
    const data = localStorage.getItem(PROFILES_KEY);
    if (data) return JSON.parse(data);
    
    // Default profile
    const defaultProfile: HouseholdProfile = {
      id: "default",
      name: "My Household",
      householdSize: 2,
      defaultCriticalCategories: ["groceries", "toiletries"],
      defaultThresholds: {
        groceries: 7,
        toiletries: 14,
        cleaning: 14,
        pets: 7,
        other: 7,
      },
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    this.saveProfiles([defaultProfile]);
    return [defaultProfile];
  }

  static saveProfiles(profiles: HouseholdProfile[]): void {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }

  static getActiveProfileId(): string {
    const data = localStorage.getItem(ACTIVE_PROFILE_KEY);
    if (data) return data;
    
    const profiles = this.getProfiles();
    if (profiles.length > 0) {
      this.saveActiveProfileId(profiles[0].id);
      return profiles[0].id;
    }
    return "default";
  }

  static saveActiveProfileId(id: string): void {
    localStorage.setItem(ACTIVE_PROFILE_KEY, id);
  }

  static getSettings(): any {
    const data = localStorage.getItem(SETTINGS_KEY);
    const defaultSettings = { isPro: false, theme: "light", hasSeenTutorial: false };
    return data ? { ...defaultSettings, ...JSON.parse(data) } : defaultSettings;
  }

  static saveSettings(settings: any): void {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }
}

import React, { createContext, useContext, useReducer, useEffect } from "react";
import { InventoryItem } from "../types/inventory";
import { HouseholdProfile } from "../types/storage";
import { StorageManager } from "../systems/StorageManager";
import { CoreEngine } from "../systems/CoreEngine";
import { ForecastResult } from "../types/forecasts";

type AppState = {
  items: InventoryItem[];
  forecasts: Record<string, ForecastResult>;
  profiles: HouseholdProfile[];
  activeProfileId: string;
  settings: { isPro: boolean; licenseKey?: string; theme: string; hasSeenTutorial?: boolean };
  isLoaded: boolean;
  modalStack: Array<'tutorial' | 'simulator' | 'license' | 'settings'>;
};

type Action =
  | { type: "INIT"; items: InventoryItem[]; profiles: HouseholdProfile[]; activeProfileId: string; settings: any }
  | { type: "ADD_ITEM"; item: InventoryItem }
  | { type: "UPDATE_ITEM"; item: InventoryItem }
  | { type: "DELETE_ITEM"; id: string }
  | { type: "ADD_PROFILE"; profile: HouseholdProfile }
  | { type: "UPDATE_PROFILE"; profile: HouseholdProfile }
  | { type: "SET_ACTIVE_PROFILE"; id: string }
  | { type: "UPDATE_SETTINGS"; settings: any }
  | { type: "PUSH_MODAL"; modal: 'tutorial' | 'simulator' | 'license' | 'settings' }
  | { type: "POP_MODAL" }
  | { type: "CLEAR_MODAL_STACK" };

const initialState: AppState = {
  items: [],
  forecasts: {},
  profiles: [],
  activeProfileId: "",
  settings: { isPro: false, theme: "light", hasSeenTutorial: false },
  isLoaded: false,
  modalStack: [],
};

function recalculateForecasts(items: InventoryItem[], householdSize: number): Record<string, ForecastResult> {
  const results = CoreEngine.processInventory(items, householdSize);
  const map: Record<string, ForecastResult> = {};
  results.forEach((r) => (map[r.itemId] = r));
  return map;
}

function appReducer(state: AppState, action: Action): AppState {
  const getHouseholdSize = (profiles: HouseholdProfile[], activeId: string) => {
    return profiles.find(p => p.id === activeId)?.householdSize || 2;
  };

  switch (action.type) {
    case "INIT":
      return {
        ...state,
        items: action.items,
        profiles: action.profiles,
        activeProfileId: action.activeProfileId,
        settings: action.settings,
        forecasts: recalculateForecasts(action.items, getHouseholdSize(action.profiles, action.activeProfileId)),
        isLoaded: true,
      };
    case "ADD_ITEM": {
      const newItems = [...state.items, action.item];
      StorageManager.saveInventory(newItems);
      return { ...state, items: newItems, forecasts: recalculateForecasts(newItems, getHouseholdSize(state.profiles, state.activeProfileId)) };
    }
    case "UPDATE_ITEM": {
      const newItems = state.items.map((i) => (i.id === action.item.id ? action.item : i));
      StorageManager.saveInventory(newItems);
      return { ...state, items: newItems, forecasts: recalculateForecasts(newItems, getHouseholdSize(state.profiles, state.activeProfileId)) };
    }
    case "DELETE_ITEM": {
      const newItems = state.items.filter((i) => i.id !== action.id);
      StorageManager.saveInventory(newItems);
      return { ...state, items: newItems, forecasts: recalculateForecasts(newItems, getHouseholdSize(state.profiles, state.activeProfileId)) };
    }
    case "ADD_PROFILE": {
      const newProfiles = [...state.profiles, action.profile];
      StorageManager.saveProfiles(newProfiles);
      return { ...state, profiles: newProfiles };
    }
    case "UPDATE_PROFILE": {
      const newProfiles = state.profiles.map((p) => (p.id === action.profile.id ? action.profile : p));
      StorageManager.saveProfiles(newProfiles);
      return { ...state, profiles: newProfiles, forecasts: recalculateForecasts(state.items, getHouseholdSize(newProfiles, state.activeProfileId)) };
    }
    case "SET_ACTIVE_PROFILE": {
      StorageManager.saveActiveProfileId(action.id);
      return { ...state, activeProfileId: action.id, forecasts: recalculateForecasts(state.items, getHouseholdSize(state.profiles, action.id)) };
    }
    case "UPDATE_SETTINGS":
      StorageManager.saveSettings(action.settings);
      return { ...state, settings: action.settings };
    case "PUSH_MODAL":
      return { ...state, modalStack: [...state.modalStack, action.modal] };
    case "POP_MODAL":
      return { ...state, modalStack: state.modalStack.slice(0, -1) };
    case "CLEAR_MODAL_STACK":
      return { ...state, modalStack: [] };
    default:
      return state;
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const items = StorageManager.getInventory();
    const profiles = StorageManager.getProfiles();
    const activeProfileId = StorageManager.getActiveProfileId();
    const settings = StorageManager.getSettings();
    dispatch({ type: "INIT", items, profiles, activeProfileId, settings });
  }, []);

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppState must be used within AppProvider");
  return context;
}

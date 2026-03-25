import { useAppState } from "../state/appStore";
import { validateLicenseKey } from "../systems/licensekey";
import { useToast } from "./useToast";

export function useLicense() {
  const { state, dispatch } = useAppState();
  const toast = useToast();

  const isPro = state.settings.isPro;

  const activate = (key: string) => {
    if (validateLicenseKey(key)) {
      dispatch({ 
        type: "UPDATE_SETTINGS", 
        settings: { ...state.settings, isPro: true, licenseKey: key.trim().toUpperCase() } 
      });
      toast.success("ShelfSignal Pro unlocked successfully!");
      return true;
    } else {
      toast.error("Invalid license key. Please check and try again.");
      return false;
    }
  };

  const deactivate = () => {
    dispatch({ 
      type: "UPDATE_SETTINGS", 
      settings: { ...state.settings, isPro: false, licenseKey: null } 
    });
    toast.info("Pro license removed.");
  };

  return { isPro, activate, deactivate };
}

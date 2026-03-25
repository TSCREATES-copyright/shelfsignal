export const PREMIUM_FEATURES = {
  SIMULATOR: "simulator",
  UNLIMITED_PROFILES: "unlimited_profiles",
  ADVANCED_FORECASTING: "advanced_forecasting",
  EXPORT_BACKUP: "export_backup",
} as const;

export type PremiumFeature = typeof PREMIUM_FEATURES[keyof typeof PREMIUM_FEATURES];

export function canAccessFeature(isPro: boolean, feature: PremiumFeature): boolean {
  if (isPro) return true;

  // Define free tier limits here if needed
  switch (feature) {
    case PREMIUM_FEATURES.SIMULATOR:
      return false; // Pro only
    case PREMIUM_FEATURES.UNLIMITED_PROFILES:
      return false; // Pro only (free tier might be limited to 1 or 2, handled elsewhere)
    case PREMIUM_FEATURES.ADVANCED_FORECASTING:
      return false; // Pro only
    case PREMIUM_FEATURES.EXPORT_BACKUP:
      return false; // Pro only
    default:
      return false;
  }
}

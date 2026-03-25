export interface TutorialStep {
  id: string;
  title: string;
  content: string;
  proContent?: string;
  targetElement?: string; // CSS selector for highlighting
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: "welcome",
    title: "Welcome to ShelfSignal",
    content: "ShelfSignal helps you track household essentials and never run out unexpectedly. It runs entirely in your browser, keeping your data private and fast.",
    proContent: "As a Pro user, you have access to unlimited profiles and advanced forecasting to optimize your entire household's supply chain."
  },
  {
    id: "add-item",
    title: "Adding Items",
    content: "Start by adding items you buy regularly. Think about toilet paper, coffee, or pet food. You'll set how much you have and how fast you use it.",
    targetElement: "button:contains('Add Item')"
  },
  {
    id: "forecasting",
    title: "Smart Forecasting",
    content: "ShelfSignal predicts exactly when you'll run out based on your household size and usage rate. No more guessing.",
    proContent: "Pro tip: Use the Simulator to test how changing your usage rate or household size affects your depletion dates before committing.",
    targetElement: ".forecast-panel"
  },
  {
    id: "urgency",
    title: "Urgency Scoring",
    content: "Items are scored and color-coded. Red means 'Buy Now', Orange means 'Soon'. Focus your shopping trips on the most urgent items.",
  },
  {
    id: "shopping-mode",
    title: "Shopping Mode",
    content: "When you're at the store, activate Shopping Mode. It gives you a clean, distraction-free list of exactly what you need to buy.",
    targetElement: "button:contains('Shop')"
  },
  {
    id: "profiles",
    title: "Household Profiles",
    content: "You can create different profiles for different locations (e.g., 'Main House', 'Cabin') or different groups of people.",
    proContent: "You have unlimited profiles. Try creating separate profiles for your pantry, garage, and office supplies.",
    targetElement: ".profile-selector"
  },
  {
    id: "weekly-habit",
    title: "The Weekly Reset",
    content: "For best results, spend 5 minutes every Sunday updating your quantities. ShelfSignal will handle the rest for the week."
  }
];

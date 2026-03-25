import { CoreEngine } from "../systems/CoreEngine";
import { SimulationScenario, SimulationOutcome } from "./simulationTypes";

export class SimulationEngine {
  static runScenario(scenario: SimulationScenario): SimulationOutcome {
    const originalForecast = CoreEngine.calculateForecast(scenario.baseItem, scenario.originalHouseholdSize || scenario.householdSize);
    const simulatedForecast = CoreEngine.calculateForecast(scenario.modifiedItem, scenario.householdSize);

    const daysDelta = simulatedForecast.daysRemaining - originalForecast.daysRemaining;
    const scoreDelta = simulatedForecast.urgencyScore - originalForecast.urgencyScore;
    
    // Calculate urgency delta based on labels (rough estimate)
    const urgencyLevels = { low: 0, medium: 1, high: 2, critical: 3 };
    const urgencyDelta = urgencyLevels[simulatedForecast.urgencyLabel] - urgencyLevels[originalForecast.urgencyLabel];

    const keyGains: string[] = [];
    const keyRisks: string[] = [];

    if (daysDelta > 0) {
      keyGains.push(`Extends supply by ${daysDelta.toFixed(1)} days.`);
    } else if (daysDelta < 0) {
      keyRisks.push(`Reduces supply by ${Math.abs(daysDelta).toFixed(1)} days.`);
    }

    if (scoreDelta < 0) {
      keyGains.push(`Lowers urgency score by ${Math.abs(scoreDelta)} points.`);
    } else if (scoreDelta > 0) {
      keyRisks.push(`Increases urgency score by ${scoreDelta} points.`);
    }

    if (simulatedForecast.urgencyLabel !== originalForecast.urgencyLabel) {
      if (urgencyDelta < 0) {
        keyGains.push(`Drops urgency from ${originalForecast.urgencyLabel} to ${simulatedForecast.urgencyLabel}.`);
      } else {
        keyRisks.push(`Raises urgency from ${originalForecast.urgencyLabel} to ${simulatedForecast.urgencyLabel}.`);
      }
    }

    let recommendedAction = "No significant change.";
    if (keyGains.length > keyRisks.length && scoreDelta < -10) {
      recommendedAction = "Highly recommended change. It significantly reduces restock pressure.";
    } else if (keyRisks.length > keyGains.length && scoreDelta > 10) {
      recommendedAction = "Caution. This change increases restock pressure.";
    } else if (daysDelta > 7) {
      recommendedAction = "Good for long-term supply, but monitor expiration if perishable.";
    } else if (daysDelta < -7) {
      recommendedAction = "Prepare for more frequent restocks.";
    }

    return {
      scenarioId: scenario.id,
      originalForecast,
      simulatedForecast,
      daysDelta,
      urgencyDelta,
      scoreDelta,
      keyGains,
      keyRisks,
      recommendedAction,
    };
  }
}

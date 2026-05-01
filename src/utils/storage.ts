// src/utils/storage.ts
import { FormState } from "@/interfaceTypes/form";

const STORAGE_KEY = "form_engine_state";

export const saveFormState = (state: FormState): void => {
  try {
    const stateToSave = {
      ...state,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (error) {
    console.error("Failed to save form state:", error);
  }
};

export const loadFormState = (): Partial<FormState> | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Check if state is recent (less than 24 hours old)
      if (
        parsed.timestamp &&
        Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000
      ) {
        // Remove timestamp before returning
        const { timestamp, ...state } = parsed;
        return state;
      }
      clearFormState();
    }
    return null;
  } catch (error) {
    console.error("Failed to load form state:", error);
    return null;
  }
};

export const clearFormState = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const saveStepData = (
  stepIndex: number,
  requestData: any,
  responseData?: any,
): void => {
  try {
    const stepDataKey = `step_${stepIndex}_data`;
    const stepData = {
      request: requestData,
      response: responseData,
      timestamp: Date.now(),
    };
    localStorage.setItem(stepDataKey, JSON.stringify(stepData));
  } catch (error) {
    console.error("Failed to save step data:", error);
  }
};

export const loadStepData = (stepIndex: number): any | null => {
  try {
    const stepDataKey = `step_${stepIndex}_data`;
    const saved = localStorage.getItem(stepDataKey);
    if (saved) {
      return JSON.parse(saved);
    }
    return null;
  } catch (error) {
    console.error("Failed to load step data:", error);
    return null;
  }
};

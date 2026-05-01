"use client";
import { useState, useCallback, useEffect, useRef } from "react";
import { FormState, FormField, StepData } from "@/interfaceTypes/form";
import { validateStep } from "@/utils/validation";
import { saveFormState, loadFormState, clearFormState } from "@/utils/storage";

const initialState: FormState = {
  currentStep: 0,
  formData: {},
  stepData: {},
  errors: {},
  touched: {},
  isSubmitting: false,
};

export const useFormState = (steps: any[]) => {
  const [state, setState] = useState<FormState>(initialState);
  const validationTimeoutRef = useRef<NodeJS.Timeout>();

  // Load saved state on mount
  useEffect(() => {
    const savedState = loadFormState();
    if (savedState && savedState.currentStep !== undefined) {
      setState((prev) => ({
        ...prev,
        ...savedState,
        formData: savedState.formData || {},
        stepData: savedState.stepData || {},
        errors: savedState.errors || {},
        touched: savedState.touched || {},
      }));
    }
  }, []);

  // Save state on changes
  useEffect(() => {
    if (state.currentStep > 0 || Object.keys(state.formData).length > 0) {
      saveFormState(state);
    }
  }, [state]);

  const updateField = useCallback((name: string, value: any) => {
    setState((prev) => {
      return {
        ...prev,
        formData: { ...prev.formData, [name]: value },
        touched: { ...prev.touched, [name]: true },
      };
    });
  }, []);

  const clearFieldError = useCallback((name: string) => {
    setState((prev) => {
      const newErrors = { ...prev.errors };
      delete newErrors[name];
      return {
        ...prev,
        errors: newErrors,
      };
    });
  }, []);

  const validateCurrentStep = useCallback(
    (currentStepFields: FormField[], latestFormData: any) => {
      const errors = validateStep(currentStepFields, latestFormData);

      setState((prev) => {
        const touchedFields: Record<string, boolean> = {};

        currentStepFields.forEach((field) => {
          touchedFields[field.name] = true;
        });

        return {
          ...prev,
          errors,
          touched: {
            ...prev.touched,
            ...touchedFields,
          },
        };
      });

      return Object.keys(errors).length === 0;
    },
    [],
  );

  // Real-time validation for a single field
  const validateField = useCallback((field: FormField, value: any) => {
    const { validateField: validateFieldFn } = require("@/utils/validation");
    const error = validateFieldFn(field, value);

    setState((prev) => {
      const newErrors = { ...prev.errors };
      if (error) {
        newErrors[field.name] = error;
      } else {
        delete newErrors[field.name];
      }
      return {
        ...prev,
        errors: newErrors,
      };
    });

    return !error;
  }, []);

  const setStepData = useCallback(
    (stepIndex: number, request: any, response?: any) => {
      const stepDataEntry: StepData = {
        request,
        response,
        timestamp: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        stepData: { ...prev.stepData, [stepIndex]: stepDataEntry },
      }));
    },
    [],
  );

  const goToNextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: prev.currentStep + 1,
      errors: {},
      touched: {},
    }));
  }, []);

  const goToPreviousStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(0, prev.currentStep - 1),
      errors: {},
      touched: {},
    }));
  }, []);

  const setSubmitting = useCallback((isSubmitting: boolean) => {
    setState((prev) => ({ ...prev, isSubmitting }));
  }, []);

  const resetForm = useCallback(() => {
    clearFormState();
    setState(initialState);
  }, []);
  const setErrors = useCallback(
    (
      errors:
        | Record<string, string>
        | ((prev: Record<string, string>) => Record<string, string>),
    ) => {
      setState((prev) => ({
        ...prev,
        errors: typeof errors === "function" ? errors(prev.errors) : errors,
      }));
    },
    [],
  );

  return {
    formData: state.formData,
    stepData: state.stepData,
    currentStep: state.currentStep,
    errors: state.errors,
    touched: state.touched,
    isSubmitting: state.isSubmitting,
    updateField,
    clearFieldError,
    validateCurrentStep,
    validateField,
    setStepData,
    goToNextStep,
    goToPreviousStep,
    setSubmitting,
    resetForm,
    setErrors,
  };
};

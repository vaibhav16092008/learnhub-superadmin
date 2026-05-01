// src/components/form/StepperForm.tsx
"use client";
import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  Check,
  AlertCircle,
} from "lucide-react";
import FormGenerator from "./FormGenerator";
import { StepConfig, FormConfig } from "@/interfaceTypes/form";
import { useFormState } from "@/hooks/useFormState";
import { validateStep, hasErrors, validateField } from "@/utils/validation";

interface StepperFormProps {
  config: FormConfig;
  onComplete?: (data: any) => void;
}

const StepperForm: React.FC<StepperFormProps> = ({ config, onComplete }) => {
  const {
    formData,
    stepData,
    currentStep,
    errors,
    touched,
    isSubmitting,
    updateField,
    validateCurrentStep,
    setStepData,
    goToNextStep,
    goToPreviousStep,
    setSubmitting,
    resetForm,
    validateField,
    setErrors,
    clearFieldError,
  } = useFormState(config.steps);

  const [stepStatus, setStepStatus] = useState<
    Record<number, "pending" | "success" | "error">
  >({});
  const [apiErrors, setApiErrors] = useState<Record<number, string>>({});

  const currentStepConfig = config.steps[currentStep];
  const isLastStep = currentStep === config.steps.length - 1;

  // Reset API error when step changes
  useEffect(() => {
    setApiErrors((prev) => ({ ...prev, [currentStep]: "" }));
  }, [currentStep]);

  const handleNext = async () => {
    // Clear any existing API errors
    setApiErrors((prev) => ({ ...prev, [currentStep]: "" }));

    // Validate current step
    const isValid = validateCurrentStep(currentStepConfig.fields, formData);

    if (!isValid) {
      // Scroll to first error is handled in FormGenerator
      return;
    }

    const currentStepData = currentStepConfig.fields.reduce(
      (acc, field) => {
        acc[field.name] = formData[field.name];
        return acc;
      },
      {} as Record<string, any>,
    );

    // Check if step has API call
    if (currentStepConfig.api?.enabled) {
      setSubmitting(true);
      setStepStatus((prev) => ({ ...prev, [currentStep]: "pending" }));

      try {
        const response = await fetch(currentStepConfig.api.url, {
          method: currentStepConfig.api.method,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(currentStepData),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message || `API call failed: ${response.statusText}`,
          );
        }

        const responseData = await response.json();
        setStepData(currentStep, currentStepData, responseData);
        setStepStatus((prev) => ({ ...prev, [currentStep]: "success" }));
      } catch (error) {
        console.error("Step API error:", error);
        setStepStatus((prev) => ({ ...prev, [currentStep]: "error" }));
        setApiErrors((prev) => ({
          ...prev,
          [currentStep]:
            error instanceof Error ? error.message : "Failed to save step data",
        }));
        setSubmitting(false);
        return;
      }
    } else {
      // Store step data locally
      setStepData(currentStep, currentStepData);
      setStepStatus((prev) => ({ ...prev, [currentStep]: "success" }));
    }

    // Move to next step or complete
    if (isLastStep) {
      await handleFinalSubmit();
    } else {
      goToNextStep();
    }

    setSubmitting(false);
  };

  const handleFinalSubmit = async () => {
    // Validate all steps before final submission
    for (let i = 0; i <= currentStep; i++) {
      const stepFields = config.steps[i].fields;
      const stepErrors = validateStep(stepFields, formData);
      if (hasErrors(stepErrors)) {
        setErrors((prev) => ({ ...prev, ...stepErrors }));
        // Scroll to first error
        const firstErrorField = Object.keys(stepErrors)[0];
        if (firstErrorField) {
          const element = document.querySelector<HTMLElement>(
            `[name="${firstErrorField}"]`,
          );
          if (element) {
            element.focus();
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
        return;
      }
    }

    setSubmitting(true);
    setStepStatus((prev) => ({ ...prev, [currentStep]: "pending" }));

    try {
      // Prepare final data
      const finalData = {
        ...formData,
        stepHistory: stepData,
        submittedAt: new Date().toISOString(),
      };

      // Check if final step has its own API
      if (currentStepConfig.api?.enabled) {
        const response = await fetch(currentStepConfig.api.url, {
          method: currentStepConfig.api.method,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(finalData),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message ||
              `Final API call failed: ${response.statusText}`,
          );
        }

        const responseData = await response.json();
        setStepData(currentStep, finalData, responseData);
      }

      setStepStatus((prev) => ({ ...prev, [currentStep]: "success" }));
      onComplete?.(finalData);

      // Show success message
      alert("Form submitted successfully!");

      // Reset form after successful submission
      setTimeout(() => {
        resetForm();
        setStepStatus({});
      }, 500);
    } catch (error) {
      console.error("Final submission error:", error);
      setStepStatus((prev) => ({ ...prev, [currentStep]: "error" }));
      setApiErrors((prev) => ({
        ...prev,
        [currentStep]:
          error instanceof Error ? error.message : "Failed to submit form",
      }));
    } finally {
      setSubmitting(false);
    }
  };

  const handlePrevious = () => {
    goToPreviousStep();
    // Clear any errors when going back
    setErrors({});
    setApiErrors((prev) => ({ ...prev, [currentStep]: "" }));
  };

  const getStepStatusIcon = (stepIndex: number) => {
    const status = stepStatus[stepIndex];
    if (status === "success") {
      return <Check className="w-4 h-4 text-emerald-600" />;
    }
    if (status === "error") {
      return <AlertCircle className="w-4 h-4 text-red-500" />;
    }
    if (status === "pending") {
      return (
        <div className="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      );
    }
    return (
      <span className="w-4 h-4 text-gray-400 text-sm font-medium">
        {stepIndex + 1}
      </span>
    );
  };

  const isStepCompleted = (stepIndex: number) => {
    return stepStatus[stepIndex] === "success";
  };

  const canGoToStep = (stepIndex: number) => {
    // Can only go to steps that are completed or current step
    if (stepIndex === currentStep) return true;
    if (stepIndex < currentStep) return isStepCompleted(stepIndex);
    return false;
  };

  const handleStepClick = (stepIndex: number) => {
    if (canGoToStep(stepIndex) && !isSubmitting) {
      // Allow navigation only to completed steps or previous steps
      if (stepIndex < currentStep) {
        // Can go back to previous steps
        for (let i = currentStep; i > stepIndex; i--) {
          goToPreviousStep();
        }
        setErrors({});
        setApiErrors((prev) => ({ ...prev, [currentStep]: "" }));
      }
    }
  };

  return (
    <div className="w-full mx-auto bg-gray-50 min-h-screen py-8">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Header */}
        <div className="border-b border-gray-200 bg-white px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {currentStepConfig.title}
          </h2>
          {currentStepConfig.api?.enabled && (
            <p className="text-sm text-gray-500 mt-1">
              Step {currentStep + 1} of {config.steps.length}
            </p>
          )}
        </div>

        {/* Stepper */}
        <div className="px-6 pt-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-6">
            {config.steps.map((step, index) => (
              <div
                key={index}
                className="flex items-center flex-1 cursor-pointer"
                onClick={() => handleStepClick(index)}
              >
                <div className="flex items-center">
                  <div
                    className={`
                      w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200
                      ${
                        index === currentStep
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-600 ring-offset-2"
                          : stepStatus[index] === "success"
                            ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200"
                            : stepStatus[index] === "error"
                              ? "bg-red-100 text-red-600 hover:bg-red-200"
                              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                      }
                      ${canGoToStep(index) && index !== currentStep ? "hover:scale-105" : ""}
                    `}
                  >
                    {getStepStatusIcon(index)}
                  </div>
                  <span
                    className={`
                    ml-2 text-sm font-medium hidden sm:inline
                    ${
                      index === currentStep
                        ? "text-gray-900 font-semibold"
                        : stepStatus[index] === "success"
                          ? "text-gray-700"
                          : "text-gray-500"
                    }
                  `}
                  >
                    {step.title}
                  </span>
                </div>
                {index < config.steps.length - 1 && (
                  <div className="flex-1 h-0.5 mx-4 bg-gray-200">
                    <div
                      className={`
                        h-full transition-all duration-500
                        ${stepStatus[index] === "success" ? "w-full bg-emerald-600" : "w-0"}
                      `}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {apiErrors[currentStep] && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-red-700 font-medium">Error</p>
                <p className="text-sm text-red-600">{apiErrors[currentStep]}</p>
              </div>
            </div>
          )}

          <FormGenerator
            fields={currentStepConfig.fields}
            formData={formData}
            errors={errors}
            touched={touched}
            onFieldBlur={(name) => {
              const field = currentStepConfig.fields.find(
                (f) => f.name === name,
              );
              if (field) {
                validateField(field, formData[name]);
              }
            }}
            onFieldChange={(name, value) => {
              updateField(name, value);

              const field = currentStepConfig.fields.find(
                (f) => f.name === name,
              );
              if (field) {
                validateField(field, value);
              }
            }}
            layout={currentStepConfig.layout || "single"}
          />
        </div>

        {/* Navigation Buttons */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-between">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentStep === 0 || isSubmitting}
            className={`
              px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200
              ${
                currentStep === 0 || isSubmitting
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400"
              }
            `}
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={isSubmitting}
            className="px-6 py-2 bg-emerald-600 text-white rounded-lg flex items-center gap-2 hover:bg-emerald-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : isLastStep ? (
              <>
                Submit
                <Send className="w-4 h-4" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>

        {/* Progress Indicator for Mobile */}
        <div className="block sm:hidden px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between text-xs text-gray-500">
            <span>
              Step {currentStep + 1} of {config.steps.length}
            </span>
            <span>
              {Math.round(((currentStep + 1) / config.steps.length) * 100)}%
              Complete
            </span>
          </div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-emerald-600 h-1.5 rounded-full transition-all duration-300"
              style={{
                width: `${((currentStep + 1) / config.steps.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepperForm;

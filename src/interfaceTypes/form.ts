// src/interfaceTypes/form.ts
export type FieldType = "text" | "email" | "select" | "radio" | "date" | "file";

export interface ValidationRule {
  required?: boolean;
  pattern?: RegExp;
  min?: number;
  max?: number;
  custom?: (value: any) => string | null;
}

export interface FieldOption {
  label: string;
  value: string;
}

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: FieldOption[];
  validation?: ValidationRule;
  accept?: string;
  multiple?: boolean;
  colSpan?: 1 | 2;
}

export interface StepConfig {
  title: string;
  fields: FormField[];
  layout?: "single" | "double";
  api?: {
    enabled: boolean;
    url: string;
    method: "POST" | "PUT" | "PATCH";
  };
}

export interface FormConfig {
  steps: StepConfig[];
}

export interface StepData {
  request: any;
  response?: any;
  timestamp: number;
}

export interface FormState {
  currentStep: number;
  formData: Record<string, any>;
  stepData: Record<string, StepData>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  isSubmitting: boolean;
}

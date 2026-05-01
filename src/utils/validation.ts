// src/utils/validation.ts
import { FormField } from "@/interfaceTypes/form";

export const validateField = (field: FormField, value: any): string | null => {
  // Required validation
  if (field.required) {
    if (!value || (typeof value === "string" && !value.trim())) {
      return `${field.label} is required`;
    }
    if (Array.isArray(value) && value.length === 0) {
      return `${field.label} is required`;
    }
  }

  // Email validation
  if (field.type === "email" && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return "Please enter a valid email address";
    }
  }

  // Pattern validation
  if (field.validation?.pattern && value) {
    if (!field.validation.pattern.test(value)) {
      return `Invalid format for ${field.label.toLowerCase()}`;
    }
  }

  // Min length validation
  if (field.validation?.min && value && typeof value === "string") {
    if (value.length < field.validation.min) {
      return `${field.label} must be at least ${field.validation.min} characters`;
    }
  }

  // Max length validation
  if (field.validation?.max && value && typeof value === "string") {
    if (value.length > field.validation.max) {
      return `${field.label} must be at most ${field.validation.max} characters`;
    }
  }

  // Custom validation
  if (field.validation?.custom) {
    const customError = field.validation.custom(value);
    if (customError) return customError;
  }

  return null;
};

export const validateStep = (
  fields: FormField[],
  formData: Record<string, any>,
): Record<string, string> => {
  const errors: Record<string, string> = {};

  fields.forEach((field) => {
    const error = validateField(field, formData[field.name]);
    if (error) {
      errors[field.name] = error;
    }
  });

  return errors;
};

export const hasErrors = (errors: Record<string, string>): boolean => {
  return Object.keys(errors).length > 0;
};

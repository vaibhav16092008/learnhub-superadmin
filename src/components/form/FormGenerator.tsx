"use client";
import React, { useRef, useEffect } from "react";
import { FormField } from "@/interfaceTypes/form";
import TextInput from "@/components/ui/TextInput";
import CustomSelect from "@/components/ui/CustomSelect";
import RadioGroup from "@/components/ui/RadioGroup";
import DatePicker from "@/components/ui/DatePicker";
import FileUpload from "@/components/ui/FileUpload";

interface FormGeneratorProps {
  fields: FormField[];
  formData: Record<string, any>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  onFieldChange: (name: string, value: any) => void;
  onFieldBlur?: (name: string) => void;
  layout?: "single" | "double";
}

const componentMap: Record<string, React.ComponentType<any>> = {
  text: TextInput,
  email: TextInput,
  select: CustomSelect,
  radio: RadioGroup,
  date: DatePicker,
  file: FileUpload,
};

const FormGenerator: React.FC<FormGeneratorProps> = ({
  fields,
  formData,
  errors,
  touched,
  onFieldChange,
  onFieldBlur,
  layout = "single",
}) => {
  useEffect(() => {
    const errorKeys = Object.keys(errors);

    if (errorKeys.length > 0) {
      const firstError = errorKeys[0];

      const element = document.querySelector<HTMLElement>(
        `[name="${firstError}"]`,
      );

      if (element) {
        setTimeout(() => {
          element.focus();
          element.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }, 100);
      }
    }
  }, [errors]);

  const renderField = (field: FormField) => {
    const Component = componentMap[field.type];
    if (!Component) {
      console.warn(`No component found for field type: ${field.type}`);
      return null;
    }

    const commonProps = {
      name: field.name,
      label: field.label,
      value: formData[field.name] || (field.type === "file" ? null : ""),
      onChange: (value: any) => onFieldChange(field.name, value),
      onBlur: () => onFieldBlur?.(field.name),
      error: errors[field.name],
      touched: touched[field.name],
      required: field.required,
      placeholder: field.placeholder,
    };

    // For double layout, apply grid column classes
    let columnClass = "";
    if (layout === "double") {
      if (field.colSpan === 2) {
        columnClass = "md:col-span-2";
      } else {
        columnClass = "md:col-span-1";
      }
    } else {
      columnClass = "col-span-full";
    }

    // Add type-specific props
    if (field.type === "select" || field.type === "radio") {
      return (
        <div key={field.name} className={columnClass}>
          <Component {...commonProps} options={field.options || []} />
        </div>
      );
    }

    if (field.type === "email") {
      return (
        <div key={field.name} className={columnClass}>
          <Component {...commonProps} type="email" />
        </div>
      );
    }

    if (field.type === "file") {
      return (
        <div key={field.name} className={columnClass}>
          <Component
            {...commonProps}
            accept={field.accept}
            multiple={field.multiple}
          />
        </div>
      );
    }

    return (
      <div key={field.name} className={columnClass}>
        <Component {...commonProps} />
      </div>
    );
  };

  // For double layout, always use grid layout
  if (layout === "double") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => renderField(field))}
      </div>
    );
  }

  // For single layout, use simple vertical spacing
  return (
    <div className="space-y-4">{fields.map((field) => renderField(field))}</div>
  );
};

export default FormGenerator;

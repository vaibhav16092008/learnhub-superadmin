// src/config/formConfig.ts
import { FormConfig } from "@/interfaceTypes/form";

export const formConfig: FormConfig = {
  steps: [
    {
      title: "Personal Information",
      layout: "double", // This will enable 2-column layout
      fields: [
        {
          name: "fullName",
          label: "Full Name",
          type: "text",
          placeholder: "John Doe",
          required: true,
          colSpan: 2, // This will span both columns
        },
        {
          name: "email",
          label: "Email Address",
          type: "email",
          placeholder: "john@example.com",
          required: true,
          colSpan: 1, // Left column
        },
        {
          name: "phone",
          label: "Phone Number",
          type: "text",
          placeholder: "+1 234 567 8900",
          required: false,
          colSpan: 1, // Right column
        },
        {
          name: "address",
          label: "Address",
          type: "text",
          placeholder: "123 Main St",
          required: false,
          colSpan: 2, // Full width
        },
        {
          name: "city",
          label: "City",
          type: "text",
          placeholder: "New York",
          required: true,
          colSpan: 1,
        },
        {
          name: "zipCode",
          label: "Zip Code",
          type: "text",
          placeholder: "10001",
          required: true,
          colSpan: 1,
        },
      ],
      api: {
        enabled: false,
        url: "",
        method: "POST",
      },
    },
    {
      title: "Additional Details",
      layout: "single", // This will use single column layout
      fields: [
        {
          name: "country",
          label: "Country",
          type: "select",
          required: true,
          options: [
            { label: "United States", value: "us" },
            { label: "Canada", value: "ca" },
            { label: "United Kingdom", value: "uk" },
            { label: "Australia", value: "au" },
          ],
        },
        {
          name: "preferences",
          label: "Contact Preference",
          type: "radio",
          required: true,
          options: [
            { label: "Email", value: "email" },
            { label: "Phone", value: "phone" },
            { label: "Both", value: "both" },
          ],
        },
        {
          name: "birthDate",
          label: "Date of Birth",
          type: "date",
          required: false,
        },
      ],
      api: {
        enabled: false,
        url: "",
        method: "POST",
      },
    },
    {
      title: "Documents",
      layout: "single",
      fields: [
        {
          name: "resume",
          label: "Resume/CV",
          type: "file",
          required: true,
          accept: ".pdf,.doc,.docx",
        },
        {
          name: "additionalDocs",
          label: "Additional Documents",
          type: "file",
          required: false,
          accept: ".pdf,.jpg,.png",
          multiple: true,
        },
      ],
      api: {
        enabled: true,
        url: "/api/final",
        method: "POST",
      },
    },
  ],
};

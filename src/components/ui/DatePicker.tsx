// src/components/ui/DatePicker.tsx
import React, { useState, useRef, useEffect } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { useClickOutside } from "@/hooks/useClickOutside";

interface DatePickerProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  touched?: boolean;
  required?: boolean;
}

const DatePicker: React.FC<DatePickerProps> = ({
  name,
  label,
  value,
  onChange,
  error,
  touched,
  required,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempDate, setTempDate] = useState(
    value ? new Date(value) : new Date(),
  );
  const [viewYear, setViewYear] = useState(tempDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(tempDate.getMonth());
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [showMonthPicker, setShowMonthPicker] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<"top" | "bottom">(
    "bottom",
  );
  const [pickerPosition, setPickerPosition] = useState<"top" | "bottom">(
    "bottom",
  );
  const [monthPickerPosition, setMonthPickerPosition] = useState<
    "top" | "bottom"
  >("bottom");
  const [yearPickerPosition, setYearPickerPosition] = useState<
    "top" | "bottom"
  >("bottom");

  const pickerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const monthButtonRef = useRef<HTMLDivElement>(null);
  const yearButtonRef = useRef<HTMLDivElement>(null);

  useClickOutside(pickerRef, () => {
    setIsOpen(false);
    setShowYearPicker(false);
    setShowMonthPicker(false);
  });

  const showError = touched && error;

  const formatDate = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  // Calculate available space and set position
  const calculatePosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const dropdownHeight = 400; // Approximate height of calendar

      if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
        setDropdownPosition("top");
      } else {
        setDropdownPosition("bottom");
      }
    }
  };

  const calculatePickerPosition = (pickerRef: HTMLElement | null) => {
    if (pickerRef) {
      const rect = pickerRef.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const pickerHeight = 300; // Approximate height of picker

      if (spaceBelow < pickerHeight && spaceAbove > spaceBelow) {
        return "top";
      }
      return "bottom";
    }
    return "bottom";
  };

  useEffect(() => {
    if (isOpen) {
      calculatePosition();
    }
  }, [isOpen]);

  useEffect(() => {
    if (showMonthPicker && monthButtonRef.current) {
      const position = calculatePickerPosition(monthButtonRef.current);
      setMonthPickerPosition(position);
    }
  }, [showMonthPicker]);

  useEffect(() => {
    if (showYearPicker && yearButtonRef.current) {
      const position = calculatePickerPosition(yearButtonRef.current);
      setYearPickerPosition(position);
    }
  }, [showYearPicker]);

  const handleDateSelect = (day: number) => {
    const newDate = new Date(viewYear, viewMonth, day);
    onChange(formatDate(newDate));
    setIsOpen(false);
    setShowYearPicker(false);
    setShowMonthPicker(false);
  };

  const changeMonth = (delta: number) => {
    let newMonth = viewMonth + delta;
    let newYear = viewYear;

    if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    }

    setViewMonth(newMonth);
    setViewYear(newYear);
    setTempDate(new Date(newYear, newMonth, 1));
  };

  const handleYearSelect = (year: number) => {
    setViewYear(year);
    setShowYearPicker(false);
    setTempDate(new Date(year, viewMonth, 1));
  };

  const handleMonthSelect = (month: number) => {
    setViewMonth(month);
    setShowMonthPicker(false);
    setTempDate(new Date(viewYear, month, 1));
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstDay = getFirstDayOfMonth(viewYear, viewMonth);
    const days = [];

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-10" />);
    }

    // Actual days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected =
        value === formatDate(new Date(viewYear, viewMonth, day));
      const isToday =
        formatDate(new Date()) ===
        formatDate(new Date(viewYear, viewMonth, day));

      days.push(
        <button
          key={day}
          onClick={() => handleDateSelect(day)}
          className={`
            h-10 rounded-lg hover:bg-gray-100 transition-colors text-sm
            ${isSelected ? "bg-emerald-500 text-white hover:bg-emerald-600" : "text-gray-700"}
            ${isToday && !isSelected ? "border border-emerald-500 font-semibold" : ""}
          `}
        >
          {day}
        </button>,
      );
    }

    return days;
  };

  const renderYearPicker = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear - 100; year <= currentYear + 10; year++) {
      years.push(year);
    }

    return (
      <div
        className={`
          absolute ${yearPickerPosition === "top" ? "bottom-full mb-1" : "top-full mt-1"} 
          left-0 bg-white border border-gray-200 rounded-xl shadow-xl z-[100]
          min-w-[200px] w-full
        `}
      >
        <div className="p-2 max-h-64 overflow-y-auto">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => handleYearSelect(year)}
              className={`
                w-full px-3 py-2 text-left rounded-lg hover:bg-gray-50 transition-colors
                ${year === viewYear ? "bg-emerald-50 text-emerald-700 font-semibold" : "text-gray-700"}
              `}
            >
              {year}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderMonthPicker = () => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    return (
      <div
        className={`
          absolute ${monthPickerPosition === "top" ? "bottom-full mb-1" : "top-full mt-1"} 
          left-0 bg-white border border-gray-200 rounded-xl shadow-xl z-[100]
          min-w-[180px] w-full
        `}
      >
        <div className="grid grid-cols-2 gap-1 p-2">
          {months.map((month, index) => (
            <button
              key={index}
              onClick={() => handleMonthSelect(index)}
              className={`
                px-3 py-2 text-left rounded-lg hover:bg-gray-50 transition-colors text-sm
                ${index === viewMonth ? "bg-emerald-50 text-emerald-700 font-semibold" : "text-gray-700"}
              `}
            >
              {month}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div ref={pickerRef} className="relative">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`
            w-full px-4 py-2 bg-white border rounded-xl transition-all duration-200
            flex items-center justify-between text-left
            focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent
            ${showError ? "border-red-500" : "border-gray-300 hover:border-gray-400"}
          `}
        >
          <span className={value ? "text-gray-900" : "text-gray-500"}>
            {value
              ? new Date(value).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "Select a date"}
          </span>
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
        </button>

        {isOpen && (
          <div
            className={`
              absolute ${dropdownPosition === "top" ? "bottom-full mb-2" : "top-full mt-2"} 
              left-0 bg-white border border-gray-200 rounded-xl shadow-xl z-[100] w-full
            `}
            style={{ minWidth: "320px", width: "100%", maxWidth: "100%" }}
          >
            {/* Header with month/year selection */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>

                <div className="flex gap-2 relative">
                  <div className="relative" ref={monthButtonRef}>
                    <button
                      type="button"
                      onClick={() => {
                        setShowMonthPicker(!showMonthPicker);
                        setShowYearPicker(false);
                      }}
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors whitespace-nowrap"
                    >
                      {new Date(viewYear, viewMonth).toLocaleString("default", {
                        month: "long",
                      })}
                    </button>
                    {showMonthPicker && renderMonthPicker()}
                  </div>

                  <div className="relative" ref={yearButtonRef}>
                    <button
                      type="button"
                      onClick={() => {
                        setShowYearPicker(!showYearPicker);
                        setShowMonthPicker(false);
                      }}
                      className="px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      {viewYear}
                    </button>
                    {showYearPicker && renderYearPicker()}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Day names */}
            <div className="grid grid-cols-7 gap-1 p-4 pb-2">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div
                  key={day}
                  className="h-10 flex items-center justify-center text-xs font-medium text-gray-500"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-1 p-4 pt-0">
              {renderCalendar()}
            </div>

            {/* Quick actions */}
            <div className="border-t border-gray-200 p-3 flex justify-between">
              <button
                type="button"
                onClick={() => {
                  const today = new Date();
                  setViewYear(today.getFullYear());
                  setViewMonth(today.getMonth());
                  handleDateSelect(today.getDate());
                }}
                className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className="text-sm text-gray-500 hover:text-gray-700"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>

      {showError && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default DatePicker;

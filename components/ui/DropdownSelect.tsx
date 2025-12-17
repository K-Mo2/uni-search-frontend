"use client";
import React, { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import { GenericSelectProps, SelectOption } from "@/lib/types/types";

const GenericSelect: React.FC<GenericSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = "Select option",
  label,
  clearable = true,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // Normalize options to SelectOption format
  const normalizedOptions: SelectOption[] = options.map((opt) =>
    typeof opt === "string" ? { value: opt, label: opt } : opt
  );

  const selectedOption = normalizedOptions.find((opt) => opt.value === value);

  const handleSelect = (optionValue: string) => {
    if (clearable && optionValue === value) {
      onChange(null);
    } else {
      onChange(optionValue);
    }
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full px-4 py-3 text-left text-[15px] border rounded-lg 
                    bg-white transition-all flex items-center justify-between
                    ${
                      isOpen
                        ? "border-blue-500 ring-2 ring-blue-500/20"
                        : "border-gray-300 hover:border-gray-400"
                    }
                    ${!selectedOption ? "text-gray-400" : "text-gray-700"}`}
        >
          <span>{selectedOption ? selectedOption.label : placeholder}</span>
          <ChevronDown
            className={`h-5 w-5 text-gray-400 transition-transform duration-200 
                      ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            <div
              className="absolute z-50 w-full mt-2 bg-white border border-gray-200 
                          rounded-lg shadow-lg overflow-hidden animate-in fade-in 
                          slide-in-from-top-2 duration-200"
            >
              <div className="py-1 max-h-[240] overflow-y-auto">
                {normalizedOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleSelect(option.value)}
                    className={`w-full px-4 py-2.5 text-left text-[15px] flex items-center 
                              justify-between transition-colors
                              ${
                                value === option.value
                                  ? "bg-blue-50 text-blue-700"
                                  : "text-gray-700 hover:bg-gray-50"
                              }`}
                  >
                    <span>{option.label}</span>
                    {value === option.value && (
                      <Check className="h-4 w-4 text-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GenericSelect;

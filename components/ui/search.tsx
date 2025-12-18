"use client";
import React, { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getSubjects } from "@/lib/api/client";
import { SearchAutocompleteProps, Subject } from "@/lib/types/types";

const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  inputValue,
  setInputValue,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { data: subjects } = useQuery({
    queryKey: ["getSubjects"],
    queryFn: getSubjects,
  });

  // Filter results based on input
  const filteredResults =
    inputValue.subject_name.trim() && subjects
      ? subjects.filter((subject) =>
          subject.subject_name
            .toLowerCase()
            .includes(inputValue.subject_name.toLowerCase())
        )
      : [];

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      !isOpen &&
      filteredResults.length > 0 &&
      (e.key === "ArrowDown" || e.key === "ArrowUp")
    ) {
      setIsOpen(true);
      setHighlightedIndex(0);
      return;
    }

    if (!isOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < filteredResults.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredResults[highlightedIndex]) {
          handleSelect(filteredResults[highlightedIndex]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  const handleSelect = (value: Subject) => {
    setInputValue(value);
    setIsOpen(false);
    setHighlightedIndex(-1);
    // Here you would trigger your search/filter action
    console.log("Selected:", value);
  };

  const handleClear = () => {
    setInputValue({ id: 0, subject_name: "" });
    setIsOpen(false);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue({ id: 0, subject_name: value });
    setIsOpen(value.trim().length > 0);
    setHighlightedIndex(-1);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8">
      <div className="relative">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            value={inputValue.subject_name}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (
                inputValue.subject_name.trim() &&
                filteredResults.length > 0
              ) {
                setIsOpen(true);
              }
            }}
            placeholder="What would you like to study? (e.g., computer science)"
            className="w-full pl-12 pr-12 py-3.5 text-[15px] border border-gray-300 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                     placeholder:text-gray-400 transition-all"
          />
          {inputValue && (
            <button
              onClick={handleClear}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 
                       transition-colors p-1 rounded-full hover:bg-gray-100"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Autocomplete Dropdown */}
        {isOpen && filteredResults.length > 0 && (
          <div
            ref={dropdownRef}
            className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg 
                     shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="max-h-[240] overflow-y-auto">
              {filteredResults.map((result, index) => {
                // Highlight matching text
                const lowerResult = result.subject_name.toLowerCase();
                const lowerInput = inputValue.subject_name.toLowerCase();
                const matchIndex = lowerResult.indexOf(lowerInput);

                const beforeMatch = result.subject_name.slice(0, matchIndex);
                const match = result.subject_name.slice(
                  matchIndex,
                  matchIndex + inputValue.subject_name.length
                );
                const afterMatch = result.subject_name.slice(
                  matchIndex + inputValue.subject_name.length
                );

                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(result)}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`w-full text-left px-4 py-3 text-[15px] transition-colors
                              ${
                                highlightedIndex === index
                                  ? "bg-blue-50 text-blue-700"
                                  : "text-gray-700 hover:bg-gray-50"
                              }`}
                  >
                    <div className="flex items-center gap-2">
                      <Search className="h-4 w-4 text-gray-400 shrink-0" />
                      <span>
                        {beforeMatch}
                        <span className="font-semibold">{match}</span>
                        {afterMatch}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer hint */}
            <div className="border-t border-gray-100 px-4 py-2 bg-gray-50">
              <p className="text-xs text-gray-500">
                Use ↑↓ to navigate • Enter to select • Esc to close
              </p>
            </div>
          </div>
        )}

        {/* No results */}
        {isOpen &&
          inputValue.subject_name.trim() &&
          filteredResults.length === 0 && (
            <div
              ref={dropdownRef}
              className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg 
                     shadow-lg p-4 animate-in fade-in slide-in-from-top-2 duration-200"
            >
              <p className="text-sm text-gray-500 text-center py-2">
                No programs found for {inputValue.subject_name}
              </p>
            </div>
          )}
      </div>
    </div>
  );
};

export default SearchAutocomplete;

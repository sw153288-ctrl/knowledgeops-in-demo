import React, { useState, useEffect, useCallback } from 'react';
import type { SearchMatch } from '../types';
import { truncateSentence } from '../utils/searchEngine';

interface SearchPanelProps {
  onSearch: (term: string) => void;
  matches: SearchMatch[];
  onMatchClick: (index: number) => void;
  totalOccurrences?: number;
}

/**
 * Search panel with input and results list
 */
export const SearchPanel: React.FC<SearchPanelProps> = ({
  onSearch,
  matches,
  onMatchClick,
  totalOccurrences,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [debouncedValue, setDebouncedValue] = useState('');

  // Debounce search input (300ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue]);

  // Trigger search when debounced value changes
  useEffect(() => {
    onSearch(debouncedValue);
  }, [debouncedValue, onSearch]);

  const handleClear = useCallback(() => {
    setInputValue('');
    setDebouncedValue('');
  }, []);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-900">Search</h2>
      </div>

      {/* Search Input */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search in document..."
            className="
              w-full px-4 py-2 pr-20 border border-gray-300 rounded-lg
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              text-sm
            "
          />
          {inputValue && (
            <button
              onClick={handleClear}
              className="
                absolute right-2 top-1/2 -translate-y-1/2
                px-3 py-1 text-xs font-medium text-gray-600 hover:text-gray-900
                bg-gray-100 hover:bg-gray-200 rounded
                transition-colors
              "
            >
              Clear
            </button>
          )}
        </div>

        {/* Match Counter */}
        {debouncedValue && (
          <div className="mt-2 text-sm">
            {matches.length > 0 ? (
              <p className="text-green-700">
                Found <span className="font-semibold">{matches.length}</span> matching{' '}
                {matches.length === 1 ? 'sentence' : 'sentences'}
                {totalOccurrences && totalOccurrences > matches.length && (
                  <span className="text-gray-600">
                    {' '}
                    ({totalOccurrences} total occurrences)
                  </span>
                )}
              </p>
            ) : (
              <p className="text-gray-600">No matches found</p>
            )}
          </div>
        )}
      </div>

      {/* Results List */}
      <div className="flex-1 overflow-y-auto p-4">
        {!debouncedValue ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <p className="mt-4 text-sm text-gray-600">
              Enter a search term to find matching sentences
            </p>
          </div>
        ) : matches.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="mt-4 text-sm text-gray-600">
              No matches found for "{debouncedValue}"
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {matches.map((match, index) => (
              <button
                key={index}
                onClick={() => onMatchClick(index)}
                className="
                  w-full text-left p-3 rounded-lg border border-gray-200
                  hover:bg-blue-50 hover:border-blue-300
                  transition-colors
                  focus:outline-none focus:ring-2 focus:ring-blue-500
                "
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm text-gray-700 flex-1">
                    {truncateSentence(match.sentence, 150)}
                  </p>
                  <span className="text-xs text-gray-500 font-medium whitespace-nowrap">
                    #{index + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {matches.length > 0 && (
        <div className="border-t border-gray-200 px-4 py-2 bg-gray-50">
          <p className="text-xs text-gray-600">
            Click on a match to scroll to its location
          </p>
        </div>
      )}
    </div>
  );
};

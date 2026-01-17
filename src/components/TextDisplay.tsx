import { useRef, useImperativeHandle, forwardRef } from 'react';

interface TextDisplayProps {
  text: string;
  highlightedText: string;
  searchTerm: string;
  fileName?: string;
}

export interface TextDisplayRef {
  scrollToHighlight: (index: number) => void;
}

/**
 * Displays extracted PDF text with search highlighting
 */
export const TextDisplay = forwardRef<TextDisplayRef, TextDisplayProps>(
  ({ text, highlightedText, searchTerm, fileName }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Expose scrollToHighlight method to parent
    useImperativeHandle(ref, () => ({
      scrollToHighlight: (index: number) => {
        if (!containerRef.current) return;

        // Find all highlighted elements
        const highlights = containerRef.current.querySelectorAll('[data-highlight="true"]');

        if (index >= 0 && index < highlights.length) {
          const element = highlights[index];
          if (element) {
            // Scroll the element into view
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            });

            // Add temporary ring effect
            element.classList.add('ring-2', 'ring-blue-500');
            setTimeout(() => {
              element.classList.remove('ring-2', 'ring-blue-500');
            }, 2000);
          }
        }
      },
    }));

    if (!text) {
      return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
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
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No PDF loaded</h3>
          <p className="mt-2 text-sm text-gray-500">
            Upload a PDF or select a demo file to get started
          </p>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-200 px-4 py-3">
          <h2 className="text-lg font-semibold text-gray-900">Extracted Text</h2>
          {fileName && (
            <p className="text-sm text-gray-500 mt-1">
              From: <span className="font-medium">{fileName}</span>
            </p>
          )}
          {searchTerm && (
            <p className="text-sm text-blue-600 mt-1">
              Searching for: <span className="font-medium">{searchTerm}</span>
            </p>
          )}
        </div>

        {/* Content */}
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto p-6"
        >
          <div
            className="prose prose-sm max-w-none whitespace-pre-wrap font-mono text-sm leading-relaxed text-gray-700"
            dangerouslySetInnerHTML={{ __html: highlightedText }}
          />
        </div>

        {/* Footer with stats */}
        <div className="border-t border-gray-200 px-4 py-2 bg-gray-50">
          <p className="text-xs text-gray-600">
            {text.split('\n').length} lines • {text.length.toLocaleString()} characters
          </p>
        </div>
      </div>
    );
  }
);

TextDisplay.displayName = 'TextDisplay';

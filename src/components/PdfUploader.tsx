import React, { useState, useCallback } from 'react';
import type { DemoPdf } from '../types';

interface PdfUploaderProps {
  onPdfUpload: (file: File) => void;
  onDemoLoad: (path: string) => void;
  isLoading: boolean;
  error: string | null;
}

const DEMO_PDFS: DemoPdf[] = [
  {
    name: 'Sample Claim 1',
    path: '/sample-pdfs/sample-claim-1.pdf',
    description: 'Simple auto insurance claim',
  },
  {
    name: 'Sample Claim 2',
    path: '/sample-pdfs/sample-claim-2.pdf',
    description: 'Detailed property damage claim',
  },
  {
    name: 'Sample Claim 3',
    path: '/sample-pdfs/sample-claim-3.pdf',
    description: 'Multi-page health insurance claim',
  },
];

/**
 * PDF upload component with drag-and-drop and demo file selection
 */
export const PdfUploader: React.FC<PdfUploaderProps> = ({
  onPdfUpload,
  onDemoLoad,
  isLoading,
  error,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        onPdfUpload(files[0]);
      }
    },
    [onPdfUpload]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        onPdfUpload(files[0]);
      }
      // Reset input value to allow selecting the same file again
      e.target.value = '';
    },
    [onPdfUpload]
  );

  return (
    <div className="space-y-6">
      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
          ${
            isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-300 bg-white hover:border-gray-400'
          }
          ${isLoading ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        <input
          type="file"
          id="pdf-upload"
          accept=".pdf,application/pdf"
          onChange={handleFileSelect}
          className="hidden"
          disabled={isLoading}
        />

        <div className="space-y-4">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            stroke="currentColor"
            fill="none"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <path
              d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="text-gray-600">
            <label
              htmlFor="pdf-upload"
              className="cursor-pointer font-medium text-blue-600 hover:text-blue-500"
            >
              Upload a PDF
            </label>
            <span className="ml-1">or drag and drop</span>
          </div>

          <p className="text-xs text-gray-500">PDF files up to 10MB</p>
        </div>

        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 rounded-lg">
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="text-sm text-gray-700">Extracting text...</span>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-5 w-5 text-red-400"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Demo PDFs */}
      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Or try a demo PDF:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {DEMO_PDFS.map((demo) => (
            <button
              key={demo.path}
              onClick={() => onDemoLoad(demo.path)}
              disabled={isLoading}
              className="
                px-4 py-3 text-left border border-gray-300 rounded-lg
                hover:border-blue-500 hover:bg-blue-50 transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            >
              <div className="font-medium text-gray-900">{demo.name}</div>
              <div className="text-xs text-gray-500 mt-1">{demo.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

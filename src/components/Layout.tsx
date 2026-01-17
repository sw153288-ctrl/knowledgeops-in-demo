import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * Main layout component with responsive split-panel design
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            PDF Text Extraction & Search
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Extract text from PDFs and search through content
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-gray-500 text-center">
            Built with React, TypeScript, and PDF.js
          </p>
        </div>
      </footer>
    </div>
  );
};

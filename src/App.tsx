import { useState, useCallback, useMemo, useRef } from 'react';
import { Layout } from './components/Layout';
import { PdfUploader } from './components/PdfUploader';
import { TextDisplay, type TextDisplayRef } from './components/TextDisplay';
import { SearchPanel } from './components/SearchPanel';
import { extractTextFromPdf, validatePdfFile } from './utils/pdfExtractor';
import { searchText, countOccurrences } from './utils/searchEngine';
import { highlightText } from './utils/textHighlighter';
import type { SearchMatch } from './types';

function App() {
  // State
  const [, setPdfFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [matches, setMatches] = useState<SearchMatch[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  // Ref for TextDisplay component
  const textDisplayRef = useRef<TextDisplayRef>(null);

  // Handle PDF upload
  const handlePdfUpload = useCallback(async (file: File) => {
    // Validate file
    const validationError = validatePdfFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    // Clear previous state
    setError(null);
    setExtractedText('');
    setSearchTerm('');
    setMatches([]);
    setPdfFile(file);
    setFileName(file.name);
    setIsLoading(true);

    try {
      // Extract text from PDF
      const result = await extractTextFromPdf(file);

      if (result.error) {
        setError(result.error);
        setExtractedText('');
      } else {
        setExtractedText(result.text);
        setError(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setExtractedText('');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle demo PDF load
  const handleDemoLoad = useCallback(async (path: string) => {
    setIsLoading(true);
    setError(null);
    setExtractedText('');
    setSearchTerm('');
    setMatches([]);

    try {
      // Fetch the demo PDF
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error('Failed to load demo PDF');
      }

      const blob = await response.blob();
      const file = new File([blob], path.split('/').pop() || 'demo.pdf', {
        type: 'application/pdf',
      });

      setPdfFile(file);
      setFileName(file.name);

      // Extract text
      const result = await extractTextFromPdf(file);

      if (result.error) {
        setError(result.error);
        setExtractedText('');
      } else {
        setExtractedText(result.text);
        setError(null);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load demo PDF');
      setExtractedText('');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Handle search
  const handleSearch = useCallback(
    (term: string) => {
      setSearchTerm(term);

      if (!extractedText || !term.trim()) {
        setMatches([]);
        return;
      }

      // Perform search
      const result = searchText(extractedText, term);
      setMatches(result.matches);
    },
    [extractedText]
  );

  // Handle match click
  const handleMatchClick = useCallback((index: number) => {
    if (textDisplayRef.current) {
      textDisplayRef.current.scrollToHighlight(index);
    }
  }, []);

  // Compute highlighted text
  const highlightedText = useMemo(() => {
    if (!extractedText) return '';
    if (!searchTerm.trim()) return extractedText;
    return highlightText(extractedText, searchTerm);
  }, [extractedText, searchTerm]);

  // Compute total occurrences
  const totalOccurrences = useMemo(() => {
    if (!extractedText || !searchTerm.trim()) return 0;
    return countOccurrences(extractedText, searchTerm);
  }, [extractedText, searchTerm]);

  return (
    <Layout>
      {!extractedText && !isLoading ? (
        // Show uploader when no PDF is loaded
        <div className="max-w-3xl mx-auto">
          <PdfUploader
            onPdfUpload={handlePdfUpload}
            onDemoLoad={handleDemoLoad}
            isLoading={isLoading}
            error={error}
          />
        </div>
      ) : (
        // Show split panel view when PDF is loaded
        <div className="space-y-4">
          {/* Upload new PDF button */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => {
                setPdfFile(null);
                setExtractedText('');
                setSearchTerm('');
                setMatches([]);
                setError(null);
                setFileName('');
              }}
              className="
                px-4 py-2 text-sm font-medium text-gray-700 bg-white
                border border-gray-300 rounded-lg hover:bg-gray-50
                focus:outline-none focus:ring-2 focus:ring-blue-500
              "
            >
              ← Upload New PDF
            </button>
          </div>

          {/* Error display */}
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

          {/* Split panel layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-250px)]">
            {/* Left panel - Text Display */}
            <TextDisplay
              ref={textDisplayRef}
              text={extractedText}
              highlightedText={highlightedText}
              searchTerm={searchTerm}
              fileName={fileName}
            />

            {/* Right panel - Search */}
            <SearchPanel
              onSearch={handleSearch}
              matches={matches}
              onMatchClick={handleMatchClick}
              totalOccurrences={totalOccurrences}
            />
          </div>
        </div>
      )}
    </Layout>
  );
}

export default App;

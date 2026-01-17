/**
 * Represents a single search match in the extracted text
 */
export interface SearchMatch {
  /** The matched sentence text */
  sentence: string;
  /** Index of the sentence in the matches array */
  index: number;
  /** Page number where the match was found (optional) */
  pageNumber?: number;
  /** Character position where the match starts in the full text */
  position?: number;
}

/**
 * Result of a search operation
 */
export interface SearchResult {
  /** Array of matching sentences */
  matches: SearchMatch[];
  /** Full text with highlighted search terms */
  highlightedText: string;
  /** Total number of matches found */
  totalMatches: number;
}

/**
 * Result of PDF text extraction
 */
export interface PdfExtractionResult {
  /** Extracted text content from the PDF */
  text: string;
  /** Number of pages in the PDF */
  pageCount: number;
  /** Error message if extraction failed */
  error?: string;
}

/**
 * Demo PDF information
 */
export interface DemoPdf {
  /** Display name for the demo PDF */
  name: string;
  /** Path to the PDF file in the public folder */
  path: string;
  /** Brief description of the demo PDF content */
  description: string;
}

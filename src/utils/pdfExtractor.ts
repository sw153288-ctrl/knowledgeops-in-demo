import * as pdfjsLib from 'pdfjs-dist';
import type { PdfExtractionResult } from '../types';

/**
 * Extracts text content from a PDF file
 * @param file - The PDF file to extract text from
 * @returns Promise with extraction result containing text, page count, and optional error
 */
export async function extractTextFromPdf(file: File): Promise<PdfExtractionResult> {
  try {
    // Convert file to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();

    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    const pageCount = pdf.numPages;
    const textParts: string[] = [];

    // Extract text from each page
    for (let pageNum = 1; pageNum <= pageCount; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();

      // Combine text items from the page
      const pageText = textContent.items
        .map((item: any) => {
          // Check if item has 'str' property (TextItem)
          if ('str' in item) {
            return item.str;
          }
          return '';
        })
        .join(' ');

      // Add page marker and text
      textParts.push(`\n--- Page ${pageNum} ---\n${pageText}`);
    }

    const extractedText = textParts.join('\n').trim();

    // Check if we extracted any text
    if (!extractedText || extractedText.replace(/---\s*Page\s*\d+\s*---/g, '').trim().length === 0) {
      return {
        text: '',
        pageCount,
        error: 'This PDF appears to be empty or contains no extractable text.',
      };
    }

    return {
      text: extractedText,
      pageCount,
    };
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    return {
      text: '',
      pageCount: 0,
      error: error instanceof Error ? error.message : 'Unable to extract text from this PDF.',
    };
  }
}

/**
 * Validates if a file is a PDF and within size limits
 * @param file - The file to validate
 * @param maxSizeMB - Maximum file size in megabytes (default: 10MB)
 * @returns Error message if validation fails, null if valid
 */
export function validatePdfFile(file: File, maxSizeMB: number = 10): string | null {
  // Check file type
  if (file.type !== 'application/pdf') {
    return 'Please upload a PDF file.';
  }

  // Check file size
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return `File size exceeds ${maxSizeMB}MB limit.`;
  }

  return null;
}

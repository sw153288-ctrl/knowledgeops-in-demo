import type { SearchMatch, SearchResult } from '../types';

/**
 * Splits text into sentences using common sentence terminators
 * @param text - The text to split into sentences
 * @returns Array of sentences
 */
function splitIntoSentences(text: string): string[] {
  // Split on sentence terminators (.!?) followed by whitespace or end of string
  // This regex keeps the punctuation with the sentence
  const sentenceRegex = /[^.!?]+[.!?]+/g;
  const sentences = text.match(sentenceRegex) || [];

  // Trim whitespace from each sentence
  return sentences.map(s => s.trim()).filter(s => s.length > 0);
}

/**
 * Searches for matching sentences in the text
 * @param text - The full text to search in
 * @param searchTerm - The term to search for
 * @returns SearchResult containing matches and total count
 */
export function searchText(text: string, searchTerm: string): SearchResult {
  // Return empty result if search term is empty or text is empty
  if (!searchTerm.trim() || !text.trim()) {
    return {
      matches: [],
      highlightedText: text,
      totalMatches: 0,
    };
  }

  const sentences = splitIntoSentences(text);
  const matches: SearchMatch[] = [];
  const lowerSearchTerm = searchTerm.toLowerCase();

  // Find sentences containing the search term (case-insensitive)
  sentences.forEach((sentence, index) => {
    if (sentence.toLowerCase().includes(lowerSearchTerm)) {
      // Find the position of this sentence in the original text
      const position = text.toLowerCase().indexOf(sentence.toLowerCase());

      matches.push({
        sentence,
        index,
        position: position >= 0 ? position : undefined,
      });
    }
  });

  return {
    matches,
    highlightedText: text, // Will be highlighted by textHighlighter
    totalMatches: matches.length,
  };
}

/**
 * Truncates a sentence for display in search results
 * @param sentence - The sentence to truncate
 * @param maxLength - Maximum length (default: 100)
 * @returns Truncated sentence with ellipsis if needed
 */
export function truncateSentence(sentence: string, maxLength: number = 100): string {
  if (sentence.length <= maxLength) {
    return sentence;
  }
  return sentence.substring(0, maxLength) + '...';
}

/**
 * Counts the total occurrences of a search term in text
 * @param text - The text to search in
 * @param searchTerm - The term to count
 * @returns Number of occurrences
 */
export function countOccurrences(text: string, searchTerm: string): number {
  if (!searchTerm.trim() || !text.trim()) {
    return 0;
  }

  const lowerText = text.toLowerCase();
  const lowerSearchTerm = searchTerm.toLowerCase();
  let count = 0;
  let position = 0;

  while ((position = lowerText.indexOf(lowerSearchTerm, position)) !== -1) {
    count++;
    position += lowerSearchTerm.length;
  }

  return count;
}

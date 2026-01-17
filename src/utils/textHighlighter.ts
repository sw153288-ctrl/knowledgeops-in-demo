/**
 * Escapes HTML special characters to prevent XSS
 * @param text - The text to escape
 * @returns Escaped text safe for HTML rendering
 */
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Highlights all occurrences of a search term in text
 * @param text - The text to highlight
 * @param searchTerm - The term to highlight
 * @returns HTML string with highlighted search terms
 */
export function highlightText(text: string, searchTerm: string): string {
  // Return original text if search term is empty
  if (!searchTerm.trim()) {
    return escapeHtml(text);
  }

  // Escape the text first for safety
  const escapedText = escapeHtml(text);
  const escapedSearchTerm = escapeHtml(searchTerm);

  // Create a regex for case-insensitive matching
  // Use word boundary to avoid partial matches where possible
  const regex = new RegExp(`(${escapedSearchTerm})`, 'gi');

  // Replace all occurrences with highlighted version
  // Using a unique data attribute to help with scrolling to matches
  const highlighted = escapedText.replace(
    regex,
    '<mark class="bg-yellow-300 px-0.5 rounded" data-highlight="true">$1</mark>'
  );

  return highlighted;
}

/**
 * Generates a unique ID for a search match element
 * @param index - The index of the match
 * @returns Unique element ID
 */
export function getMatchId(index: number): string {
  return `match-${index}`;
}

/**
 * Scrolls to a specific match in the highlighted text
 * @param index - The index of the match to scroll to
 * @param containerRef - Reference to the container element
 */
export function scrollToMatch(index: number, containerRef: HTMLElement | null): void {
  if (!containerRef) return;

  // Find all highlighted elements
  const highlights = containerRef.querySelectorAll('[data-highlight="true"]');

  if (index >= 0 && index < highlights.length) {
    const element = highlights[index];
    if (element) {
      // Scroll the element into view
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });

      // Temporarily add a stronger highlight effect
      element.classList.add('ring-2', 'ring-blue-500');
      setTimeout(() => {
        element.classList.remove('ring-2', 'ring-blue-500');
      }, 2000);
    }
  }
}

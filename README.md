# PDF Text Extraction & Search MVP

A single-page React application for extracting text from insurance claim PDFs and searching through the content. All functionality runs in-browser with no backend required.

## Features

- **PDF Text Extraction**: Extract text from PDF files using PDF.js
- **Real-time Search**: Search through extracted text with debounced input (300ms)
- **Sentence Matching**: Find and display matching sentences
- **Clickable Results**: Click search results to scroll to their location in the text
- **Highlighting**: Visual highlighting of search terms in the extracted text
- **Demo PDFs**: Three sample insurance claim PDFs included for testing
- **Responsive Design**: Clean, modern UI built with Tailwind CSS
- **TypeScript**: Fully typed React application for better developer experience

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **PDF Processing**: PDF.js (pdfjs-dist)
- **State Management**: React hooks
- **Deployment**: Ready for Vercel deployment

## Project Structure

```
knowledgeops-in-demo/
├── public/
│   └── sample-pdfs/          # Demo insurance claim PDFs
│       ├── sample-claim-1.pdf
│       ├── sample-claim-2.pdf
│       └── sample-claim-3.pdf
├── scripts/
│   └── generateSamplePdfs.mjs # Script to generate demo PDFs
├── src/
│   ├── components/
│   │   ├── Layout.tsx         # Main layout wrapper
│   │   ├── PdfUploader.tsx    # File upload with drag-drop
│   │   ├── TextDisplay.tsx    # Extracted text with highlights
│   │   └── SearchPanel.tsx    # Search input + results
│   ├── utils/
│   │   ├── pdfExtractor.ts    # PDF.js text extraction
│   │   ├── searchEngine.ts    # Search & matching logic
│   │   └── textHighlighter.ts # Highlighting utility
│   ├── types/
│   │   └── index.ts           # TypeScript definitions
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # Entry point
│   └── index.css              # Tailwind styles
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd knowledgeops-in-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Generate sample PDFs (optional, PDFs are included):
   ```bash
   npm run generate-pdfs
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## Usage

### Uploading PDFs

1. **Drag and Drop**: Drag a PDF file onto the upload zone
2. **File Picker**: Click "Upload a PDF" to select a file
3. **Demo Files**: Click one of the three demo PDF buttons to try sample data

### Searching

1. Upload or select a demo PDF
2. Wait for text extraction to complete
3. Enter a search term in the search panel on the right
4. View matching sentences in the results list
5. Click any match to scroll to its location in the extracted text

### Features

- **Case-Insensitive Search**: Search terms match regardless of case
- **Debounced Input**: Search triggers 300ms after you stop typing
- **Match Counter**: Shows total matching sentences and occurrences
- **Sentence Truncation**: Long sentences are truncated in the results list
- **Smooth Scrolling**: Clicking a match smoothly scrolls to its location
- **Visual Feedback**: Matched text highlights with a temporary ring effect

## Development

### Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run generate-pdfs` - Generate sample demo PDFs

### Building for Production

```bash
npm run build
```

The optimized production build will be created in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Deployment to Vercel

### Option 1: Vercel Dashboard (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite and configure settings
6. Click "Deploy"
7. Your app will be live at `https://your-project.vercel.app`

### Option 2: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

### Environment Considerations

- PDF.js worker is loaded from CDN (cdnjs.cloudflare.com)
- All processing is client-side (no serverless functions needed)
- Ensure PDF files are accessible in the `public/` directory

## Technical Details

### PDF Text Extraction

- Uses Mozilla's PDF.js library
- Extracts text page by page
- Handles errors gracefully
- Validates file type and size (max 10MB)

### Search Implementation

- Splits text into sentences using regex
- Case-insensitive matching
- Returns matching sentences with metadata
- Counts total occurrences

### Highlighting

- Escapes HTML to prevent XSS
- Wraps matches in `<mark>` tags with Tailwind classes
- Safe rendering with `dangerouslySetInnerHTML`
- Scroll-to-match functionality with smooth animation

### State Management

- React hooks (useState, useCallback, useMemo)
- Debounced search with useEffect
- Refs for imperative scroll handling
- Memoized computed values for performance

## Browser Compatibility

Tested and working on:
- Chrome/Edge (Chromium)
- Firefox
- Safari

## File Size Limits

- Maximum PDF size: 10MB
- Larger files will show an error message
- Can be adjusted in `src/utils/pdfExtractor.ts`

## Sample PDFs

Three demo PDFs are included:

1. **Sample Claim 1**: Simple auto insurance claim (1 page)
2. **Sample Claim 2**: Detailed property damage claim (2 pages)
3. **Sample Claim 3**: Health insurance claim (2 pages)

These PDFs contain realistic insurance claim content for testing the extraction and search functionality.

## Troubleshooting

### PDF.js Worker Errors

If you see worker-related errors:
- Check browser console for specific error messages
- Ensure CDN is accessible (cdnjs.cloudflare.com)
- Try clearing browser cache

### Text Not Extracting

- Verify the PDF contains extractable text (not scanned images)
- Check file size is under 10MB
- Look for error messages in the UI

### Search Not Working

- Ensure text has been extracted first
- Check that search term is not empty
- Try simpler search terms

## Future Enhancements

Potential improvements for future versions:

- Download extracted text as .txt file
- Regex search support
- Export search results
- Multiple PDF comparison
- Dark mode toggle
- OCR support for scanned PDFs (Tesseract.js)
- Pagination for very large documents
- Advanced search options (phrase matching, boolean operators)

## License

This project is created as an MVP demo for Knowledge OPS insurance demo purposes.

## Contributing

This is a demo project. For issues or suggestions, please open an issue on GitHub.

## Acknowledgments

- Built with [React](https://react.dev/)
- PDF processing by [PDF.js](https://mozilla.github.io/pdf.js/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Powered by [Vite](https://vitejs.dev/)

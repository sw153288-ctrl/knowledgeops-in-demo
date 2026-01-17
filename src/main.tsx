import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as pdfjsLib from 'pdfjs-dist';
import PdfJsWorker from 'pdfjs-dist/build/pdf.worker.mjs?worker';
import App from './App.tsx';
import './index.css';

// Configure PDF.js worker using Vite's worker bundling
pdfjsLib.GlobalWorkerOptions.workerPort = new PdfJsWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

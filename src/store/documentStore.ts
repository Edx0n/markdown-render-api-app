import { Document } from '../types/document.js';
export const documents = new Map<string, Document>([
  ['1', { id: '1', title: 'Getting Started', content: '# Hello World', createdAt: new Date().toISOString() }],
  ['2', { id: '2', title: 'API Guide', content: '## Usage', createdAt: new Date().toISOString() }]
]);
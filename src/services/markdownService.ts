import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';
import { JSDOM } from 'jsdom';
import createDOMPurify from 'dompurify';

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

export const renderMarkdown = async (markdown: string): Promise<string> => {
  const processed = await remark().use(gfm).use(html).process(markdown);
  return DOMPurify.sanitize(processed.toString());
};
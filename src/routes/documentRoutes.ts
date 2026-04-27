import { FastifyInstance } from 'fastify';
import { documents } from '../store/documentStore.js';
import { DocumentSchema } from '../schemas/documentSchema.js';
import { renderMarkdown } from '../services/markdownService.js';

export async function documentRoutes(fastify: FastifyInstance) {
  fastify.get('/documents', async () => Array.from(documents.values()));
  fastify.post('/documents', async (req, reply) => {
    const data = DocumentSchema.parse(req.body);
    const id = Math.random().toString(36).substring(7);
    const doc = { ...data, id, createdAt: new Date().toISOString() };
    documents.set(id, doc);
    return reply.status(201).send(doc);
  });
  fastify.post('/render', async (req) => {
    const { content } = req.body as { content: string };
    return { html: await renderMarkdown(content) };
  });
}
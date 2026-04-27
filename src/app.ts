import fastify from 'fastify';
import { documentRoutes } from './routes/documentRoutes.js';
export const app = fastify({ logger: true });
app.register(documentRoutes);
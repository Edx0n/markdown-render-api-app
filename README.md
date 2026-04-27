# Markdown Render API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white) ![badge1](https://img.shields.io/badge/Fastify-4-000000?logo=fastify&logoColor=white) ![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
A high-performance Markdown rendering service built with Fastify. It supports GitHub-flavored markdown, sanitization, and code highlighting.

## Features
- Markdown to HTML conversion
- Sanitized output using DOMPurify
- In-memory storage for document management
- Excerpt generation

## Tech Stack
- TypeScript
- Fastify
- Zod
- Remark / Rehype

## Getting Started
1. `npm install`
2. `npm run dev`

## API Reference
| Method | Path | Description |
| --- | --- | --- |
| GET | /documents | List all docs |
| POST | /documents | Create doc |
| GET | /documents/:id | Get doc by id |
| PUT | /documents/:id | Update doc |
| DELETE | /documents/:id | Delete doc |
| POST | /render | Render markdown string |

## Project Structure
- src/routes/
- src/services/
- src/schemas/
- src/types/

## Available Scripts
- `npm run dev`: Start dev server
- `npm run build`: Compile TS
- `npm run start`: Run compiled code

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)
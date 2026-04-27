import { app } from './app.js';
const PORT = parseInt(process.env.PORT || '3000');
app.listen({ port: PORT }, (err) => {
  if (err) throw err;
  console.log(`Server listening on port ${PORT}`);
});
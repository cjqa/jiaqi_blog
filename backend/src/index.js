import 'dotenv/config';
import express from 'express';
import notesRouter from './routes/notes.js';

// Express 应用入口：挂载中间件与笔记路由。
const app = express();
const port = 3000;

app.use(express.json());
app.use('/api/notes', notesRouter);

app.use((error, request, response, next) => {
  console.error(error);
  response.status(500).json({ error: '服务器内部错误' });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});

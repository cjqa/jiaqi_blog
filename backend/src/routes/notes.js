import { Router } from 'express';
import { getDatabase } from '../db.js';

// 笔记接口：负责查询、创建和删除笔记。
const router = Router();

router.get('/', async (request, response, next) => {
  try {
    const database = await getDatabase();
    const [notes] = await database.query(
      'SELECT id, content, created_at FROM notes ORDER BY id DESC'
    );
    response.json(notes);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (request, response, next) => {
  try {
    const content = typeof request.body.content === 'string'
      ? request.body.content.trim()
      : '';

    if (!content) {
      response.status(400).json({ error: '笔记内容不能为空' });
      return;
    }

    const database = await getDatabase();
    const [result] = await database.execute(
      'INSERT INTO notes (content) VALUES (?)',
      [content]
    );

    const [rows] = await database.execute(
      'SELECT id, content, created_at FROM notes WHERE id = ?',
      [result.insertId]
    );
    response.status(201).json(rows[0]);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (request, response, next) => {
  try {
    const id = Number(request.params.id);
    if (!Number.isInteger(id)) {
      response.status(400).json({ error: '无效的笔记 ID' });
      return;
    }

    const database = await getDatabase();
    const [result] = await database.execute('DELETE FROM notes WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      response.status(404).json({ error: '笔记不存在' });
      return;
    }

    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;

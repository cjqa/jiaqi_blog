// 该文件只负责与笔记接口通信，不处理页面状态。
const API_URL = '/api/notes';

export async function fetchNotes() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('获取笔记失败');
  return response.json();
}

export async function createNote(note) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(note),
  });
  if (!response.ok) throw new Error('创建笔记失败');
  return response.json();
}

export async function deleteNote(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!response.ok) throw new Error('删除笔记失败');
}

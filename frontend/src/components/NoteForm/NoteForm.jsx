export default function NoteForm({ content, onChange, onCancel, onSubmit }) {
  return (
    <form className="notes-form" onSubmit={onSubmit}>
      <textarea
        autoFocus
        value={content}
        onChange={(event) => onChange(event.target.value)}
        placeholder="记录今天学到了什么"
        aria-label="学习记录内容"
      />
      <div className="notes-form-actions">
        <button type="button" onClick={onCancel}>取消</button>
        <button className="notes-submit" type="submit">保存</button>
      </div>
    </form>
  );
}
